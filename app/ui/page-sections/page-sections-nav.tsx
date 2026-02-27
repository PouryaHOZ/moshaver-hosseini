'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';

type Mode = 'online' | 'qom' | 'qomTeaching' | 'home';

interface Section {
  id: string;
  label: string;
}

export default function PageSectionsNav({ mode = 'online' }: { mode?: Mode }) {
  const [activeSection, setActiveSection] = useState<string>('');
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [momentarilyVisibleSection, setMomentarilyVisibleSection] = useState<string | null>(null);
  const [isNavHovered, setIsNavHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [clickedSection, setClickedSection] = useState<string | null>(null);

  const momentaryTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // -------- Sections --------
  const sectionsByMode: Record<Mode, Section[]> = useMemo(
    () => ({
      online: [
        { id: 'introduction', label: 'معرفی' },
        { id: 'services', label: 'خدمات ما' },
        { id: 'success-stories', label: 'قبولی‌ها' },
        { id: 'contact-cta', label: 'تماس با ما' },
        { id: 'blog-posts', label: 'مقالات' },
        { id: 'faq', label: 'سوالات متداول' },
      ],
      qom: [
        { id: 'introduction', label: 'معرفی' },
        { id: 'services', label: 'خدمات ما' },
        { id: 'success-stories', label: 'قبولی‌ها' },
        { id: 'contact-cta', label: 'تماس با ما' },
        { id: 'blog-posts', label: 'مقالات' },
        { id: 'faq', label: 'سوالات متداول' },
      ],
      qomTeaching: [
        { id: 'introduction', label: 'معرفی' },
        { id: 'services', label: 'خدمات تدریس' },
        { id: 'success-stories', label: 'قبولی‌ها' },
        { id: 'contact-cta', label: 'تماس با ما' },
        { id: 'blog-posts', label: 'مقالات' },
        { id: 'faq', label: 'سوالات متداول' },
      ],
      home: [
        { id: 'introduction', label: 'معرفی' },
        { id: 'decision-section', label: 'انتخاب مشاوره' },
        { id: 'success-stories', label: 'قبولی‌ها' },
        { id: 'blog-posts', label: 'مقالات' },
        { id: 'faq', label: 'سوالات متداول' },
      ],
    }),
    []
  );

  const themeByMode = useMemo(
    () => ({
      online: {
        activeText: 'text-emerald-700',
        activeDot: 'bg-emerald-500 ring-2 ring-emerald-500/50',
        activeBg: 'bg-white/80 backdrop-blur-sm',
        containerRounded: 'rounded-xl',
        containerShadow: 'shadow-xl',
      },
      qom: {
        activeText: 'text-emerald-700',
        activeDot: 'bg-emerald-500 ring-2 ring-emerald-500/50',
        activeBg: 'bg-white/80 backdrop-blur-sm',
        containerRounded: 'rounded-xl',
        containerShadow: 'shadow-xl',
      },
      qomTeaching: {
        activeText: 'text-blue-700',
        activeDot: 'bg-blue-500 ring-2 ring-blue-500/50',
        activeBg: 'bg-white/80 backdrop-blur-sm',
        containerRounded: 'rounded-xl',
        containerShadow: 'shadow-xl',
      },
      home: {
        activeText: 'text-emerald-700',
        activeDot: 'bg-emerald-500 ring-2 ring-emerald-500/50',
        activeBg: 'bg-white/80',
        containerRounded: 'rounded-xl',
        containerShadow: 'shadow-lg',
      },
    }),
    []
  );

  const sections = useMemo(() => sectionsByMode[mode], [mode, sectionsByMode]);
  const theme = useMemo(() => themeByMode[mode], [mode, themeByMode]);

  // -------- Touch Detection --------
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsTouchDevice(window.matchMedia('(hover: none), (pointer: coarse)').matches);
    }
  }, []);

  // -------- Stable Scroll Spy (NO IntersectionObserver) --------
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      const viewportCenter = window.innerHeight * 0.45;

      let closestId: string | null = null;
      let closestDistance = Infinity;

      sections.forEach((section) => {
        const el = document.getElementById(section.id);
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const distance = Math.abs(sectionCenter - viewportCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestId = section.id;
        }
      });

      if (closestId) {
        setActiveSection(closestId);
      }
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, [sections]);

  // -------- Click Handler --------
  const handleSectionClick = useCallback(
    (sectionId: string) => {
      setActiveSection(sectionId);
      setMomentarilyVisibleSection(sectionId);

      if (momentaryTimeoutRef.current) {
        clearTimeout(momentaryTimeoutRef.current);
      }

      momentaryTimeoutRef.current = setTimeout(() => {
        setMomentarilyVisibleSection(null);
      }, 2000);

      if (isTouchDevice) {
        setClickedSection((prev) => (prev === sectionId ? null : sectionId));
      }
    },
    [isTouchDevice]
  );

  const containerBaseClass = `fixed right-4 top-1/2 -translate-y-1/2 z-40 p-2 flex flex-col gap-2 ${theme.containerRounded}`;

  return (
    <div
      className={`${containerBaseClass} ${
        isNavHovered || (isTouchDevice && clickedSection)
          ? `${theme.activeBg} ${theme.containerShadow} transition-all duration-300`
          : ''
      }`}
      onMouseEnter={() => setIsNavHovered(true)}
      onMouseLeave={() => setIsNavHovered(false)}
    >
      {sections.map((section) => {
        const isActive = activeSection === section.id;

        const isShown =
          isActive ||
          hoveredSection === section.id ||
          momentarilyVisibleSection === section.id ||
          isNavHovered ||
          (isTouchDevice && clickedSection === section.id);

        const linkClass = [
          'flex items-center p-2 rounded-md transition-all duration-200 text-sm font-medium overflow-hidden',
          isActive
            ? `${theme.activeBg} ${theme.activeText} ${theme.containerShadow} rounded-lg scale-105`
            : 'text-gray-600 hover:bg-gray-50 opacity-60',
        ].join(' ');

        const dotClass = `rounded-full transition-all duration-200 ${
          isActive ? `w-3 h-3 ${theme.activeDot}` : 'w-1.5 h-1.5 bg-gray-400'
        }`;

        const labelClass = [
          'transition-all duration-200 ease-out',
          isShown ? 'w-auto opacity-100 ps-2' : 'w-0 opacity-0 ps-0',
          isActive ? 'font-bold text-lg' : '',
        ].join(' ');

        return (
          <Link
            key={section.id}
            href={`#${section.id}`}
            onMouseEnter={() => setHoveredSection(section.id)}
            onMouseLeave={() => setHoveredSection(null)}
            onClick={() => handleSectionClick(section.id)}
            className={linkClass}
            aria-label={section.label}
          >
            <span className={dotClass} />
            <span className={labelClass}>{section.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
