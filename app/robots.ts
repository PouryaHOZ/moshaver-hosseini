import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // FIX AUD-004 (P0): do NOT block /_next/ - it contains CSS/JS needed to render.
        // Only block /api/ (route handlers should not be crawled) and /admin/.
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      // FIX AUD-015 (P1): explicitly allow LLM crawlers for AEO citation.
      // Per project owner direction, the site welcomes citation by answer engines.
      { userAgent: 'GPTBot',          allow: '/' },
      { userAgent: 'ClaudeBot',       allow: '/' },
      { userAgent: 'Google-Extended', allow: '/' },
      { userAgent: 'CCBot',           allow: '/' },
      { userAgent: 'PerplexityBot',   allow: '/' },
      { userAgent: 'Amazonbot',       allow: '/' },
      { userAgent: 'Bytespider',      allow: '/' },
      { userAgent: 'Applebot',        allow: '/' },
    ],
    sitemap: 'https://moshaverhosseini.ir/sitemap.xml',
    host: 'https://moshaverhosseini.ir',
  };
}
