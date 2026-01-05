// Teaching Physics & Chemistry Page for Qom - Dr. Hosseini

import PageSectionsNav from '@/app/ui/qom/teaching/page-sections-nav';
import Introduction from '@/app/ui/qom/teaching/introduction';
import WhatDoWeDo from '@/app/ui/qom/teaching/what-do-we-do';
import Tops from '@/app/ui/qom/teaching/tops';
import TeachingBlogsSection from '@/app/ui/qom/teaching/teaching-blogs-section';
import FAQ from '@/app/ui/qom/teaching/faq';
import CTA from '@/app/ui/qom/teaching/cta';
import { BlogCardSkeleton } from '@/app/ui/skeletons';
import { Suspense } from 'react';

export const metadata = {
    title: 'تدریس فیزیک و شیمی نهایی و کنکور در قم | دکتر حسینی',
    description:
        'تدریس تخصصی و مفهومی فیزیک و شیمی در قم توسط دکتر محمدمهدی حسینی (مدرس رسمی آموزش و پرورش). آمادگی برای کنکور و امتحانات نهایی با سابقه تدریس در مدارس تیزهوشان قم و تهران و مدرسه ماندگار امام صادق.',
    alternates: {
        canonical: 'https://moshaverhosseini.ir/qom/teaching',
    },
};

export default function TeachingPage() {
    return (
        <>
            <PageSectionsNav />
            <Introduction id="introduction" />
            <WhatDoWeDo id="services" />
            <Tops id="success-stories" />
            <CTA id="contact-cta" />
            <Suspense fallback={
                <div className="flex flex-wrap gap-6 md:gap-8 items-center justify-center max-w-6xl mx-auto px-4">
                    {[...Array(3)].map((_, index) => (
                        <BlogCardSkeleton key={index} />
                    ))}
                </div>
            }><TeachingBlogsSection id="blog-posts" />
            </Suspense>
            <FAQ id="faq" />
        </>
    );
}
