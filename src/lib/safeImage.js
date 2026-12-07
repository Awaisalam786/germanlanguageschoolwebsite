// next.config.js only whitelists a small set of remote hosts under
// images.remotePatterns (Unsplash + this project's own Supabase storage
// bucket). next/image throws a hard runtime error for any other hostname.
//
// Several image URLs on the site (book covers, bundle covers) come from a
// free-text admin field rather than a guaranteed upload path, so we can't
// assume they're always on an optimizable host. canOptimizeImage() lets
// callers decide, per-image, whether to let next/image's optimizer run or
// fall back to `unoptimized` (still gets correct sizing + native lazy
// loading, just skips the resize/format pipeline) — so an unexpected URL
// degrades gracefully instead of breaking the page.
// Mirrors next.config.mjs's images.remotePatterns exactly, including the
// protocol and pathname constraints — not just the hostname. A URL that
// matches the hostname but not the rest of a configured pattern (e.g. a
// Supabase URL outside the public storage path) is NOT optimizable: Next's
// /_next/image endpoint enforces the full pattern server-side and returns a
// hard 400 for a mismatch, which would show as a broken image if we only
// checked the hostname here.
const OPTIMIZABLE_PATTERNS = [
  { hostname: 'images.unsplash.com', pathTest: () => true },
  {
    hostname: 'owczimivgmivvmsqxpko.supabase.co',
    pathTest: (pathname) => pathname.startsWith('/storage/v1/object/public/'),
  },
];

export function canOptimizeImage(src) {
  if (!src || typeof src !== 'string') return false;
  // A local/relative path (e.g. the "/logo.png" fallback served from the
  // public/ folder before real Supabase settings load) is always safe for
  // next/image to optimize — remotePatterns only restricts external
  // http(s) hosts, not the app's own bundled assets.
  if (src.startsWith('/') && !src.startsWith('//')) return true;
  try {
    const { protocol, hostname, pathname } = new URL(src);
    // remotePatterns in next.config.mjs only declares 'https' patterns, so
    // anything else (ftp:, http:, etc.) can never match regardless of host.
    if (protocol !== 'https:') return false;
    const pattern = OPTIMIZABLE_PATTERNS.find((p) => p.hostname === hostname);
    return pattern ? pattern.pathTest(pathname) : false;
  } catch {
    return false;
  }
}
