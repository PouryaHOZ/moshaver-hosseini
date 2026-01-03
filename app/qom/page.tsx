import CTA from '../ui/national/cta';
import WhatDoWeDo from '../ui/qom/what-do-we-do';
import Introduction from '../ui/qom/introduction';
import Tops from '../ui/qom/tops';
import PageSectionsNav from '../ui/qom/page-sections-nav';
import QomBlogsSection from '../ui/qom/qom-blogs-section';
import QomFAQ from '../ui/qom/faq';
import { BlogCardSkeleton } from '../ui/skeletons';
import { Suspense } from 'react';

export const metadata = {
  title: 'مشاور کنکور دکتر حسینی | بهترین مشاور کنکور تجربی و ریاضی در قم',
  description: 'بهترین مشاور کنکور تجربی و ریاضی در قم. مشاوره تحصیلی و برنامه ریزی کنکور در قم. ارائه مشاوره تحصیلی، برنامه ریزی دقیق کنکور, و مشاوره خصوصی کنکور در قم برای قبولی تضمینی. رزرو جلسه رایگان.',

  alternates: {
    canonical: 'https://moshaverhosseini.ir/qom',
  },
};

export default function Main() {
  return (<>
    <PageSectionsNav />
    <Introduction id="introduction" />
    <WhatDoWeDo id="services" />
    <Tops id="success-stories" />
    {/*<WhyUs/>*/}
    <CTA id="contact-cta" />
    <Suspense fallback={
      <div className="flex flex-wrap gap-6 md:gap-8 items-center justify-center max-w-6xl mx-auto px-4">
        {[...Array(3)].map((_, index) => (
          <BlogCardSkeleton key={index} />
        ))}
      </div>
    }><QomBlogsSection id="blog-posts" />
    </Suspense>
    <QomFAQ id="faq" />
  </>);
}
