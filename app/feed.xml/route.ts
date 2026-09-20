// FIX AUD-051 (P2): RSS feed at /feed.xml for RSS autodiscovery.
// Currently returns a static feed since the blog subsystem is disabled
// (AUD-001 / AUD-002 deferred). When Strapi is restored, replace the
// static items with getWeblogs()-based entries.
//
// Cache: 1 hour at edge, 24 hours at CDN.

const BASE_URL = 'https://moshaverhosseini.ir';
const FEED_UPDATED = new Date('2026-09-16T00:00:00.000Z').toUTCString();

export function GET() {
  // Static items describing the site's main pages. Replace with blog posts
  // when the blog subsystem is reactivated.
  const items = [
    {
      title: 'صفحه اصلی - مشاور کنکور دکتر حسینی',
      link: `${BASE_URL}/`,
      description: 'دکتر محمدمهدی حسینی، مشاور برتر کنکور تجربی و ریاضی. مشاوره حضوری در قم و آنلاین در سراسر کشور.',
      guid: `${BASE_URL}/`,
    },
    {
      title: 'مشاوره آنلاین کنکور - سراسر کشور',
      link: `${BASE_URL}/online`,
      description: 'مشاوره تلفنی و آنلاین کنکور برای دانش‌آموزان سراسر کشور. برنامه‌ریزی شخصی، جلسات منظم هفتگی.',
      guid: `${BASE_URL}/online`,
    },
    {
      title: 'مشاوره کنکور در قم - حضوری',
      link: `${BASE_URL}/qom`,
      description: 'مشاوره حضوری کنکور تجربی و ریاضی در قم. دفتر در زنبیل‌آباد، بلوار عراقی.',
      guid: `${BASE_URL}/qom`,
    },
    {
      title: 'تدریس فیزیک و شیمی در قم',
      link: `${BASE_URL}/qom/teaching`,
      description: 'تدریس خصوصی فیزیک و شیمی کنکور در قم توسط دکتر حسینی (مدرس رسمی آموزش و پرورش).',
      guid: `${BASE_URL}/qom/teaching`,
    },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>مشاور کنکور دکتر حسینی</title>
    <link>${BASE_URL}</link>
    <description>مقالات و اخبار مشاوره کنکور دکتر محمدمهدی حسینی - فیزیک و شیمی و برنامه‌ریزی درسی.</description>
    <language>fa-IR</language>
    <lastBuildDate>${FEED_UPDATED}</lastBuildDate>
    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    ${items
      .map(
        (item) => `
    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${item.link}</link>
      <guid isPermaLink="true">${item.guid}</guid>
      <description>${escapeXml(item.description)}</description>
    </item>`
      )
      .join('')}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
