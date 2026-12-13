/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'owczimivgmivvmsqxpko.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
    // Next's default (60s) makes the image optimizer re-check the source on
    // almost every request, which PageSpeed Insights flags under "Use
    // efficient cache lifetimes". These images (Unsplash stock photos,
    // Supabase-stored certificates/gallery photos) don't change once
    // uploaded, so cache the optimized output for a year instead.
    minimumCacheTTL: 31536000,
  },
  // Static files in /public (logo, og-image, berlin-gate.webp, etc.) are
  // otherwise served without a long-lived Cache-Control header, which is the
  // other source of the "Use efficient cache lifetimes" finding. These are
  // content-addressed enough in practice (logo/OG image rarely change, and
  // are updated via a filename change or redeploy when they do) to cache
  // for a year at the edge/browser.
  async headers() {
    return [
      {
        source: '/:path*(svg|jpg|jpeg|png|webp|avif|gif|ico|woff|woff2|ttf|otf)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  // Without this, Vercel's serverless bundler can fail to load sharp's
  // native binary at runtime (used by /api/noun-builder/process-images
  // to resize fetched images), causing that route to error out silently.
  serverExternalPackages: ['sharp'],
  // serverExternalPackages alone isn't always enough: Next's output file
  // tracing can still miss sharp's platform-specific native binary
  // (@img/sharp-linux-x64 etc.) when bundling this specific route for
  // Vercel's serverless functions, causing "Failed to load external
  // module sharp..." at runtime. Explicitly include it.
  outputFileTracingIncludes: {
    '/api/noun-builder/process-images': ['node_modules/sharp/**/*', 'node_modules/@img/**/*'],
  },
  async redirects() {
    return [
      {
        source: '/blog/german-a1-syllabus-explained',
        destination: '/german-a1-syllabus',
        permanent: true,
      },
      {
        source: '/blog/german-a1-syllabus',
        destination: '/german-a1-syllabus',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
