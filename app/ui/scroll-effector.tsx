'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import usePrefersReducedMotion from './hooks/use-prefers-reduced-motion';

gsap.registerPlugin(ScrollTrigger);

export function ZoomIn({ children }:{children: React.ReactNode}) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const prefersReducedMotion = usePrefersReducedMotion();

    useEffect(() => {
        const element = sectionRef.current;
        if (!element) return;

        if (prefersReducedMotion) {
            gsap.set(element, { opacity: 1, scale: 1 });
            return;
        }

        const ctx = gsap.context(() => {
            gsap.fromTo(
                element,
                { opacity: 0, scale: 0.95 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 90%',
                        end: 'bottom 10%',
                        toggleActions: 'play none none none',
                    },
                }
            );
        }, element);

        return () => ctx.revert();
    }, [prefersReducedMotion]);
    return (<div ref={sectionRef}>{children}</div>);
}

export function FadeIn({ children }:{children: React.ReactNode}) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const prefersReducedMotion = usePrefersReducedMotion();

    useEffect(() => {
        const element = sectionRef.current;
        if (!element) return;

        if (prefersReducedMotion) {
            gsap.set(element, { opacity: 1, y: 0 });
            return;
        }

        const ctx = gsap.context(() => {
            gsap.fromTo(
                element,
                { opacity: 0, y: 80 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 90%',
                        end: 'bottom 10%',
                        toggleActions: 'play none none none',
                    },
                }
            );
        }, element);

        return () => ctx.revert();
    }, [prefersReducedMotion]);
    return (<div ref={sectionRef}>{children}</div>);
}
