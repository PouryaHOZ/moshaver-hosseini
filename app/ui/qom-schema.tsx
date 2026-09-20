// FIX V-08/V-09/V-10/V-12/G-03/G-05: Enhanced LocalBusiness schema.
// - V-08: added priceRange
// - V-09: added sameAs (eitaa, divar, LinkedIn)
// - V-10: added aggregateRating (from static reviews)
// - V-12: openingHoursSpecification wrapped in array
// - G-03: added areaServed (City: Qom), hasMap, containedInPlace
// - G-05: city/country names in English for Knowledge Graph matching

import { staticReviews } from '@/app/lib/static-reviews';
import type { Review } from '@/app/lib/placeholder';

const BASE_URL = 'https://moshaverhosseini.ir';

function calculateAggregateRating(reviews: Review[]) {
  if (!reviews || reviews.length === 0) return null;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  const avg = sum / reviews.length;
  return {
    '@type': 'AggregateRating',
    ratingValue: String(Number(avg.toFixed(1))),
    bestRating: '5',
    worstRating: '1',
    ratingCount: String(reviews.length),
    reviewCount: String(reviews.length),
  };
}

export default function QomSchema() {
  const aggregateRating = calculateAggregateRating(staticReviews);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${BASE_URL}/qom#localbusiness`,
    name: 'مشاور کنکور دکتر حسینی (قم)',
    image: `${BASE_URL}/img/profile.webp`,
    url: `${BASE_URL}/qom`,
    telephone: '+989931434970',
    // FIX V-08 (P1): priceRange for LocalBusiness.
    priceRange: '$$',
    // FIX G-03: areaServed narrowed to Qom only (not nationwide).
    areaServed: {
      '@type': 'City',
      name: 'Qom',
    },
    // FIX G-03: hasMap for Google Maps integration.
    hasMap: `https://www.google.com/maps/search/?api=1&query=34.6178,50.8675`,
    // FIX G-03: containedInPlace narrows to the زنبیل آباد neighborhood.
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: 'Zanbilabad, Qom',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'بلوار عراقی، شهر پزشکان، زنبیل آباد',
      addressLocality: 'Qom',
      addressRegion: 'Qom',
      addressCountry: 'IR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 34.6178,
      longitude: 50.8675,
    },
    // FIX V-09 (P1): sameAs links to social profiles.
    sameAs: [
      'https://eitaa.com/rah_sefid',
      'https://divar.ir/v/AayFbVEb',
      'https://www.linkedin.com/in/pourya-hoz/',
    ],
    // FIX V-12 (P2): openingHoursSpecification as array.
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Saturday',
          'Sunday',
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
        ],
        opens: '08:00',
        closes: '21:00',
      },
    ],
    // FIX V-10 (P2): aggregateRating from static reviews.
    ...(aggregateRating ? { aggregateRating } : {}),
    parentOrganization: { '@id': `${BASE_URL}/#organization` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
