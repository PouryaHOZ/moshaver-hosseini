import CTA from '../ui/national/cta';
import WhatDoWeDo from '../ui/qom/what-do-we-do';
import Introduction from '../ui/qom/introduction';
import Tops from '../ui/qom/tops';
import PageSectionsNav from '../ui/qom/page-sections-nav';
import QomBlogsSection from '../ui/qom/qom-blogs-section';
import QomFAQ from '../ui/qom/faq';

export const metadata = {
  title: 'بهترین مشاور کنکور در قم | دکتر حسینی | تدریس فیزیک و شیمی در قم',
  description: 'بهترین مشاور کنکور تجربی و ریاضی در قم، با برنامه‌ریزی شخصی، مشاوره حضوری و انتخاب رشته، تدریس خصوصی فیزیک و شیمی در قم. رزرو جلسه رایگان.',

  alternates: {
    canonical: 'https://moshaverhosseini.ir/qom',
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
        <QomBlogsSection id="blog-posts"/>
        <QomFAQ id="faq"/>
       </>);
}
