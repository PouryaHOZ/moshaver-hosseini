'use client';

import dynamic from 'next/dynamic';
import Introduction from './introduction';
import PageSectionsNav from '../page-sections-nav';
import { ZoomIn } from '../scroll-effector';

const DecisionSection = dynamic(() => import('./decision-section'), { ssr: false });
const Tops = dynamic(() => import('./tops'), { ssr: false });

export default function HomeClientComponents({
    blogPosts,
    introductionId,
    successStoriesId,
}: {
    blogPosts: React.ReactNode;
    introductionId: string;
    successStoriesId: string;
}) {
    return (
        <>
            <PageSectionsNav/>
            <Introduction id={introductionId}/>
            <DecisionSection />
            <ZoomIn><Tops id={successStoriesId}/></ZoomIn>
            {blogPosts}
        </>
    );
}
