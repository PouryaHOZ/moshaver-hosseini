import dynamic from 'next/dynamic';

import Introduction from './ui/home/introduction';
import PageSectionsNav from './ui/page-sections-nav';

const DecisionSection = dynamic(() => import('./ui/home/decision-section'), { ssr: false });
const Tops = dynamic(() => import('./ui/home/tops'), { ssr: false });
const Blogs = dynamic(() => import('./ui/home/blogs'), { ssr: false });
const FAQ = dynamic(() => import('./ui/home/faq'), { ssr: false });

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
