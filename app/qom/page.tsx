import CTA from '../ui/page-sections/cta';
import WhatDoWeDo from '../ui/page-sections/what-do-we-do';
import Introduction from '../ui/page-sections/introduction';
import Tops from '@/app/ui/page-sections/tops';
import PageSectionsNav from '../ui/page-sections/page-sections-nav';
import FAQ from '../ui/page-sections/faq';
import ReviewsSection from '../ui/page-sections/reviews/review-section';
import QomSchema from '../ui/qom-schema';
import { JsonLd } from '../ui/json-ld';
import { webPageSchema, qomServiceSchema, reviewsGraph } from '../lib/schema-data';

export const metadata = {
  title: 'بهترین مشاور کنکور تجربی و ریاضی در قم',
  description: 'ارائه حرفه‌ای‌ترین مشاوره کنکور تجربی و ریاضی در قم توسط دکتر حسینی. برنامه‌ریزی شخصی، جلسات مشاوره حضوری در قم و تدریس فیزیک و شیمی. رزرو جلسه تخصصی.',
  alternates: { canonical: '/qom' },
};

export default function Main() {
  return (
    <>
      {/* G-01: /qom targets local SEO in Qom only */}
      <JsonLd data={webPageSchema({
        path: '/qom',
        name: 'بهترین مشاور کنکور در قم | دکتر حسینی',
        description: 'مشاوره حضوری کنکور تجربی و ریاضی در قم. دفتر در زنبیل‌آباد، بلوار عراقی.',
        areaServed: { '@type': 'City', name: 'Qom' },
        about: { '@id': 'https://moshaverhosseini.ir/#organization' },
      })} />
      <JsonLd data={qomServiceSchema()} />
      {/* V-15: server-side reviews */}
      {(() => {
        const rg = reviewsGraph();
        return rg ? <JsonLd data={rg} /> : null;
      })()}
      <QomSchema />
      <PageSectionsNav mode="qom" />
      <Introduction mode="qom" breadcrumbsItems={[{ label: 'خانه', href: '/' }, { label: 'مشاوره در قم' }]} />
      <WhatDoWeDo mode='qom' />
      <ReviewsSection />
      <Tops mode='qom' />
      <CTA mode="qom" />
      <FAQ mode='qom' />
    </>
  );
}
