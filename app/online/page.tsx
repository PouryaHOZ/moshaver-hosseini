import CTA from '../ui/page-sections/cta';
import WhatDoWeDo from '../ui/page-sections/what-do-we-do';
import Introduction from '../ui/page-sections/introduction';
import Tops from '@/app/ui/page-sections/tops';
import PageSectionsNav from '../ui/page-sections/page-sections-nav';
import OnlineBlogsSection from '../ui/online/online-blogs-section';
import FAQ from '../ui/page-sections/faq';

export const metadata = {
  title: 'بهترین مشاور کنکور آنلاین در سراسر کشور',
  description: 'بهترین خدمات مشاوره کنکور تجربی و ریاضی در سراسر کشور. برنامه‌ریزی شخصی، مشاوره تلفنی و آنلاین توسط دکتر محمدمهدی حسینی. بدون محدودیت مکان، تضمینی بهترین رتبه را کسب کنید.',
  alternates: {
    canonical: 'https://moshaverhosseini.ir/online',
  },
};

export default function Main() {
    return (<>
        <PageSectionsNav mode="online"/>
        <Introduction mode="online"/>
        <WhatDoWeDo mode="online"/>
        <Tops mode='online'/>
        {/*<WhyUs/>*/}
        <CTA mode="online"/>
        <OnlineBlogsSection id="blog-posts"/>
        <FAQ mode="online"/>
        </>);
}
