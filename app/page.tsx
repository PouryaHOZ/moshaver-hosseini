import Introduction from './ui/home/introduction';
import PageSectionsNav from './ui/page-sections-nav';
import DecisionSection from './ui/home/decision-section';
import Tops from './ui/home/tops';
import Blogs from './ui/home/blogs';
import FAQ from './ui/home/faq';

export const metadata = {
  title: 'مشاور کنکور دکتر حسینی | مشاوره حضوری در قم و تلفنی سراسر کشور',
  description: 'دکتر حسینی - بهترین مشاور کنکور تجربی و ریاضی، ارائه دهنده مشاوره حضوری در قم و مشاوره تلفنی در سراسر کشور. با برنامه‌ریزی شخصی و تدریس خصوصی فیزیک و شیمی. همین حالا رزرو کنید!',
};

export default function Main() {
    return (<>
        <PageSectionsNav/>
        <Introduction id="introduction"/>
        <DecisionSection />
        <Tops id="success-stories"/>
        <Blogs id="blog-posts"/>
        <FAQ id="faq"/>
    </>);
}
