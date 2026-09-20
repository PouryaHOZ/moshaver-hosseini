// ============================================================================
// Per-page schema data generators.
// Each function returns a JSON-LD object for a specific page type.
// Used with the <JsonLd> helper to inject server-rendered structured data.
//
// Geographic targeting strategy (G-01 through G-06):
//   /               → broad (Qom + Iran)
//   /qom            → local (Qom only)
//   /qom/teaching   → local (Qom only) + Course schema
//   /online         → nationwide (7 major cities + Iran)
//   /contactus      → local (Qom — physical location)
//   /about          → no areaServed (author bio page)
//   /privacy-policy → no areaServed
//   /terms           → no areaServed
// ============================================================================

const BASE_URL = 'https://moshaverhosseini.ir';
const LAST_UPDATED = '2026-09-16';

// ─── Shared building blocks ─────────────────────────────────────────────

const qomCity = { '@type': 'City', name: 'Qom' };
const iranCountry = { '@type': 'Country', name: 'Iran' };

// FIX G-05: city names in English for Google Knowledge Graph matching.
const majorCities = [
  { '@type': 'City', name: 'Tehran' },
  { '@type': 'City', name: 'Isfahan' },
  { '@type': 'City', name: 'Shiraz' },
  { '@type': 'City', name: 'Tabriz' },
  { '@type': 'City', name: 'Mashhad' },
  { '@type': 'City', name: 'Sari' },
  { '@type': 'City', name: 'Rasht' },
];

// ─── WebPage schema (N-01, N-07 through N-11) ──────────────────────────

export function webPageSchema(opts: {
  path: string;
  name: string;
  description: string;
  areaServed?: Record<string, unknown> | Record<string, unknown>[];
  about?: Record<string, unknown>;
  mainEntity?: Record<string, unknown>;
}) {
  return {
    '@type': 'WebPage',
    '@id': `${BASE_URL}${opts.path}#webpage`,
    url: `${BASE_URL}${opts.path}`,
    name: opts.name,
    description: opts.description,
    isPartOf: { '@id': `${BASE_URL}/#website` },
    inLanguage: 'fa-IR',
    dateModified: LAST_UPDATED,
    ...(opts.areaServed ? { areaServed: opts.areaServed } : {}),
    ...(opts.about ? { about: opts.about } : {}),
    ...(opts.mainEntity ? { mainEntity: opts.mainEntity } : {}),
    // N-09/N-10: author + publisher for E-E-A-T.
    author: { '@id': `${BASE_URL}/#person` },
    publisher: { '@id': `${BASE_URL}/#organization` },
  };
}

// ─── Service schemas (G-01: per-page, different areaServed) ───────────

function serviceBase(opts: {
  name: string;
  description: string;
  serviceType: string[];
  areaServed: Record<string, unknown> | Record<string, unknown>[];
}) {
  return {
    '@type': 'Service',
    '@id': `${BASE_URL}/#service`,
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    provider: { '@id': `${BASE_URL}/#organization` },
    areaServed: opts.areaServed,
    // FIX V-06 (P2): aggregateRating ref (populated by review-section-client).
    // When DB reviews are live, this will reference the server-side aggregate.
  };
}

// Homepage Service: broad (Qom + Iran) — targets both local and nationwide.
export function homepageServiceSchema() {
  return serviceBase({
    name: 'خدمات آموزشی و مشاوره دکتر حسینی',
    description: 'ارائه برنامه ریزی درسی شخصی، مشاوره تحصیلی و انگیزشی، و تدریس خصوصی فیزیک و شیمی (تستی و تشریحی) برای مقاطع دهم تا دوازدهم و داوطلبان کنکور. مشاوره حضوری در قم و آنلاین در سراسر کشور.',
    serviceType: ['مشاوره کنکور', 'تدریس خصوصی'],
    areaServed: [qomCity, iranCountry],
  });
}

// /qom Service: local (Qom only).
export function qomServiceSchema() {
  return serviceBase({
    name: 'مشاوره حضوری کنکور در قم',
    description: 'مشاوره حضوری کنکور تجربی و ریاضی در قم. برنامه‌ریزی شخصی، جلسات مشاوره حضوری در دفتر زنبیل‌آباد (بلوار عراقی).',
    serviceType: ['مشاوره کنکور حضوری قم'],
    areaServed: qomCity,
  });
}

// /qom/teaching Service: local (Qom only) — tutoring focus.
export function qomTeachingServiceSchema() {
  return serviceBase({
    name: 'تدریس خصوصی فیزیک و شیمی کنکور در قم',
    description: 'تدریس تخصصی و مفهومی فیزیک و شیمی در قم توسط دکتر محمدمهدی حسینی. آمادگی برای کنکور و امتحانات نهایی با متد مفهومی-تستی.',
    serviceType: ['تدریس فیزیک', 'تدریس شیمی'],
    areaServed: qomCity,
  });
}

// /online Service: nationwide (7 major cities + Iran).
export function onlineServiceSchema() {
  return serviceBase({
    name: 'مشاوره آنلاین و تلفنی کنکور سراسر کشور',
    description: 'مشاوره آنلاین و تلفنی کنکور تجربی و ریاضی برای دانش‌آموزان سراسر کشور. برنامه‌ریزی شخصی، جلسات منظم هفتگی، پیگیری روزانه. خدمات در تهران، اصفهان، شیراز، تبریز، مشهد، ساری، رشت و سایر شهرها.',
    serviceType: ['مشاوره کنکور آنلاین', 'مشاوره تلفنی'],
    areaServed: [...majorCities, iranCountry],
  });
}

// /entekhab-reshte Service: nationwide (Qom local + Iran nationwide).
export function entekhabReshteServiceSchema() {
  return serviceBase({
    name: 'مشاوره انتخاب رشته کنکور تجربی و ریاضی',
    description: 'مشاوره تخصصی انتخاب رشته کنکور تجربی و ریاضی با دکتر محمدمهدی حسینی. شامل ارزیابی نمرات، تحلیل ظرفیت‌ها، تنظیم چیدمان قبولی، و پیگیری تا اعلام نتایج نهایی. حضوری در قم و آنلاین سراسر کشور.',
    serviceType: ['انتخاب رشته کنکور', 'مشاوره انتخاب رشته', 'چیدمان قبولی'],
    areaServed: [qomCity, iranCountry],
  });
}

// /entekhab-reshte Course schema.
export function entekhabReshteCourseSchema() {
  return {
    '@type': 'Course',
    '@id': `${BASE_URL}/entekhab-reshte#course`,
    name: 'انتخاب رشته کنکور تجربی و ریاضی با دکتر حسینی',
    description: 'دوره مشاوره انتخاب رشته کنکور شامل ارزیابی نمرات، تحلیل ظرفیت‌ها، تنظیم چیدمان قبولی، و پیگیری تا روز اعلام نتایج نهایی کنکور.',
    provider: { '@id': `${BASE_URL}/#organization` },
    inLanguage: 'fa-IR',
    areaServed: [qomCity, iranCountry],
    hasCourseInstance: [
      {
        '@type': 'CourseInstance',
        courseMode: 'onsite',
        location: {
          '@type': 'Place',
          name: 'قم، زنبیل آباد، بلوار عراقی',
          address: { '@type': 'PostalAddress', addressLocality: 'Qom', addressCountry: 'IR' },
        },
      },
      {
        '@type': 'CourseInstance',
        courseMode: 'online',
        location: { '@type': 'Place', name: 'Iran (online)' },
      },
    ],
  };
}

// ─── Course schema (N-03) for /qom/teaching ───────────────────────────

export function courseSchema() {
  return {
    '@type': 'Course',
    '@id': `${BASE_URL}/qom/teaching#course`,
    name: 'تدریس خصوصی فیزیک و شیمی کنکور در قم',
    description: 'دوره تدریس مفهومی-تستی فیزیک و شیمی برای داوطلبان کنکور تجربی و ریاضی در قم. شامل حل تست‌های کنکور ۱۰ سال اخیر، جزوات اختصاصی، و آمادگی برای امتحانات نهایی.',
    provider: {
      '@id': `${BASE_URL}/#organization`,
    },
    inLanguage: 'fa-IR',
    // Course is in Qom only.
    areaServed: qomCity,
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'onsite',
      location: {
        '@type': 'Place',
        name: 'قم، زنبیل آباد، بلوار عراقی',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Qom',
          addressCountry: 'IR',
        },
      },
    },
  };
}

// ─── ItemList schema (N-04) for tops section ───────────────────────────

export function itemListSchema(opts: {
  name: string;
  items: { name: string; description: string }[];
}) {
  return {
    '@type': 'ItemList',
    name: opts.name,
    itemListElement: opts.items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      description: item.description,
    })),
  };
}

// ─── AggregateRating + Review (V-15: server-side consolidation) ────────

import { staticReviews } from './static-reviews';
import type { Review } from './placeholder';

export function reviewsGraph() {
  if (!staticReviews || staticReviews.length === 0) return null;

  const sum = staticReviews.reduce((acc, r) => acc + r.rating, 0);
  const avg = sum / staticReviews.length;

  const reviewItems = staticReviews.map((review) => ({
    '@type': 'Review',
    itemReviewed: { '@id': `${BASE_URL}/#organization` },
    author: {
      '@type': 'Person',
      name: review.fullName,
    },
    reviewBody: review.message,
    reviewRating: {
      '@type': 'Rating',
      ratingValue: String(review.rating),
      bestRating: '5',
      worstRating: '1',
    },
    datePublished: new Date(review.createdAt).toISOString(),
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AggregateRating',
        itemReviewed: { '@id': `${BASE_URL}/#organization` },
        ratingValue: String(Number(avg.toFixed(1))),
        bestRating: '5',
        worstRating: '1',
        ratingCount: String(staticReviews.length),
        reviewCount: String(staticReviews.length),
      },
      ...reviewItems,
    ],
  };
}
