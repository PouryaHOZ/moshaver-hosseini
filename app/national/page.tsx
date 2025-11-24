import CTA from '../ui/national/cta';
import WhatDoWeDo from '../ui/national/what-do-we-do';
import Introduction from '../ui/national/introduction';
import Tops from '../ui/national/tops';
import Blogs from '../ui/home/blogs';
import FAQ from '../ui/national/faq';
import PageSectionsNav from '../ui/national/page-sections-nav';

export const metadata = {
  title: 'مشاور کنکور دکتر حسینی | بهترین مشاور کنکور تجربی و ریاضی در سراسر کشور',
  description: 'مشاور کنکور تجربی و ریاضی، مشاوره تحصیلی و انتخاب رشته با بهترین برنامه‌ریزی شخصی برای قبولی در کنکور سراسری. رزرو جلسه رایگان.',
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
        <Blogs id="blog-posts"/>
        <FAQ id="faq"/>
        </>);
}
