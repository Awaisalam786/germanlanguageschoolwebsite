import { NextResponse } from 'next/server';

let staleCache = null;

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACES_PLACE_ID;

  if (!apiKey || !placeId) {
    if (staleCache) return NextResponse.json(staleCache);
    return NextResponse.json({ error: true, message: 'Missing API Key or Place ID' }, { status: 500 });
  }

  const url = `https://places.googleapis.com/v1/places/${placeId}`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'id,displayName,rating,userRatingCount,googleMapsUri,reviews',
      },
      signal: controller.signal,
      next: { revalidate: 86400 }, // Cache for 24 hours — keeps this well within Google's free quota regardless of site traffic
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Google API error: ${res.status} ${errorText}`);
    }

    const data = await res.json();

    const reviewsList = (data.reviews || []).map((r, index) => ({
      id: r.name || index.toString(),
      rating: r.rating,
      text: r.text?.text || '',
      relativeTime: r.relativePublishTimeDescription || '',
      avatar: r.authorAttribution?.photoUri || '',
      author: r.authorAttribution?.displayName || 'Anonymous',
      authorUrl: r.authorAttribution?.uri || '',
    }));

    const normalized = {
      isConfigured: true,
      averageRating: data.rating || null,
      totalReviews: data.userRatingCount || 0,
      placeUrl: data.googleMapsUri || null,
      reviews: reviewsList,
    };

    staleCache = normalized;
    return NextResponse.json(normalized);
  } catch (error) {
    console.error('[Google Reviews API]', error.message);
    if (staleCache) {
      return NextResponse.json(staleCache);
    }
    return NextResponse.json({ error: true, message: error.message }, { status: 500 });
  }
}
