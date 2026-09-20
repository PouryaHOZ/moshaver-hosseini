// import BlogsSection from './ui/page-sections/blogs-section';
import PageSectionsNav from './ui/page-sections/page-sections-nav';
import Introduction from './ui/page-sections/introduction';
import DecisionSection from './ui/home/decision-section';
import Tops from './ui/page-sections/tops';
import CTA from './ui/page-sections/cta';
import FAQ from './ui/page-sections/faq';
import ReviewsSection from './ui/page-sections/reviews/review-section';
import { Suspense } from 'react';
import { JsonLd } from './ui/json-ld';
import { webPageSchema, homepageServiceSchema, reviewsGraph } from './lib/schema-data';

// G-01: homepage targets both Qom (local) + Iran (nationwide).
export default function Main() {
  return (
    <>
      {/* WebPage schema (N-01): broad areaServed for homepage */}
      <JsonLd data={webPageSchema({
        path: '/',
        name: 'بهترین مشاور کنکور تجربی و ریاضی | دکتر حسینی',
        description: 'دکتر محمدمهدی حسینی، مشاور برتر کنکور و مدرس تخصصی فیزیک و شیمی. مشاوره حضوری در قم و آنلاین در سراسر کشور.',
        areaServed: [{ '@type': 'City', name: 'Qom' }, { '@type': 'Country', name: 'Iran' }],
        about: { '@id': 'https://moshaverhosseini.ir/#organization' },
      })} />
      {/* G-01: homepage Service with broad areaServed (Qom + Iran) */}
      <JsonLd data={homepageServiceSchema()} />
      {/* V-15: server-side AggregateRating + Reviews */}
      {(() => {
        const rg = reviewsGraph();
        return rg ? <JsonLd data={rg} /> : null;
      })()}
      <PageSectionsNav mode="home"/>
      <Introduction mode="home"/>
      <DecisionSection />
      <Suspense><ReviewsSection /></Suspense>
      <Tops mode='home'/>
      <CTA mode="home"/>
      {/* <BlogsSection mode='home'/> */}
      <FAQ mode='home'/>
    </>
  );
}
