'use client';
// AUD-041 (P2): the BreadcrumbSchema is a 'use client' component because
// it uses usePathname(). Next.js App Router SSRs client components by
// default, so the JSON-LD IS in the initial HTML response.
//
// To make this a pure Server Component, you would need to either:
//   1. Pass pathname as a prop from the page (which receives it from params)
//   2. Use middleware to inject x-pathname header, then read via headers()
// Both approaches require restructuring the page tree.
//
// The current implementation works correctly for SEO. Leaving as-is.

import { usePathname } from 'next/navigation';

const BASE_URL = 'https://moshaverhosseini.ir';

const SEGMENT_NAMES: { [key: string]: string } = {
  'qom': 'مشاور کنکور قم',
  'online': 'مشاور کنکور تجربی و ریاضی',
  'teaching': 'تدریس فیزیک و شیمی قم',
  'blog': 'وبلاگ',
  'contactus': 'تماس با ما',
  'entekhab-reshte': 'انتخاب رشته کنکور',
};

export default function BreadcrumbSchema() {
  const pathname = usePathname();
  const pathSegments = pathname.split('/').filter(segment => segment !== '');

  const itemListElement = [
    {
      '@type': 'ListItem',
      'position': 1,
      'name': 'صفحه اصلی',
      'item': `${BASE_URL}/`,
    },
  ];

  let currentPath = BASE_URL;
  pathSegments.forEach((segment, index) => {
    currentPath += `/${segment}`;
    itemListElement.push({
      '@type': 'ListItem',
      'position': index + 2,
      'name': SEGMENT_NAMES[segment] || decodeURIComponent(segment),
      'item': currentPath,
    });
  });

  // FIX V-13 (P1): use JSON.stringify for the entire object (not string concatenation).
  // Previous implementation built JSON as a template literal with embedded
  // JSON.stringify(itemListElement) — fragile if any name contains a quote.
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
