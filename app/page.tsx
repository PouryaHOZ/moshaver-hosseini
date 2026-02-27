import BlogsSection from './ui/page-sections/blogs-section';
import PageSectionsNav from './ui/page-sections/page-sections-nav';
import Introduction from './ui/page-sections/introduction';
import DecisionSection from './ui/home/decision-section';
import Tops from './ui/page-sections/tops';
import CTA from './ui/page-sections/cta';
import FAQ from './ui/page-sections/faq';

export const metadata = {
  title: 'بهترین مشاور کنکور در قم و سراسر کشور | مشاور دکتر حسینی',
  description: 'وب‌سایت رسمی دکتر محمدمهدی حسینی؛ رتبه برتر پزشکی و مشاور تخصصی کنکور. ارائه خدمات برنامه‌ریزی شخصی و تدریس فیزیک و شیمی. برای مشاوره حضوری در قم یا مشاوره تلفنی و آنلاین سراسر کشور، مسیر خود را انتخاب کنید.',
};

export default function Main() {
    return (<>
      <PageSectionsNav mode="home"/>
      <Introduction mode="home"/>
      <DecisionSection />
      <Tops mode='home'/>
      <CTA mode="home"/>
      <BlogsSection mode='home'/>
      <FAQ mode='home'/>
      </>);
}
