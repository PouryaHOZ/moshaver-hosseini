import CTA from '../ui/page-sections/cta';
import WhatDoWeDo from '../ui/page-sections/what-do-we-do';
import Introduction from '../ui/page-sections/introduction';
import Tops from '../ui/page-sections/tops';
import PageSectionsNav from '../ui/page-sections/page-sections-nav';
import QomBlogsSection from '../ui/qom/qom-blogs-section';
import { BlogCardSkeleton } from '../ui/skeletons';
import { Suspense } from 'react';
import FAQ from '../ui/page-sections/faq';

export const metadata = {
  title: 'بهترین مشاور کنکور تجربی و ریاضی در قم | دکتر حسینی',
  description: 'ارائه حرفه‌ای‌ترین خدمات مشاوره کنکور تجربی و ریاضی در قم توسط دکتر محمدمهدی حسینی. برنامه‌ریزی شخصی، جلسات حضوری در قم و تدریس فیزیک و شیمی. رزرو جلسه رایگان.',

  alternates: {
    canonical: 'https://moshaverhosseini.ir/qom',
  },
};

export default function Main() {
  return (<>
    <PageSectionsNav mode="qom"/>
    <Introduction mode="qom" />
    <WhatDoWeDo mode='qom' />
    <Tops mode='qom' />
    {/*<WhyUs/>*/}
    <CTA mode="qom" />
    <Suspense fallback={
      <div className="flex flex-wrap gap-6 md:gap-8 items-center justify-center max-w-6xl mx-auto px-4">
        {[...Array(3)].map((_, index) => (
          <BlogCardSkeleton key={index} />
        ))}
      </div>
    }><QomBlogsSection id="blog-posts" />
    </Suspense>
    <FAQ mode='qom' />
  </>);
}
