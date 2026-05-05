import CTA from '../ui/page-sections/cta';
import WhatDoWeDo from '../ui/page-sections/what-do-we-do';
import Introduction from '../ui/page-sections/introduction';
import Tops from '@/app/ui/page-sections/tops';
import PageSectionsNav from '../ui/page-sections/page-sections-nav';
import FAQ from '../ui/page-sections/faq';
import ReviewsSection from '../ui/review-section';
// import BlogsSection from '../ui/page-sections/blogs-section';

export const metadata = {
  title: 'بهترین مشاور کنکور آنلاین در سراسر کشور | مشاوره تلفنی',
  description: 'بهترین مشاور کنکور تجربی و ریاضی در سراسر کشور. برنامه‌ریزی شخصی، مشاوره آنلاین و تلفنی توسط دکتر حسینی. بدون محدودیت مکان، تضمینی بهترین رتبه را کسب کنید.',
  alternates: {
    canonical: 'https://moshaverhosseini.ir/online',
  },
};

export default function Main() {
    return (<>
        <PageSectionsNav mode="online"/>
        <Introduction mode="online"/>
        <WhatDoWeDo mode="online"/>
              <ReviewsSection />
        <Tops mode='online'/>
        <CTA mode="online"/>
        {/* <BlogsSection mode="online"/> */}
        <FAQ mode="online"/>
        </>);
}
