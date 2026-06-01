export default function QomSchema() {
    return(<script type="application/ld+json"
        dangerouslySetInnerHTML={{
            __html: `{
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
    />);
}