import CTA from '../ui/national/cta';
import WhatDoWeDo from '../ui/qom/what-do-we-do';
import Introduction from '../ui/qom/introduction';
import Tops from '../ui/qom/tops';
import FAQ from '../ui/qom/faq';
import PageSectionsNav from '../ui/qom/page-sections-nav';
import QomBlogsSection from '../ui/qom/qom-blogs-section';

export const metadata = {
  title: 'مشاور کنکور دکتر حسینی | بهترین مشاور کنکور تجربی و ریاضی در سراسر کشور',
  description: 'مشاور کنکور تجربی و ریاضی، مشاوره تحصیلی و انتخاب رشته با بهترین برنامه‌ریزی شخصی برای قبولی در کنکور سراسری. رزرو جلسه رایگان.',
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
        <FAQ id="faq"/>
        </>);
}
