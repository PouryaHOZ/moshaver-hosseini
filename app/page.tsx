import HomeBlogsSection from './ui/home/home-blogs-section'; // Direct import of Server Component
import HomeClientComponents from './ui/home/home-client-components';
import { Suspense } from 'react';
import { BlogCardSkeleton } from '@/app/ui/skeletons';
import { FadeIn } from '@/app/ui/scroll-effector';

export const metadata = {
  title: 'مشاور کنکور - دکتر حسینی | بهترین مشاور کنکور سراسر کشور',
  description: 'دکتر حسینی - بهترین مشاور کنکور تجربی و ریاضی، ارائه دهنده مشاوره حضوری در قم و مشاوره تلفنی در سراسر کشور. با برنامه‌ریزی شخصی و تدریس خصوصی فیزیک و شیمی. همین حالا رزرو کنید!',
};

export default function Main() {
    return (
        <HomeClientComponents
            introductionId="introduction"
            successStoriesId="success-stories"
            faqId="faq"
            blogPosts={
              <Suspense fallback={
                <div className="flex flex-wrap gap-6 md:gap-8 items-center justify-center max-w-6xl mx-auto px-4">
                  {[...Array(3)].map((_, index) => (
                    <BlogCardSkeleton key={index} />
                  ))}
                </div>
              }>
                <FadeIn><HomeBlogsSection id="blog-posts"/></FadeIn>
              </Suspense>
            }
        />
    );
}
