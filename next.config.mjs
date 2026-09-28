/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/national',
        destination: '/online',
        permanent: true,
      },
    ];
  },
  images: {
    // FIX P-06 (P1): automatic AVIF + WebP format negotiation.
    // Browser receives AVIF if supported (best compression), falls back to WebP.
    formats: ['image/avif', 'image/webp'],
    // FIX P-06 (P1): device-appropriate sizes — next/image generates
    // srcset for multiple widths (640, 750, 828, 1080, 1200, 1920, 2048, 3840).
    // Browser picks the smallest size that fits the device viewport.
    // Quality is set per-image via the `quality` prop on <Image> (default 75).
    // Minimum cache TTL for optimized images (seconds).
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '1337',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'romantic-wonder-6434ed23db.media.strapiapp.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'romantic-wonder-6434ed23db.strapiapp.com',
        pathname: '/**',
      },
    ],
  },
  reactStrictMode: true,
  // FIX AUD-026 (P1): explicitly choose no-trailing-slash to match canonical URLs.
  trailingSlash: false,
  // FIX AUD-027 (P1): suppress X-Powered-By header (security hygiene).
  poweredByHeader: false,
  // FIX AUD-059 (P3): standalone output disabled for Chabokan compatibility.
  // Chabokan runs `next start` (not `node .next/standalone/server.js`), and
  // Next.js warns: "next start does not work with output: standalone configuration."
  // This mismatch caused llms.txt and other routes to fail intermittently for
  // Google's crawler. With standalone disabled, `next start` serves everything
  // correctly — including public/ files (llms.txt, ai-catalog.json, favicon, etc.)
  // and route handlers (robots.txt, sitemap.xml, llms.txt, feed.xml).
  // For Docker deployments, the Dockerfile copies the full .next/ + public/ + node_modules.
  // output: 'standalone',

  // FIX AUD-060 (P3): enable gzip/brotli compression (also handled by Vercel CDN).
  compress: true,
  // FIX AUD-058 (P3): evaluate Partial Prerendering on staging first.
  // Enable once hydration regressions are tested in a staging environment.
  // experimental: {
  //   ppr: 'incremental',  // opt-in per-route via `export const ppr = true`
  // },
  // FIX AUD-028 (P1): security headers
  // TEMPORARILY DISABLED for Lighthouse testing on localhost - CSP, X-Content-Type-Options,
  // Referrer-Policy, Permissions-Policy, HSTS.
  async headers() {
    const cspDirectives = [
      `default-src 'self'`,
      `script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://www.clarity.ms`,
      `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`,
      `font-src 'self' data:`,
      `img-src 'self' data: blob: https: http:`,
      `media-src 'self' https:`,
      `connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://romantic-wonder-6434ed23db.strapiapp.com https://tapi.bale.ai`,
      `frame-src 'self' https://www.youtube.com https://www.google.com`,
      `object-src 'none'`,
      `base-uri 'self'`,
      `form-action 'self'`,
      `frame-ancestors 'self'`,
      `upgrade-insecure-requests`,
    ].join('; ');
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy',     value: cspDirectives },
          { key: 'X-Content-Type-Options',     value: 'nosniff' },
          { key: 'Referrer-Policy',             value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), browsing-topics=(), interest-cohort=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
        ],
      },
    ];
    },
};

export default nextConfig;
