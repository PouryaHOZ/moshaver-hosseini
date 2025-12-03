import HomeBlogsSection from './ui/home/home-blogs-section'; // Direct import of Server Component
import HomeClientComponents from './ui/home/home-client-components';
import { Suspense } from 'react';
import { BlogCardSkeleton } from '@/app/ui/skeletons';
import { FadeIn } from '@/app/ui/scroll-effector';

export const metadata = {
  title: 'مشاور کنکور | بهترین مشاور کنکور تجربی و ریاضی | مشاوره تحصیلی و برنامه ریزی کنکور | مشاور خصوصی کنکور',
  description: 'بهترین مشاور کنکور تجربی و ریاضی. ارائه مشاوره تحصیلی، برنامه ریزی دقیق کنکور، و مشاوره خصوصی کنکور برای قبولی تضمینی. رزرو جلسه رایگان. خدمات حضوری در قم و تلفنی سراسر کشور.',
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
