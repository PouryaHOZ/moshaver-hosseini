'use client';

import { useEffect, useRef, useState, Dispatch, SetStateAction } from 'react';
import usePrefersReducedMotion from './hooks/use-prefers-reduced-motion';

type IntersectionObserverHookResult = [
    Dispatch<SetStateAction<HTMLElement | null>>,
    IntersectionObserverEntry | null,
    boolean
];

function useIntersectionObserver(options?: IntersectionObserverInit): IntersectionObserverHookResult {
    const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
    const [node, setNode] = useState<HTMLElement | null>(null);
    const hasIntersected = useRef(false); // To track if the element has intersected at least once

    const observer = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        if (observer.current) {
            observer.current.disconnect();
        }

        observer.current = new IntersectionObserver(([ent]) => {
            setEntry(ent);
            if (ent.isIntersecting) {
                hasIntersected.current = true; // Mark as intersected
                // If we want to play only once, disconnect after first intersection
                if (node && observer.current) {
                    observer.current.unobserve(node);
                }
            }
        }, options);
        const { current: currentObserver } = observer;

        if (node) {
            currentObserver.observe(node);
        }

        return () => currentObserver.disconnect();
    }, [node, options]);

    return [setNode, entry, hasIntersected.current];
}

export function ZoomIn({ children }:{children: React.ReactNode}) {
    const [setRef, entry, playedOnce] = useIntersectionObserver({ threshold: 0.1 });
    const prefersReducedMotion = usePrefersReducedMotion();
    // Animation should only be active if it's currently intersecting OR has played once already (and not reduced motion)
    const isVisible = (entry?.isIntersecting || playedOnce) && !prefersReducedMotion;

    return (
        <div ref={setRef} className={`zoom-in-effect zoom-in-initial ${isVisible ? 'zoom-in-active' : ''}`}>
            {children}
        </div>
    );
}

export function FadeIn({ children }:{children: React.ReactNode}) {
    const [setRef, entry, playedOnce] = useIntersectionObserver({ threshold: 0.1 });
    const prefersReducedMotion = usePrefersReducedMotion();
    // Animation should only be active if it's currently intersecting OR has played once already (and not reduced motion)
    const isVisible = (entry?.isIntersecting || playedOnce) && !prefersReducedMotion;

    return (
        <div ref={setRef} className={`fade-in-effect fade-in-initial ${isVisible ? 'fade-in-active' : ''}`}>
            {children}
        </div>
    );
}
