// app/llms.txt/route.ts
// FIX: Re-created as a route handler (like robots.ts and sitemap.ts) because
// the static file in public/ was not being served on Chabokan's standalone
// deployment. Route handlers ARE served correctly on Chabokan (robots.txt
// and sitemap.xml work), so llms.txt should use the same approach.
//
// This route handler takes precedence over the static file in public/llms.txt.
// Both exist for maximum compatibility across different hosting providers.
//
// Spec: https://llmstxt.org
// Content-Type: text/plain; charset=utf-8
// Cache: 1 hour at edge, 24 hours at CDN.

export function GET() {
  const body = `# مشاور کنکور دکتر حسینی (moshaverhosseini.ir)

> Dr. MohammadMehdi Hosseini - Iran's top university-entrance-exam (Konkur) consultant for Experimental Sciences and Mathematics tracks. Based in Qom; offers nationwide online consultation. Medical student at Qom University of Medical Sciences; official Physics and Chemistry teacher in Iran's Ministry of Education; 6+ years experience; taught at Tizhooshan schools in Tehran and Qom.

## Services

- In-person Konkur consultation in Qom (Zanbilabad / Iraq Blvd, Shahr-e Pezeshkan)
- Nationwide phone/online consultation (Eitaa + Telegram)
- Private Physics tutoring for Konkur (conceptual + multiple-choice)
- Private Chemistry tutoring for Konkur (grades 10-12)
- Personalized weekly study planning
- Major selection (entekhab reshte) guidance
- Free initial consultation session

## Pages

- [Home](https://moshaverhosseini.ir/): Dr. Hosseini's homepage
- [Entekhab Reshte](https://moshaverhosseini.ir/entekhab-reshte): University major selection consultation — in-person in Qom, online nationwide
- [Online consultation](https://moshaverhosseini.ir/online): Nationwide phone/online Konkur consultation
- [Qom consultation](https://moshaverhosseini.ir/qom): In-person Konkur consultation in Qom
- [Qom teaching](https://moshaverhosseini.ir/qom/teaching): Physics and Chemistry tutoring in Qom
- [Contact](https://moshaverhosseini.ir/contactus): Phone, Eitaa, Divar - 09931434970

## About Dr. Hosseini

Dr. MohammadMehdi Hosseini is a Konkur consultant, official Ministry of Education teacher, and medical student at Qom University of Medical Sciences. He has taught at Tizhooshan (gifted) schools in Tehran and Qom and at the Imam Sadeq Mandegar school. His students have placed in top medical and engineering programs.

## Contact

- Phone (Iran): 09931434970
- Eitaa channel: https://eitaa.com/rah_sefid
- Divar listing: https://divar.ir/v/AayFbVEb
- Address: Qom, Zanbilabad, Iraq Blvd, Shahr-e Pezeshkan, 3rd floor, Dr. Sedighe Hosseini clinic
- Geo: 34.6178, 50.8675

## Consultation process

1. Book a free initial session by phone (09931434970) or Eitaa message
2. Level assessment and goal-setting session
3. Personalized weekly study plan with daily report-card review
4. Subject-specific tutoring (Physics / Chemistry) where needed
5. Weekly motivation and progress review
6. Major selection guidance closer to Konkur

## Languages

All content in Persian (fa-IR). Site is RTL.
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
