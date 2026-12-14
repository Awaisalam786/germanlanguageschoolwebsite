import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import sharp from 'sharp';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const sanitizeFilename = (str) => {
  const charMap = { 'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'ß': 'ss', 'Ä': 'Ae', 'Ö': 'Oe', 'Ü': 'Ue' };
  let s = str.replace(/[äöüßÄÖÜ]/g, m => charMap[m]);
  return s.toLowerCase().replace(/[^a-z0-9]/g, '');
};

// Wikimedia's API policy requires a descriptive User-Agent with contact
// info (https://meta.wikimedia.org/wiki/User-Agent_policy) — a bare
// "NounBuilder/1.0" gets throttled after a handful of requests, which is
// why every noun after the first few in a batch was failing with
// "Unexpected token 'Y', \"You are ma\"... is not valid JSON": Wikimedia
// was sending back a plain-text rate-limit message instead of JSON.
const WIKI_USER_AGENT = 'NounBuilderBot/1.0 (https://germanlearningschool.com; contact: admin@germanlearningschool.com)';

/**
 * Pixabay is a stock-photo library, so it finds everyday objects (bottle,
 * bread, milk, mobile phone...) far more reliably than Wikimedia Commons,
 * which is an encyclopedia media repository, not a stock-photo site.
 * Tried first; only falls back to Wikimedia if Pixabay has no key configured
 * or genuinely returns nothing for this word.
 * Docs: https://pixabay.com/api/docs/
 */
async function tryPixabay(noun) {
  const apiKey = process.env.PIXABAY_API_KEY;
  if (!apiKey) return null;

  const searchTerm = noun.english_meaning;
  const apiUrl = `https://pixabay.com/api/?key=${apiKey}&q=${encodeURIComponent(searchTerm)}&image_type=photo&safesearch=true&per_page=5&order=popular`;

  const res = await fetch(apiUrl);
  if (!res.ok) {
    const bodyText = await res.text();
    throw new Error(`Pixabay search failed: HTTP ${res.status} — ${bodyText.slice(0, 200)}`);
  }
  const data = await res.json();
  const hit = data.hits && data.hits[0];
  if (!hit) return null;

  const imgRes = await fetch(hit.largeImageURL);
  if (!imgRes.ok) throw new Error(`Pixabay image download failed: HTTP ${imgRes.status}`);
  const buffer = await imgRes.arrayBuffer();
  if (!buffer || buffer.byteLength === 0) throw new Error('Pixabay image download returned an empty body');

  return {
    buffer: Buffer.from(buffer),
    source: 'Pixabay',
    sourceUrl: hit.pageURL,
    license: 'Pixabay License (free for commercial use, no attribution required)',
    attribution: `Photo by ${hit.user} on Pixabay`,
  };
}

/**
 * Fallback source. Only CC-BY / CC0 / Public Domain licensed files are
 * accepted. Two bugs fixed here previously, found by inspecting Wikimedia's
 * raw response (it was returning a bare {"batchcomplete":""} — zero matches,
 * not "no free license found"):
 *  1. "filetype:bitmap|drawing" is not valid CirrusSearch syntax — the pipe
 *     needs to be a real OR: "filetype:bitmap OR filetype:drawing".
 *  2. Only the noun word was URL-encoded; the rest of the gsrsearch value
 *     (including a literal space) was sent raw, which breaks the query on
 *     Wikimedia's end. Encode the whole search string.
 */
async function tryWikimedia(noun) {
  const searchTerms = `filetype:bitmap OR filetype:drawing ${noun.english_meaning}`;
  const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=pageimages|imageinfo&generator=search&gsrsearch=${encodeURIComponent(searchTerms)}&gsrlimit=5&iiprop=url|extmetadata`;
  const searchRes = await fetch(apiUrl, { headers: { 'User-Agent': WIKI_USER_AGENT } });
  if (!searchRes.ok) {
    const bodyText = await searchRes.text();
    throw new Error(`Wikimedia search failed: HTTP ${searchRes.status} — ${bodyText.slice(0, 200)}`);
  }
  const rawText = await searchRes.text();
  let searchData;
  try {
    searchData = JSON.parse(rawText);
  } catch {
    throw new Error(`Wikimedia search returned non-JSON (likely rate-limited): ${rawText.slice(0, 200)}`);
  }

  let bestImage = null;
  let extMetadata = null;
  let sourceUrl = null;
  if (searchData.query && searchData.query.pages) {
    const pages = Object.values(searchData.query.pages);
    for (const page of pages) {
      if (page.imageinfo && page.imageinfo.length > 0) {
        const info = page.imageinfo[0];
        extMetadata = info.extmetadata;
        if (extMetadata && extMetadata.LicenseShortName) {
          const lic = extMetadata.LicenseShortName.value.toLowerCase();
          if (lic.includes('cc-by') || lic.includes('cc0') || lic.includes('pd') || lic.includes('public domain')) {
            bestImage = info.url;
            sourceUrl = info.descriptionurl || `https://commons.wikimedia.org/wiki/File:`;
            break;
          }
        }
      }
    }
  }
  if (!bestImage) return null;

  const imgRes = await fetch(bestImage, { headers: { 'User-Agent': WIKI_USER_AGENT } });
  if (!imgRes.ok) throw new Error(`Image download failed: HTTP ${imgRes.status} for ${bestImage}`);
  const buffer = await imgRes.arrayBuffer();
  if (!buffer || buffer.byteLength === 0) throw new Error(`Image download returned an empty body for ${bestImage}`);

  const artist = extMetadata?.Artist ? extMetadata.Artist.value.replace(/<[^>]*>?/gm, '').trim() : 'Unknown';
  const license = extMetadata?.LicenseShortName ? extMetadata.LicenseShortName.value : 'Unknown License';

  return {
    buffer: Buffer.from(buffer),
    source: 'Wikimedia Commons',
    sourceUrl,
    license,
    attribution: `Image by ${artist} (${license})`,
  };
}

export async function POST(request) {
  try {
    const cookieStore = await cookies();
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const authClient = createServerClient(supabaseUrl, supabaseAnonKey, { cookies: { get(name) { return cookieStore.get(name)?.value; } } });
    const { data: { session }, error: authError } = await authClient.auth.getSession();

    if (authError || !session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const adminSupabase = createClient(supabaseUrl, supabaseServiceKey, { auth: { autoRefreshToken: false, persistSession: false } });

    const { nounIds } = await request.json();
    if (!Array.isArray(nounIds) || nounIds.length === 0) return NextResponse.json({ error: 'No noun IDs' }, { status: 400 });

    const { data: nouns, error: fetchError } = await adminSupabase.from('noun_builder_nouns').select('*').in('id', nounIds);
    if (fetchError) return NextResponse.json({ error: 'Database fetch error' }, { status: 500 });

    const results = [];
    let isFirstWikimediaCall = true;

    for (const noun of nouns) {
      if (noun.image_url && noun.image_url.trim() !== '') {
        results.push({ id: noun.id, status: 'skipped', reason: 'exists' });
        continue;
      }
      try {
        // Try Pixabay first (much better hit rate for everyday objects).
        let found = await tryPixabay(noun);

        // Fall back to Wikimedia Commons if Pixabay isn't configured or had
        // no match. Space Wikimedia requests out so we don't trip its rate
        // limiter.
        if (!found) {
          if (!isFirstWikimediaCall) await sleep(700);
          isFirstWikimediaCall = false;
          found = await tryWikimedia(noun);
        }

        if (!found) {
          await adminSupabase.from('noun_builder_nouns').update({ image_status: 'missing' }).eq('id', noun.id);
          results.push({ id: noun.id, status: 'missing' });
          continue;
        }

        const webpBuffer = await sharp(found.buffer).resize(800, 800, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
        const baseName = sanitizeFilename(noun.german_noun || 'noun');
        const filename = `${baseName}-${noun.id}.webp`;
        const { error: uploadError } = await adminSupabase.storage.from('noun-images').upload(filename, webpBuffer, { contentType: 'image/webp', upsert: true });
        if (uploadError) throw new Error(uploadError.message);
        const { data: publicUrlData } = adminSupabase.storage.from('noun-images').getPublicUrl(filename);

        await adminSupabase.from('noun_builder_nouns').update({
          image_url: publicUrlData.publicUrl,
          image_status: 'ready',
          image_source: found.source,
          image_source_url: found.sourceUrl,
          image_license: found.license,
          image_attribution: found.attribution,
          image_fetched_at: new Date().toISOString()
        }).eq('id', noun.id);
        results.push({ id: noun.id, status: 'ready', source: found.source });
      } catch (err) {
        // Logged so the real cause shows up in Vercel's function logs instead
        // of every failure looking identical from the client's point of view.
        console.error(`[noun-builder/process-images] "${noun.german_noun}" (${noun.id}) failed:`, err?.message || err);
        await adminSupabase.from('noun_builder_nouns').update({ image_status: 'failed' }).eq('id', noun.id);
        results.push({ id: noun.id, status: 'failed', error: err?.message || 'Unknown error' });
      }
    }
    return NextResponse.json({ success: true, results });
  } catch (err) {
    console.error('[noun-builder/process-images] Top-level error:', err?.message || err);
    return NextResponse.json({ error: err?.message || 'Error' }, { status: 500 });
  }
}
