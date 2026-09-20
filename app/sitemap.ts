import type { MetadataRoute } from 'next';
//import { getWeblogs } from '@/app/lib/strapi';

// FIX AUD-025 (P1): use a fixed build timestamp instead of new Date() so
// Google sees stable lastModified values that reflect actual content changes
// rather than the current crawl time. Update this constant when publishing
// new content (or wire to CMS-driven timestamps when Strapi is back online).
const LAST_UPDATED = new Date('2026-09-16T00:00:00.000Z');
const BASE_URL = 'https://moshaverhosseini.ir';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // FIX AUD-010 (DEFERRED): blog entries are intentionally NOT included
  // because Strapi CMS is offline. When Strapi is restored, uncomment the
  // fetch and map blog entries with their actual updatedAt timestamps.
  //
  // const weblogs = await getWeblogs();
  // const blogEntries: MetadataRoute.Sitemap = weblogs.map((blog) => ({
  //   url: `${BASE_URL}/blog/${blog.slug}`,
  //   lastModified: blog.updatedAt || blog.publishedAt || LAST_UPDATED,
  //   changeFrequency: 'weekly',
  //   priority: 0.7,
  // }));

  return [
    {
      url: BASE_URL,
      lastModified: LAST_UPDATED,
      changeFrequency: 'weekly',
      priority: 1,
      // FIX AUD-052 (P2): image sitemap entries for image SEO.
      images: [
        `${BASE_URL}/img/profile.webp`,
        `${BASE_URL}/img/introduction-image.webp`,
      ],
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/online`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'weekly',
      priority: 1,
      images: [`${BASE_URL}/img/profile.webp`],
    },
    {
      url: `${BASE_URL}/qom`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'weekly',
      priority: 1,
      images: [`${BASE_URL}/img/profile.webp`],
    },
    {
      url: `${BASE_URL}/qom/teaching`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'weekly',
      priority: 1,
      images: [`${BASE_URL}/img/teaching-image.jpg`],
    },
    {
      url: `${BASE_URL}/entekhab-reshte`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'weekly',
      priority: 1,
      images: [`${BASE_URL}/img/profile.webp`],
    },
    {
      url: `${BASE_URL}/contactus`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
      images: [`${BASE_URL}/img/profile.webp`],
    },
    // AUD-071 (P3): About page
    {
      url: `${BASE_URL}/about`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.6,
      images: [`${BASE_URL}/img/profile.webp`],
    },
    // AUD-072 (P3): Trust pages
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/llms.txt`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/feed.xml`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.5,
    },
    // ...blogEntries,
  ];
}
