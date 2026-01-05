import CTA from '../ui/online/cta';
import WhatDoWeDo from '../ui/online/what-do-we-do';
import Introduction from '../ui/online/introduction';
import Tops from '../ui/online/tops';
import PageSectionsNav from '../ui/online/page-sections-nav';
import OnlineBlogsSection from '../ui/online/online-blogs-section';
import OnlineFAQ from '../ui/online/faq';

export const metadata = {
  title: 'بهترین مشاور کنکور آنلاین و تلفنی در سراسر کشور | دکتر حسینی',
  description: 'بهترین خدمات مشاوره کنکور تجربی و ریاضی در سراسر کشور. برنامه‌ریزی شخصی رتبه برتر، مشاوره تلفنی و آنلاین توسط دکتر محمدمهدی حسینی. بدون محدودیت مکان، بهترین رتبه را کسب کنید.',
  alternates: {
    canonical: 'https://moshaverhosseini.ir/online',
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
        <OnlineBlogsSection id="blog-posts"/>
        <OnlineFAQ id="faq"/>
        </>);
}
