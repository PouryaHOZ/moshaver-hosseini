'use client';


import PageSectionsNav from '@/app/ui/page-sections/page-sections-nav';
import { ZoomIn } from '../scroll-effector';
import Tops from '../page-sections/tops';
import DecisionSection from './decision-section';
import Introduction from '../page-sections/introduction';
import FAQ from '../page-sections/faq';
import CTA from '../page-sections/cta';

export default function HomeClientComponents({
    blogPosts,
    introductionId,
}: {
    blogPosts: React.ReactNode;
    introductionId: string;
}) {
    return (
        <>
            <PageSectionsNav mode="home"/>
            <Introduction mode="home"/>
            <DecisionSection />
            <ZoomIn><Tops mode='home'/></ZoomIn>
            <CTA mode="home"/>
            {blogPosts}
            <FAQ mode='home'/>
        </>
    );
}
