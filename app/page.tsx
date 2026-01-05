import HomeBlogsSection from './ui/home/home-blogs-section'; // Direct import of Server Component
import HomeClientComponents from './ui/home/home-client-components';
import { Suspense } from 'react';
import { BlogCardSkeleton } from '@/app/ui/skeletons';
import { FadeIn } from '@/app/ui/scroll-effector';

export const metadata = {
  title: 'دکتر حسینی - مشاور کنکور و مدرس فیزیک و شیمی',
  description: 'وب‌سایت رسمی دکتر محمدمهدی حسینی؛ رتبه برتر پزشکی و مشاور تخصصی کنکور. ارائه خدمات برنامه‌ریزی شخصی و تدریس فیزیک و شیمی. برای مشاوره حضوری در قم یا مشاوره تلفنی و آنلاین سراسر کشور، مسیر خود را انتخاب کنید.',
};

export default function Main() {
    return (
        <HomeClientComponents
            introductionId="introduction"
            successStoriesId="success-stories"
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
