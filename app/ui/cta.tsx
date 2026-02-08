'use client';
import { PhoneIcon } from '@heroicons/react/24/solid';
import eitaaIcon from '@/public/icons/eitaa-colorful.svg';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import usePrefersReducedMotion from './hooks/use-prefers-reduced-motion';

export default function CTA() {
    const [isExpanded, setIsExpanded] = useState(true);
    const [isNearFooter, setIsNearFooter] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const prefersReducedMotion = usePrefersReducedMotion();

    const handleClick = () => {
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', 'click_phone', {
            event_category: 'contact',
            event_label: 'تماس با دکتر حسینی',
          });
        }
    };

    // Detect when user is near footer
    useEffect(() => {
        let throttleTimeout: NodeJS.Timeout | null = null;
        const throttleTime = 100; // milliseconds

        const handleScroll = () => {
            if (throttleTimeout) return;

            throttleTimeout = setTimeout(() => {
                const windowHeight = window.innerHeight;
                const documentHeight = document.documentElement.scrollHeight;
                const scrollTop = window.scrollY || document.documentElement.scrollTop;
                const scrollBottom = scrollTop + windowHeight;

                // If within 200px of bottom, consider it "near footer"
                const distanceFromBottom = documentHeight - scrollBottom;
                setIsNearFooter(distanceFromBottom < 200);
                throttleTimeout = null;
            }, throttleTime);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Check on mount

        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (throttleTimeout) {
                clearTimeout(throttleTimeout);
            }
        };
    }, []);

    if (!isVisible) return null;

    return (
        <div>
            <div
                className={`
                    fixed z-50 right-1/2 translate-x-1/2 bottom-4 md:bottom-6 flex items-center gap-2 
                    transition-all duration-300
                    ${isNearFooter ? 'opacity-80' : 'opacity-100'}
                `}
                style={{ bottom: isNearFooter ? '9rem' : '4rem' }}
                onMouseEnter={() => setIsExpanded(true)}
                onMouseLeave={() => setIsExpanded(false)}
                role="region"
                aria-label="تماس سریع با مشاور کنکور در قم، دکتر حسینی"
            >
                {/* Main CTA Container - Glassmorphism Design */}
                <div className={`
                    relative flex items-center gap-3 rounded-full
                    backdrop-blur-lg bg-white/70 md:bg-white/80
                    border border-white/70 shadow-xl hover:shadow-2xl hover:scale-105 active:scale-105
                    px-3 md:px-4 py-2 md:py-3
                    transition-all duration-300
                    ${isExpanded ? 'px-4 md:px-6' : 'px-3 md:px-4'}
                `}>
                    <button
                        type="button"
                        aria-label="بستن ابزارک تماس"
                        className="absolute -top-2 -left-2 size-6 rounded-full bg-white/90 text-gray-500 hover:text-gray-700 shadow-md border border-gray-200 flex items-center justify-center text-sm"
                        onClick={() => setIsVisible(false)}
                    >
                        ×
                    </button>
                    {/* Phone Button - Primary Action */}
                    <a
                        onClick={handleClick}
                        href="tel:09931434970"
                        className={`
                            relative rounded-full p-3 md:p-4
                            bg-linear-to-br from-amber-500 to-amber-600
                            shadow-lg hover:shadow-xl
                            hover:scale-110 active:scale-95
                            transition-all duration-300
                            ${prefersReducedMotion ? '' : 'animate-[pulse-glow_2s_ease-in-out_infinite]'}
                            group
                        `}
                        aria-label="تماس با مشاور کنکور دکتر حسینی برای مشاوره رایگان"
                    >
                        <PhoneIcon className='size-5 md:size-6 text-white'/>
                        {/* Pulse ring effect */}
                        {!prefersReducedMotion && (
                            <span className='absolute inset-0 rounded-full bg-amber-400 animate-ping opacity-40'></span>
                        )}
                    </a>

                    {/* Text Content - Expandable */}
                    <div className={`
                        overflow-hidden transition-all duration-300
                        max-w-xs opacity-100
                    `}>
                        <a className='whitespace-nowrap'
                        onClick={handleClick}
                        href="tel:09931434970">
                            <p className='text-xs md:text-sm font-bold text-gray-700 mb-0.5'>
                                <span className="hidden sm:inline">مشاوره کنکور یا تدریس خصوصی نیاز دارید؟</span>
                                <span className="inline sm:hidden">مشاوره یا تدریس؟</span>
                            </p>
                            <a
                                onClick={handleClick}
                                href="tel:09931434970"
                                className='text-xs md:text-sm font-semibold text-amber-700 hover:text-amber-800 hover:underline block'
                            >
                                <span dir='ltr' className="text-3xl md:text-5xl block text-transparent bg-clip-text bg-linear-to-br from-amber-500 to-amber-700 font-bold">0993 143 4970</span>
                                <span className="hidden sm:inline">همین الان برای مشاوره <span className="text-amber-500">رایگان</span> تماس بگیرید!</span>
                                <span className="inline sm:hidden">تماس برای مشاوره <span className="text-amber-500">رایگان</span>!</span>
                            </a>
                        </a>
                    </div>
                </div>

                {/* Secondary Action - Eitaa */}
                <a
                    rel="noopener"
                    title="کانال ایتا"
                    target="_blank"
                    href="https://web.eitaa.com/#@rah_sefid"
                    className='
                        rounded-full p-3 md:p-4
                        backdrop-blur-lg bg-white/70 md:bg-white/80
                        border border-white/70 shadow-xl hover:shadow-2xl
                        hover:scale-110 active:scale-95
                        transition-all duration-300
                        hover:bg-emerald-50/50
                        w-12 h-12 md:w-14 md:h-14 flex items-center justify-center
                    '
                    aria-label="کانال ایتا دکتر حسینی - مشاوره و برنامه ریزی کنکور"
                >
                    <Image alt='کانال ایتای دکتر حسینی' src={eitaaIcon} className='size-5 md:size-6' width={24} height={24} sizes="(max-width: 768px) 20px, 24px"/>
                </a>
            </div>
        </div>
    );
}
