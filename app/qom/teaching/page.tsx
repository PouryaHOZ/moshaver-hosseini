// Teaching Physics & Chemistry Page for Qom - Dr. Hosseini

import PageSectionsNav from '@/app/ui/page-sections/page-sections-nav';
import Introduction from '@/app/ui/page-sections/introduction';
import WhatDoWeDo from '@/app/ui/page-sections/what-do-we-do';
import Tops from '@/app/ui/page-sections/tops';
import FAQ from '@/app/ui/page-sections/faq';
import CTA from '@/app/ui/page-sections/cta';
import ReviewsSection from '@/app/ui/page-sections/reviews/review-section';
import QomSchema from '@/app/ui/qom-schema';
import { JsonLd } from '@/app/ui/json-ld';
import { webPageSchema, qomTeachingServiceSchema, courseSchema, reviewsGraph } from '@/app/lib/schema-data';

export const metadata = {
    title: 'تدریس فیزیک و شیمی نهایی و کنکور در قم | دکتر حسینی',
    description:
        'تدریس تخصصی و مفهومی فیزیک و شیمی در قم توسط دکتر محمدمهدی حسینی (مدرس رسمی آموزش و پرورش). آمادگی برای کنکور و امتحانات نهایی با سابقه تدریس در مدارس تیزهوشان قم و تهران و مدرسه ماندگار امام صادق.',
    alternates: { canonical: '/qom/teaching' },
};

export default function TeachingPage() {
    return (
    <>
      {/* G-01: /qom/teaching targets local SEO in Qom */}
      <JsonLd data={webPageSchema({
        path: '/qom/teaching',
        name: 'تدریس فیزیک و شیمی کنکور در قم | دکتر حسینی',
        description: 'تدریس خصوصی فیزیک و شیمی برای کنکور در قم. متد مفهومی-تستی توسط دکتر حسینی.',
        areaServed: { '@type': 'City', name: 'Qom' },
        about: { '@id': 'https://moshaverhosseini.ir/#organization' },
      })} />
      <JsonLd data={qomTeachingServiceSchema()} />
      {/* N-03 (P2): Course schema for /qom/teaching */}
      <JsonLd data={courseSchema()} />
      {/* V-15: server-side reviews */}
      {(() => {
        const rg = reviewsGraph();
        return rg ? <JsonLd data={rg} /> : null;
      })()}
      <QomSchema />
      <PageSectionsNav mode="qomTeaching" />
      <Introduction mode="qomTeaching" breadcrumbsItems={[{ label: 'خانه', href: '/' }, { label: 'قم', href: '/qom' }, { label: 'تدریس فیزیک و شیمی' }]} />
      <WhatDoWeDo mode='qomTeaching' />
      <ReviewsSection />
      <Tops mode='qomTeaching' />
      <CTA mode="qomTeaching" />
      <FAQ mode='qomTeaching' />
    </>
    );
}
