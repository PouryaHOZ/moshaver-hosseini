import BreadcrumbSchema from "./breadcrumb-schema";

// ============================================================================
// FIX V-19 (P1): Consolidated @graph schema.
// Organization + WebSite + Person + VideoObject + speakable in one script.
// Service schema is removed from here — it's now per-page (V-01/G-01).
// Reviews/AggregateRating are added server-side when static-reviews is available.
// ============================================================================

const BASE_URL = 'https://moshaverhosseini.ir';

const rootGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    // ─── Organization (V-01: logo as ImageObject; V-02: sameAs + LinkedIn) ───
    {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#organization`,
      name: 'مشاور حسینی',
      alternateName: ['مشاور کنکور دکتر حسینی', 'راه سفید'],
      slogan: 'راه روشن آینده تو، مشاوره و برنامه ریزی با دکتر حسینی',
      foundingDate: '2018',
      url: BASE_URL,
      telephone: '+989931434970',
      // FIX V-01 (P1): logo as ImageObject with url, width, height.
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/icon.png`,
        width: 512,
        height: 512,
      },
      image: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/img/profile.webp`,
        width: 1200,
        height: 630,
      },
      description: 'ارائه تخصصی‌ترین خدمات مشاوره کنکور تجربی و ریاضی در قم و سراسر کشور. تدریس خصوصی فیزیک و شیمی توسط دبیر رسمی آموزش و پرورش و دانشجوی پزشکی قم.',
      // FIX V-02 (P2): added LinkedIn alongside eitaa + divar.
      sameAs: [
        'https://eitaa.com/rah_sefid',
        'https://divar.ir/v/AayFbVEb',
        'https://www.linkedin.com/in/pourya-hoz/',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+989931434970',
        contactType: 'customer service',
        areaServed: 'IR',
        availableLanguage: ['Persian'],
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Qom',
        addressRegion: 'Qom',
        streetAddress: 'قم، زنبیل آباد، بلوار عراقی، شهر پزشکان، طبقه 3، مطب دکتر صدیقه حسینی',
        addressCountry: 'IR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 34.6178,
        longitude: 50.8675,
      },
      founder: { '@id': `${BASE_URL}/#person` },
    },

    // ─── WebSite (V-04: publisher ref; V-05: inLanguage) ───
    {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      name: 'مشاور حسینی',
      alternateName: ['دکتر حسینی', 'مشاور کنکور دکتر حسینی'],
      url: `${BASE_URL}/`,
      inLanguage: 'fa-IR',
      // FIX V-04 (P1): publisher ref to Organization.
      publisher: { '@id': `${BASE_URL}/#organization` },
      // FIX V-03/N-06 (P3 BLOCKED): SearchAction would go here when /search exists.
    },

    // ─── Person (V-17: add url; G-05: English alternateName) ───
    {
      '@type': 'Person',
      '@id': `${BASE_URL}/#person`,
      name: 'دکتر محمدمهدی حسینی',
      alternateName: 'Dr. MohammadMehdi Hosseini',
      jobTitle: ['مشاور کنکور', 'دبیر رسمی آموزش و پرورش', 'مدرس فیزیک و شیمی'],
      description: 'دانشجوی پزشکی دانشگاه علوم پزشکی قم و مشاور برتر کنکور با سابقه درخشان در تربیت رتبه‌های برتر.',
      image: `${BASE_URL}/img/profile.webp`,
      // FIX V-17 (P3): added url to founder Person.
      url: `${BASE_URL}/about`,
      sameAs: [
        'https://www.linkedin.com/in/pourya-hoz/',
        'https://eitaa.com/rah_sefid',
      ],
      affiliation: [
        {
          '@type': 'EducationalOrganization',
          name: 'دانشگاه علوم پزشکی قم',
        },
        {
          '@type': 'Organization',
          name: 'وزارت آموزش و پرورش ایران',
        },
      ],
      knowsAbout: [
        'مشاوره کنکور',
        'برنامه ریزی درسی',
        'تدریس فیزیک',
        'تدریس شیمی',
      ],
    },

    // ─── VideoObject (N-02: introduction video schema) ───
    {
      '@type': 'VideoObject',
      name: 'معرفی دکتر حسینی - مشاور کنکور',
      description: 'ویدیو معرفی دکتر محمدمهدی حسینی، مشاور برتر کنکور تجربی و ریاضی و مدرس فیزیک و شیمی در قم.',
      thumbnailUrl: `${BASE_URL}/img/introduction-image.webp`,
      uploadDate: '2024-09-01',
      contentUrl: `${BASE_URL}/videos/introduction-video-480.mp4`,
      embedUrl: `${BASE_URL}/`,
      // Duration unknown — would need ffprobe to measure. Omitting rather than guessing.
      inLanguage: 'fa-IR',
      publisher: { '@id': `${BASE_URL}/#organization` },
    },

    // ─── speakable (N-05: voice search / AEO signal) ───
    {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/#webpage-root`,
      isPartOf: { '@id': `${BASE_URL}/#website` },
      about: { '@id': `${BASE_URL}/#organization` },
      inLanguage: 'fa-IR',
      // N-05: speakable — marks sections suitable for text-to-speech.
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.speakable-summary'],
      },
    },
  ],
};

export default function Schema() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(rootGraph) }}
      />
      <BreadcrumbSchema />
    </>
  );
}
