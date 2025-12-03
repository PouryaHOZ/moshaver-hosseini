'use client';

import { usePathname } from 'next/navigation';

const externalHtmlStringA = `{
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": "https://moshaverhosseini.ir/#localbusiness",
  "name": "مشاور کنکور دکتر حسینی",
  "alternateName": "مشاور کنکور در قم",
  "slogan": "راه روشن آینده تو، مشاوره و برنامه ریزی با دکتر حسینی",
  "foundingDate": "2018",
  "image": "https://moshaverhosseini.ir/img/profile.jpg",
  "description": "مشاوره کنکور تجربی و ریاضی در قم | مدرس فیزیک و شیمی | دبیر رسمی آموزش و پرورش | دانشجوی پزشکی قم | بهترین مشاور کنکور در قم",
  "url": "https://moshaverhosseini.ir",
  "telephone": "+989931434970",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+989931434970",
    "contactType": "customer service",
    "areaServed": "IR",
    "availableLanguage": ["Persian"]
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "قم",
    "addressRegion": "Qom",
    "addressCountry": "IR",
    "streetAddress": "قم"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 34.6401,
    "longitude": 50.8764
  },
  "openingHours": "Sa-Th 09:00-21:00",
  "priceRange": "$$",
  "areaServed": {
    "@type": "City",
    "name": "قم"
  },
  "serviceType": ["مشاوره کنکور", "تدریس فیزیک و شیمی", "برنامه ریزی کنکور"],
  "sameAs": [
    "https://web.eitaa.com/#@rah_sefid"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "reviewCount": "50",
    "bestRating": "5",
    "worstRating": "1"
  },
  "review": [
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      },
      "author": {
        "@type": "Person",
        "name": "رضا محمدی"
      },
      "reviewBody": "با کمک دکتر حسینی تونستم به رتبه دلخواهم برسم. مشاوره هاشون عالی و برنامه ریزیشون فوق العاده بود."
    },
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      },
      "author": {
        "@type": "Person",
        "name": "فاطمه کریمی"
      },
      "reviewBody": "تدریس فیزیک و شیمی دکتر حسینی بی نظیره. خیلی روان و قابل فهم توضیح میدن."
    }
  ]
}`;

const serviceSchema = `{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "مشاوره کنکور",
  "name": "مشاوره تخصصی کنکور تجربی و ریاضی",
  "description": "ارائه برنامه ریزی درسی، مشاوره تحصیلی و انگیزشی، انتخاب رشته و راهکارهای موفقیت در کنکور توسط دکتر محمدمهدی حسینی.",
  "provider": {
    "@type": "Person",
    "name": "دکتر محمدمهدی حسینی",
    "url": "https://moshaverhosseini.ir"
  },
  "areaServed": {
    "@type": "City",
    "name": "قم"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "خدمات مشاوره کنکور",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "مشاوره تحصیلی",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "مشاوره حضوری"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "مشاوره آنلاین"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "برنامه ریزی درسی"
            }
          }
        ]
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "تدریس خصوصی فیزیک"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "تدریس خصوصی شیمی"
        }
      }
    ]
  }
}`;

const breadcrumbSchema = (pathname: string) => {
  const pathSegments = pathname.split('/').filter(segment => segment !== '');
  const itemListElement = [
    {
      '@type': 'ListItem',
      'position': 1,
      'name': 'صفحه اصلی',
      'item': 'https://moshaverhosseini.ir/'
    }
  ];

  let currentPath = 'https://moshaverhosseini.ir';
  pathSegments.forEach((segment, index) => {
    currentPath += `/${segment}`;
    itemListElement.push({
      '@type': 'ListItem',
      'position': index + 2,
      'name': decodeURIComponent(segment),
      'item': currentPath
    });
  });

  return `{
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": ${JSON.stringify(itemListElement)}
  }`;
};

export default function Schema() {
  const pathname = usePathname();
    return (<>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: externalHtmlStringA }}
      />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serviceSchema }}
      />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbSchema(pathname) }}
      />
      {/* Removed global FAQ schema as it's now handled by individual pages */}
    </>);
}
