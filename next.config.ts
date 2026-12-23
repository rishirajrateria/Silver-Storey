import type { NextConfig } from 'next';

const ONE_YEAR = 'public, max-age=31536000, immutable';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: '**.blob.vercel-storage.com' },
      { protocol: 'https', hostname: 'img.youtube.com' },
    ],
  },
  /**
   * The residential and commercial project landing pages were retired; their
   * work now lives in the room galleries. A permanent redirect keeps old
   * Google results, brochures and shared links working, and hands the pages'
   * existing ranking to /gallery rather than throwing it away on a 404.
   */
  async redirects() {
    // Every URL the previous (Wix) site published, mapped to its closest page
    // here, so nothing Google or a shared link knows about ends in a 404.
    const legacy: [string, string][] = [
      ['/silverstorey', '/'],
      ['/silver-storey-interior-designers-kolkata-india-about-us', '/about-us'],
      [
        '/silver-storey-interior-designers-kolkata-india-residential-projects',
        '/gallery',
      ],
      [
        '/silver-storey-commercial-designers-kolkata-india-residential-projects',
        '/services/commercial-office-interiors',
      ],
      [
        '/silver-storey-interior-designers-kolkata-india-how-it-works',
        '/how-it-works',
      ],
      ['/silver-storey-interior-designers-kolkata-india-contact', '/contact'],
      ['/silver-storey-pricing-structure', '/pricing-structure'],
      ['/silver-storey-terms-and-conditions', '/terms-conditions'],
      ['/pages-sitemap.xml', '/sitemap-index.xml'],
    ];
    return [
      ...legacy.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      // Crawlers and people try /sitemap.xml first; the split sitemaps live
      // behind an index, so send them there rather than to a 404.
      {
        source: '/sitemap.xml',
        destination: '/sitemap-index.xml',
        permanent: true,
      },
      // The site covers Kolkata and the rest of West Bengal only. The India
      // hub, the other states' hubs and city pages, and every service page
      // for a city other than Kolkata and Siliguri were retired; each redirects to the
      // closest page that still exists, so old links keep their value.
      {
        source: '/interior-designers',
        destination: '/interior-designers/west-bengal',
        permanent: true,
      },
      {
        // Any state segment other than west-bengal, with or without a city
        // below it. "(?:/|$)" ends the lookahead at the segment boundary:
        // a bare "$" anchors to the end of the whole URL, which would let
        // /interior-designers/west-bengal/howrah through the filter.
        source:
          '/interior-designers/:state((?!west-bengal(?:/|$))[^/]+)/:path*',
        destination: '/interior-designers/west-bengal',
        permanent: true,
      },
      {
        // Only Kolkata and Siliguri have service pages; any other city
        // segment redirects to the service page. "(?:/|$)" ends the lookahead
        // at the segment boundary, as above.
        source:
          '/services/:service/:city((?!(?:kolkata|siliguri)(?:/|$))[^/]+)',
        destination: '/services/:service',
        permanent: true,
      },
      // District pages live under /districts/<slug>; the bare folder has no
      // page of its own, so send it to the state hub that lists them all.
      {
        source: '/interior-designers/:state/districts',
        destination: '/interior-designers/:state',
        permanent: true,
      },
      {
        source: '/residential-projects',
        destination: '/gallery',
        permanent: true,
      },
      {
        source: '/commercial-projects',
        destination: '/gallery',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      // Static media in /public never changes without a new filename → cache for a year.
      {
        source: '/videos/:path*',
        headers: [{ key: 'Cache-Control', value: ONE_YEAR }],
      },
      {
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: ONE_YEAR }],
      },
      {
        source:
          '/:file(favicon.ico|home_logo.avif|icon-192.png|icon-512.png|apple-touch-icon.png)',
        headers: [{ key: 'Cache-Control', value: ONE_YEAR }],
      },
      // Local uploads carry a content hash in the filename (name-1a2b3c4d.webp),
      // so a changed image is a new URL and the old one can be cached forever.
      {
        source: '/uploads/:path*',
        headers: [{ key: 'Cache-Control', value: ONE_YEAR }],
      },
      // Sitemaps, robots and llms.txt: cache at the edge for an hour.
      {
        source: '/:file(robots.txt|llms.txt|llms-full.txt|sitemap-index.xml)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400',
          },
        ],
      },
      {
        source: '/sitemap/:id.xml',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400',
          },
        ],
      },
      // Security/perf hygiene headers on everything.
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=()',
          },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          // Preview and development deployments on Vercel are never indexed.
          ...(process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production'
            ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]
            : []),
        ],
      },
    ];
  },
};

export default nextConfig;
