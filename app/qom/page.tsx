import CTA from '../ui/page-sections/cta';
import WhatDoWeDo from '../ui/page-sections/what-do-we-do';
import Introduction from '../ui/page-sections/introduction';
import Tops from '../ui/page-sections/tops';
import PageSectionsNav from '../ui/page-sections/page-sections-nav';
import FAQ from '../ui/page-sections/faq';
import ReviewsSection from '../ui/page-sections/reviews/review-section';
import QomSchema from '../ui/qom-schema';
//import BlogsSection from '../ui/page-sections/blogs-section';

export const metadata = {
  title: 'بهترین مشاور کنکور تجربی و ریاضی در قم',
  description: 'ارائه حرفه‌ای‌ترین مشاوره کنکور تجربی و ریاضی در قم توسط دکتر حسینی. برنامه‌ریزی شخصی، جلسات مشاوره حضوری در قم و تدریس فیزیک و شیمی. رزرو جلسه رایگان.',
};

export default function Main() {
  return (<>
    <QomSchema />
    <PageSectionsNav mode="qom" />
    <Introduction mode="qom" />
    <WhatDoWeDo mode='qom' />
    <ReviewsSection />
    <Tops mode='qom' />
    <CTA mode="qom" />
    {/* <BlogsSection mode="online"/> */}
    <FAQ mode='qom' />
  </>);
}
