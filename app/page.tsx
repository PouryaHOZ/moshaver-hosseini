import Introduction from './ui/home/introduction';
import PageSectionsNav from './ui/page-sections-nav';
import HomeBlogsSection from './ui/home/home-blogs-section'; // Direct import of Server Component
import HomeClientComponents from './ui/home/home-client-components';

export const metadata = {
  title: 'مشاور کنکور دکتر حسینی | مشاوره حضوری در قم و تلفنی سراسر کشور',
  description: 'دکتر حسینی - بهترین مشاور کنکور تجربی و ریاضی، ارائه دهنده مشاوره حضوری در قم و مشاوره تلفنی در سراسر کشور. با برنامه‌ریزی شخصی و تدریس خصوصی فیزیک و شیمی. همین حالا رزرو کنید!',
};

export default function Main() {
    return (
        <HomeClientComponents
            introductionId="introduction"
            successStoriesId="success-stories"
            faqId="faq"
            blogPosts={<HomeBlogsSection id="blog-posts"/>}
        />
    );
}
