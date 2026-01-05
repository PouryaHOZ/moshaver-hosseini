import CTA from '../ui/national/cta';
import WhatDoWeDo from '../ui/national/what-do-we-do';
import Introduction from '../ui/national/introduction';
import Tops from '../ui/national/tops';
import PageSectionsNav from '../ui/national/page-sections-nav';
import NationalBlogsSection from '../ui/national/national-blogs-section';
import NationalFAQ from '../ui/national/faq';

export const metadata = {
  title: 'بهترین مشاور کنکور آنلاین و تلفنی در سراسر کشور | دکتر حسینی',
  description: 'بهترین خدمات مشاوره کنکور تجربی و ریاضی در سراسر کشور. برنامه‌ریزی شخصی رتبه برتر، مشاوره تلفنی و آنلاین توسط دکتر محمدمهدی حسینی. بدون محدودیت مکان، بهترین رتبه را کسب کنید.',
  alternates: {
    canonical: 'https://moshaverhosseini.ir/national',
  },
};

export default function Main() {
    return (<>
        <PageSectionsNav/>
        <Introduction id="introduction"/>
        <WhatDoWeDo id="services"/>
        <Tops id="success-stories"/>
        {/*<WhyUs/>*/}
        <CTA id="contact-cta"/>
        <NationalBlogsSection id="blog-posts"/>
        <NationalFAQ id="faq"/>
        </>);
}
