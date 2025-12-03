import CTA from '../ui/national/cta';
import WhatDoWeDo from '../ui/national/what-do-we-do';
import Introduction from '../ui/national/introduction';
import Tops from '../ui/national/tops';
import PageSectionsNav from '../ui/national/page-sections-nav';
import NationalBlogsSection from '../ui/national/national-blogs-section';
import NationalFAQ from '../ui/national/faq';

export const metadata = {
  title: 'مشاور کنکور | بهترین مشاور کنکور تجربی و ریاضی | مشاوره تحصیلی و برنامه ریزی کنکور | سراسر کشور',
  description: 'بهترین مشاور کنکور تجربی و ریاضی در سراسر کشور. ارائه مشاوره تحصیلی، برنامه ریزی دقیق کنکور، و مشاوره خصوصی کنکور برای قبولی تضمینی. رزرو جلسه رایگان.',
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
