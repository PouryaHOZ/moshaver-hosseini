import HomeClientComponents from './ui/home/home-client-components';
import { Suspense } from 'react';
import { BlogCardSkeleton } from '@/app/ui/skeletons';
import { FadeIn } from '@/app/ui/scroll-effector';
import BlogsSection from './ui/page-sections/blogs-section';

export const metadata = {
  title: 'بهترین مشاور کنکور در قم و سراسر کشور | مشاور دکتر حسینی',
  description: 'وب‌سایت رسمی دکتر محمدمهدی حسینی؛ رتبه برتر پزشکی و مشاور تخصصی کنکور. ارائه خدمات برنامه‌ریزی شخصی و تدریس فیزیک و شیمی. برای مشاوره حضوری در قم یا مشاوره تلفنی و آنلاین سراسر کشور، مسیر خود را انتخاب کنید.',
};

export default function Main() {
    return (
        <HomeClientComponents
            introductionId="introduction"
            blogPosts={<BlogsSection mode="home"/>}
        />
    );
}
