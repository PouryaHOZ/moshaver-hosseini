

const externalHtmlString = `
            {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "مشاور کنکور دکتر حسینی", 
  "alternateName": "مشاور کنکور در قم",
  "image": "https://moshaverhosseini.ir/img/profile.jpg", 
  "description": "مشاوره کنکور تجربی و ریاضی در قم | مدرس فیزیک و شیمی | دبیر رسمی آموزش و پرورش | دانشجوی پزشکی قم",
  "url": "https://moshaverhosseini.ir",
  "telephone": "+989931434970",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "قم",
    "addressRegion": "Qom",
    "addressCountry": "IR"
  },
  "geo": {
  "@type": "GeoCoordinates",
  "latitude": 34.6401,
  "longitude": 50.8764
    },
  "sameAs": [
    "https://web.eitaa.com/#@rah_sefid"
  ]
}
        `
export default function YektanetScript(){
    return(<script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: externalHtmlString }}
      />)
}