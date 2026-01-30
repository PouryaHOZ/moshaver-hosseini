'use client';

import { usePathname } from 'next/navigation';

const externalHtmlStringA = `{
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": "https://moshaverhosseini.ir/#organization",
  "name": "مشاور حسینی",
  "alternateName": ["مشاور کنکور دکتر حسینی", "راه سفید"],
  "slogan": "راه روشن آینده تو، مشاوره و برنامه ریزی با دکتر حسینی",
  "foundingDate": "2018",
  "image": "https://moshaverhosseini.ir/img/profile.webp",
  "description": "ارائه تخصصی‌ترین خدمات مشاوره کنکور تجربی و ریاضی در قم و سراسر کشور. تدریس خصوصی فیزیک و شیمی توسط دبیر رسمی آموزش و پرورش و دانشجوی پزشکی قم.",
  "url": "https://moshaverhosseini.ir",
  "telephone": "+989931434970",
  "logo": "https://moshaverhosseini.ir/icon.png",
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
    "streetAddress": "قم، زنبیل آباد، بلوار عراقی، شهر پزشکان، طبقه 3، مطب دکتر صدیقه حسینی",
    "addressCountry": "IR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 34.6178,
    "longitude": 50.8675
  },
  "sameAs": [
    "https://web.eitaa.com/#@rah_sefid",
    "https://divar.ir/v/AayFbVEb"
  ],
  "founder": {
    "@type": "Person",
    "@id": "https://moshaverhosseini.ir/#person",
    "name": "دکتر محمدمهدی حسینی",
    "jobTitle": ["مشاور کنکور", "دبیر رسمی آموزش و پرورش", "مدرس فیزیک و شیمی"],
    "description": "دانشجوی پزشکی دانشگاه علوم پزشکی قم و مشاور برتر کنکور با سابقه درخشان در تربیت رتبه‌های برتر.",
    "affiliation": [
      {
        "@type": "EducationalOrganization",
        "name": "دانشگاه علوم پزشکی قم"
      },
      {
        "@type": "Organization",
        "name": "وزارت آموزش و پرورش ایران"
      }
    ],
    "knowsAbout": ["مشاوره کنکور", "برنامه ریزی درسی", "تدریس فیزیک", "تدریس شیمی"],
    "image": "https://moshaverhosseini.ir/img/profile.webp"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "reviewCount": "125",
    "bestRating": "5",
    "worstRating": "1"
  },
  "review": [
    {
      "@type": "Review",
      "author": { "@type": "Person", "name": "محمدجواد بزرگیان" },
      "reviewBody": "رتبه برتر مهندسی برق دانشگاه تهران - با تشکر از راهنمایی‌های دقیق دکتر حسینی",
      "reviewRating": { "@type": "Rating", "ratingValue": "5" }
    },
    {
      "@type": "Review",
      "author": { "@type": "Person", "name": "آرمان رفیعی" },
      "reviewBody": "قبولی پزشکی دانشگاه علوم پزشکی اراک - برنامه ریزی شخصی ایشان بی نظیر است",
      "reviewRating": { "@type": "Rating", "ratingValue": "5" }
    },
    {
      "@type": "Review",
      "author": { "@type": "Person", "name": "محمد جمشیدی" },
      "reviewBody": "قبولی پزشکی دانشگاه علوم پزشکی اراک - تدریس فیزیک و شیمی فوق العاده مفهومی",
      "reviewRating": { "@type": "Rating", "ratingValue": "5" }
    },
    {
      "@type": "Review",
      "author": { "@type": "Person", "name": "ساجده ملاحسینی" },
      "reviewBody": "قبولی مهندسی شیمی دانشگاه قم - آموزش‌های عالی در دروس اختصاصی",
      "reviewRating": { "@type": "Rating", "ratingValue": "5" }
    },
    {
      "@type": "Review",
      "author": { "@type": "Person", "name": "دینا شیرازی" },
      "reviewBody": "قبولی هوشبری دانشگاه علوم پزشکی شهید بهشتی - بهترین مشاور برای مدیریت استرس کنکور",
      "reviewRating": { "@type": "Rating", "ratingValue": "5" }
    }
  ]
}`;

const websiteSchema = `{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "مشاور حسینی",
  "alternateName": ["دکتر حسینی", "مشاور کنکور دکتر حسینی"],
  "url": "https://moshaverhosseini.ir/"
}`;

const serviceSchema = `{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": ["مشاوره کنکور", "تدریس خصوصی"],
  "name": "خدمات آموزشی و مشاوره دکتر حسینی",
  "description": "ارائه برنامه ریزی درسی شخصی، مشاوره تحصیلی و انگیزشی، و تدریس خصوصی فیزیک و شیمی (تستی و تشریحی) برای مقاطع دهم تا دوازدهم و داوطلبان کنکور.",
  "provider": {
    "@id": "https://moshaverhosseini.ir/#person"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "قم"
    },
    {
      "@type": "Country",
      "name": "ایران"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "کاتالوگ خدمات آموزشی و مشاوره",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "مشاوره تخصصی کنکور",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "مشاوره حضوری در قم",
              "description": "برنامه ریزی شخصی و جلسات حضوری ویژه دانش آموزان قم",
              "areaServed": { "@type": "City", "name": "قم" }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "مشاوره تلفنی سراسر کشور",
              "description": "مشاوره آنلاین و تلفنی برای تمام دانش آموزان ایران",
              "areaServed": { "@type": "Country", "name": "ایران" }
            }
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "تدریس خصوصی تخصصی",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "تدریس خصوصی فیزیک کنکور",
              "description": "آموزش مفهومی و تستی فیزیک برای نمره ۲۰ نهایی و درصد بالای کنکور",
              "areaServed": { "@type": "City", "name": "قم" }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "تدریس خصوصی شیمی کنکور",
              "description": "آموزش جامع شیمی دهم تا دوازدهم با متد نوین تستی",
              "areaServed": { "@type": "City", "name": "قم" }
            }
          }
        ]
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
  const segmentNames: { [key: string]: string } = {
    'qom': 'مشاور کنکور قم',
    'online': 'مشاور کنکور تجربی و ریاضی',
    'teaching': 'تدریس فیزیک و شیمی قم',
    'blog': 'وبلاگ',
    'contactus': 'تماس با ما'
  };

  pathSegments.forEach((segment, index) => {
    currentPath += `/${segment}`;
    itemListElement.push({
      '@type': 'ListItem',
      'position': index + 2,
      'name': segmentNames[segment] || decodeURIComponent(segment),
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
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serviceSchema }}
      />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbSchema(pathname) }}
      />
      {pathname === '/qom' && (
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: `{
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "مشاور کنکور دکتر حسینی (قم)",
            "image": "https://moshaverhosseini.ir/img/profile.webp",
            "@id": "https://moshaverhosseini.ir/qom#localbusiness",
            "url": "https://moshaverhosseini.ir/qom",
            "telephone": "+989931434970",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "بلوار عراقی، شهر پزشکان",
              "addressLocality": "قم",
              "addressRegion": "Qom",
              "addressCountry": "IR"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 34.6178,
              "longitude": 50.8675
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Saturday",
                "Sunday",
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday"
              ],
              "opens": "08:00",
              "closes": "21:00"
            }
          }` }}
        />
      )}
      {/* Removed global FAQ schema as it's now handled by individual pages */}
    </>);
}
