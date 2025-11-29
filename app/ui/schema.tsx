
const externalHtmlStringA = `{
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": "https://moshaverhosseini.ir/#localbusiness",
  "name": "مشاور کنکور دکتر حسینی",
  "alternateName": "مشاور کنکور در قم",
  "image": "https://moshaverhosseini.ir/img/profile.jpg",
  "description": "مشاوره کنکور تجربی و ریاضی در قم | مدرس فیزیک و شیمی | دبیر رسمی آموزش و پرورش | دانشجوی پزشکی قم | بهترین مشاور کنکور در قم",
  "url": "https://moshaverhosseini.ir",
  "telephone": "+989931434970",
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
  }
}`;

const externalHtmlStringB = `{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://moshaverhosseini.ir/#drhosseini",
  "name": "دکتر محمدمهدی حسینی",
  "alternateName": "مشاور کنکور دکتر حسینی",
  "jobTitle": "مشاور کنکور و مدرس فیزیک و شیمی",
  "affiliation": {
    "@type": "EducationalOrganization",
    "name": "آموزش و پرورش قم"
  },
  "alumniOf": {
    "@type": "CollegeOrUniversity",
    "name": "دانشگاه علوم پزشکی قم"
  },
  "description": "مشاور کنکور تجربی و ریاضی در قم | دبیر رسمی آموزش و پرورش | مدرس فیزیک و شیمی تیزهوشان تهران و قم",
  "url": "https://moshaverhosseini.ir",
  "image": "https://moshaverhosseini.ir/img/profile.jpg",
  "worksFor": {
    "@type": "Organization",
    "name": "مرکز مشاوره کنکور دکتر حسینی",
    "url": "https://moshaverhosseini.ir"
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "قم",
    "addressRegion": "Qom",
    "addressCountry": "IR"
  },
  "sameAs": [
    "https://web.eitaa.com/#@rah_sefid"
  ]
}`;

const breadcrumbSchema = `{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "صفحه اصلی",
      "item": "https://moshaverhosseini.ir/"
    }
  ]
}`;

export default function YektanetScript() {
    return (<>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: externalHtmlStringA }}
      />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: externalHtmlStringB }}
      />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbSchema }}
      />
      {/* Removed global FAQ schema as it's now handled by individual pages */}
    </>);
}
