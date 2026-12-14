import { NextResponse } from 'next/server';

let staleCache = null;

// No Place ID needed — this searches for the business by name/website
// directly, which Google Places API (New) resolves to the right listing.
// Override with GOOGLE_PLACES_SEARCH_QUERY if the business name ever changes.
const DEFAULT_QUERY = 'German Learning School germanlearningschool.com Pakistan';

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;

  if (!apiKey) {
    if (staleCache) return NextResponse.json(staleCache);
    return NextResponse.json({ error: true, message: 'Missing API Key' }, { status: 500 });
  }

  const textQuery = process.env.GOOGLE_PLACES_SEARCH_QUERY || DEFAULT_QUERY;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'places.id,places.displayName,places.rating,places.userRatingCount,places.googleMapsUri,places.reviews',
      },
      body: JSON.stringify({ textQuery, maxResultCount: 1 }),
      signal: controller.signal,
      next: { revalidate: 86400 }, // Cache for 24 hours — keeps this well within Google's free quota regardless of site traffic
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Google API error: ${res.status} ${errorText}`);
    }

    const data = await res.json();
    const place = data.places?.[0];

    if (!place) {
      throw new Error('No matching place found for the configured search query');
    }

    const reviewsList = (place.reviews || []).map((r, index) => ({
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
      averageRating: place.rating || null,
      totalReviews: place.userRatingCount || 0,
      placeUrl: place.googleMapsUri || null,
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
