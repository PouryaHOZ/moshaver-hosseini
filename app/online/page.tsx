import CTA from '../ui/page-sections/cta';
import WhatDoWeDo from '../ui/page-sections/what-do-we-do';
import Introduction from '../ui/page-sections/introduction';
import Tops from '@/app/ui/page-sections/tops';
import PageSectionsNav from '../ui/page-sections/page-sections-nav';
import FAQ from '../ui/page-sections/faq';
import ReviewsSection from '../ui/page-sections/reviews/review-section';
import { JsonLd } from '../ui/json-ld';
import { webPageSchema, onlineServiceSchema, reviewsGraph } from '../lib/schema-data';

export const metadata = {
  title: 'بهترین مشاور کنکور آنلاین در سراسر کشور | مشاوره تلفنی',
  description: 'بهترین مشاور کنکور تجربی و ریاضی در سراسر کشور. برنامه‌ریزی شخصی، مشاوره آنلاین و تلفنی توسط دکتر حسینی. بدون محدودیت مکان، تضمینی بهترین رتبه را کسب کنید.',
  alternates: { canonical: '/online' },
};

export default function Main() {
    return (
    <>
      {/* G-02: /online targets nationwide — 7 major cities + Iran.
           No LocalBusiness (not a physical storefront). */}
      <JsonLd data={webPageSchema({
        path: '/online',
        name: 'مشاوره آنلاین کنکور در سراسر کشور | دکتر حسینی',
        description: 'مشاوره تلفنی و آنلاین کنکور تجربی و ریاضی برای تهران، اصفهان، شیراز، تبریز، مشهد، ساری، رشت و سراسر کشور.',
        areaServed: [
          { '@type': 'City', name: 'Tehran' },
          { '@type': 'City', name: 'Isfahan' },
          { '@type': 'City', name: 'Shiraz' },
          { '@type': 'City', name: 'Tabriz' },
          { '@type': 'City', name: 'Mashhad' },
          { '@type': 'City', name: 'Sari' },
          { '@type': 'City', name: 'Rasht' },
          { '@type': 'Country', name: 'Iran' },
        ],
        about: { '@id': 'https://moshaverhosseini.ir/#organization' },
      })} />
      <JsonLd data={onlineServiceSchema()} />
      {/* V-15: server-side reviews */}
      {(() => {
        const rg = reviewsGraph();
        return rg ? <JsonLd data={rg} /> : null;
      })()}
      <PageSectionsNav mode="online"/>
      <Introduction mode="online" breadcrumbsItems={[{ label: 'خانه', href: '/' }, { label: 'مشاوره آنلاین' }]} />
      <WhatDoWeDo mode="online"/>
      <ReviewsSection />
      <Tops mode='online'/>
      <CTA mode="online"/>
      <FAQ mode="online"/>
    </>
    );
}
