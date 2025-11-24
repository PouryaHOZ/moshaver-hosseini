import CTA from '../ui/qom/cta';
import WhatDoWeDo from '../ui/qom/what-do-we-do';
import Introduction from '../ui/qom/introduction';
import Tops from '../ui/qom/tops';
import Blogs from '../ui/home/blogs';
import FAQ from '../ui/qom/faq';
import PageSectionsNav from '../ui/qom/page-sections-nav';

export const metadata = {
  title: 'مشاور کنکور در قم | دکتر حسینی | تدریس گروهی خصوصی فیزیک و شیمی در قم',
  description: 'بهترین مشاور کنکور تجربی و ریاضی در قم، با برنامه‌ریزی شخصی، مشاوره حضوری و انتخاب رشته، تدریس خصوصی فیزیک و شیمی در قم. رزرو جلسه رایگان.',
};

export default function Main() {
    return (<>
        <PageSectionsNav/>
        <Introduction id="introduction"/>
        <WhatDoWeDo id="services"/>
        <Tops id="success-stories"/>
        {/*<WhyUs/>*/}
        <CTA id="contact-cta"/>
        <Blogs id="blog-posts"/>
        <FAQ id="faq"/>
        </>);
}
