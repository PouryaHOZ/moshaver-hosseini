'use client';

import dynamic from 'next/dynamic';
import Introduction from './introduction';
import PageSectionsNav from '../page-sections-nav';

const DecisionSection = dynamic(() => import('./decision-section'), { ssr: false });
const Tops = dynamic(() => import('./tops'), { ssr: false });
const FAQ = dynamic(() => import('./faq'), { ssr: false });

export default function HomeClientComponents({
    blogPosts,
    introductionId,
    successStoriesId,
    faqId,
}: {
    blogPosts: React.ReactNode;
    introductionId: string;
    successStoriesId: string;
    faqId: string;
}) {
    return (
        <>
            <PageSectionsNav/>
            <Introduction id={introductionId}/>
            <DecisionSection />
            <Tops id={successStoriesId}/>
            {blogPosts}
            <FAQ id={faqId}/>
        </>
    );
}
