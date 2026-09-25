'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';

type Mode = 'online' | 'qom' | 'qomTeaching' | 'home' | 'entekhabReshte';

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
  // showAllMomentarily: briefly expand ALL labels after a click (mobile + desktop).
  // Replaces the old persistent clickedSection toggle that required a second click to collapse.
  const [showAllMomentarily, setShowAllMomentarily] = useState(false);
  // Auto-collapse: when true, only gray dots are shown (no labels, even for active section).
  // Active section's label appears for 2s after the user scrolls to it, then collapses.
  // Also collapses after 3s of no click on the nav.
  const [isCollapsed, setIsCollapsed] = useState(true);

  const momentaryTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Only CLICK resets the 3-second timer (not hover). Hovering still un-collapses temporarily.
  const lastClickTimeRef = useRef<number>(Date.now());
  // Section change timer — resets on every activeSection change.
  const lastSectionChangeTimeRef = useRef<number>(Date.now());
  // Refs to access latest hover/interaction state inside setInterval without re-running the effect.
  // showAllMomentarilyRef is updated DIRECTLY in handlers/timeouts (not via useEffect) to avoid
  // race conditions between the 2s timeout and the 250ms interval check.
  const isNavHoveredRef = useRef(isNavHovered);
  const hoveredSectionRef = useRef(hoveredSection);
  const momentarilyVisibleRef = useRef(momentarilyVisibleSection);
  const showAllMomentarilyRef = useRef(showAllMomentarily);

  useEffect(() => { isNavHoveredRef.current = isNavHovered; }, [isNavHovered]);
  useEffect(() => { hoveredSectionRef.current = hoveredSection; }, [hoveredSection]);
  useEffect(() => { momentarilyVisibleRef.current = momentarilyVisibleSection; }, [momentarilyVisibleSection]);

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
      entekhabReshte: [
        { id: 'hero', label: 'معرفی' },
        { id: 'stats', label: 'آمار' },
        { id: 'success-stories', label: 'قبولی‌ها' },
        { id: 'about', label: 'درباره' },
        { id: 'student-reviews', label: 'نظرات' },
        { id: 'process', label: 'مراحل' },
        { id: 'cta', label: 'تماس' },
        { id: 'faq', label: 'سوالات' },
      ],
    }),
    []
  );

  const themeByMode = useMemo(
    () => ({
      online: {
        activeText: 'text-emerald-700',
        activeDot: 'bg-emerald-500 ring-2 ring-emerald-500/50',
        activeBg: 'bg-white/95',
        containerRounded: 'rounded-xl',
        containerShadow: 'shadow-xl',
      },
      qom: {
        activeText: 'text-emerald-700',
        activeDot: 'bg-emerald-500 ring-2 ring-emerald-500/50',
        activeBg: 'bg-white/95',
        containerRounded: 'rounded-xl',
        containerShadow: 'shadow-xl',
      },
      qomTeaching: {
        activeText: 'text-blue-700',
        activeDot: 'bg-blue-500 ring-2 ring-blue-500/50',
        activeBg: 'bg-white/95',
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
      entekhabReshte: {
        activeText: 'text-emerald-700',
        activeDot: 'bg-emerald-500 ring-2 ring-emerald-500/50',
        activeBg: 'bg-white/95',
        containerRounded: 'rounded-xl',
        containerShadow: 'shadow-xl',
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

  // FIX BP-04 (P2): refactored from getBoundingClientRect-on-scroll to
  // IntersectionObserver — eliminates forced reflow on every scroll event.
  // IntersectionObserver fires only when sections enter/leave viewport,
  // with zero main-thread cost during scroll.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the entry closest to viewport center that is intersecting
        let bestEntry: IntersectionObserverEntry | null = null;
        let bestDistance = Infinity;
        const viewportCenter = window.innerHeight * 0.45;

        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const rect = entry.boundingClientRect;
          const sectionCenter = rect.top + rect.height / 2;
          const distance = Math.abs(sectionCenter - viewportCenter);
          if (distance < bestDistance) {
            bestDistance = distance;
            bestEntry = entry;
          }
        }

        if (bestEntry) {
          const id = (bestEntry.target as HTMLElement).id;
          if (id) {
            // ⚠️ Update timer ref DIRECTLY here (not in useEffect) to avoid a race
            // condition where the 250ms interval fires between setActiveSection()
            // and the useEffect that mirrors state→ref. Without this, the interval
            // would see a stale lastSectionChangeTimeRef and immediately collapse
            // the just-shown label ("instantly disappears" bug).
            lastSectionChangeTimeRef.current = Date.now();
            setIsCollapsed(false);
            setActiveSection(id);
          }
        }
      },
      {
        // Trigger when section is within 45% of viewport from top
        rootMargin: '-45% 0px -45% 0px',
        threshold: 0,
      }
    );

    // Observe all section elements
    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  // Note: lastSectionChangeTimeRef is updated DIRECTLY in the IntersectionObserver
  // callback and in handleSectionClick (not via this useEffect). This avoids a race
  // condition where the 250ms interval fires between setActiveSection() and the
  // useEffect, seeing a stale timer value and immediately collapsing ("instantly
  // disappears" bug). The useEffect below is kept only as a safety net for any
  // activeSection changes that don't come from those two paths.
  useEffect(() => {
    if (activeSection) {
      lastSectionChangeTimeRef.current = Date.now();
    }
  }, [activeSection]);

  // -------- Auto-collapse check (every 250ms) --------
  // Collapse to gray-only dots when:
  //   - 3 seconds since last CLICK on the nav, OR
  //   - 2 seconds since last section change (active label visibility window expired)
  // Hovering/clicking temporarily un-collapses but does NOT reset the click timer (only clicks do).
  useEffect(() => {
    const checkInterval = setInterval(() => {
      // Currently interacting (hovering nav/link, momentarily-visible after click, or
      // showAllMomentarily is true after a click) → un-collapse while interacting.
      // DO NOT reset the click timer on hover — only actual clicks reset it (in handleSectionClick).
      if (
        isNavHoveredRef.current ||
        hoveredSectionRef.current ||
        momentarilyVisibleRef.current ||
        showAllMomentarilyRef.current
      ) {
        setIsCollapsed(false);
        return;
      }

      const now = Date.now();
      const sinceClick = now - lastClickTimeRef.current;
      const sinceSection = now - lastSectionChangeTimeRef.current;

      // Collapse if 3s no click OR 2s no section change
      const shouldCollapse = sinceClick > 3000 || sinceSection > 2000;
      setIsCollapsed(shouldCollapse);
    }, 250);

    return () => clearInterval(checkInterval);
  }, []);

  // -------- Click Handler --------
  // On click (any device): show ALL labels briefly for 2 seconds, then auto-collapse.
  // This replaces the old "toggle clickedSection" behavior on touch devices which required
  // a second click elsewhere to collapse.
  const handleSectionClick = useCallback(
    (sectionId: string) => {
      // Update BOTH timer refs directly (not via useEffect) to avoid race conditions
      // with the 250ms interval check.
      lastClickTimeRef.current = Date.now();
      lastSectionChangeTimeRef.current = Date.now();

      // Show ALL labels briefly (mobile + desktop) — update ref directly
      showAllMomentarilyRef.current = true;
      setShowAllMomentarily(true);

      // Also mark this section as momentarily visible (for highlighting if needed)
      setMomentarilyVisibleSection(sectionId);

      // Clear any existing timeout
      if (momentaryTimeoutRef.current) {
        clearTimeout(momentaryTimeoutRef.current);
      }

      // After 2 seconds: hide all labels and clear momentarily-visible state
      momentaryTimeoutRef.current = setTimeout(() => {
        showAllMomentarilyRef.current = false;
        setShowAllMomentarily(false);
        setMomentarilyVisibleSection(null);
      }, 2000);

      // Update active section
      setActiveSection(sectionId);
    },
    []
  );

  const containerBaseClass = `fixed right-4 top-1/2 -translate-y-1/2 z-40 p-2 flex flex-col gap-2 ${theme.containerRounded}`;

  return (
    <div
      className={`${containerBaseClass} ${
        isNavHovered || showAllMomentarily
          ? `${theme.activeBg} ${theme.containerShadow} transition-all duration-300`
          : ''
      }`}
      onMouseEnter={() => {
        setIsNavHovered(true);
        setIsCollapsed(false); // Instant un-collapse on hover (no 250ms wait)
      }}
      onMouseLeave={() => {
        setIsNavHovered(false);
        // Don't force-collapse here — let the interval handle it based on the
        // 3s-no-click and 2s-no-section-change timers.
      }}
    >
      {sections.map((section) => {
        const isActive = activeSection === section.id;

        // Labels are shown when:
        //   - Not collapsed AND (active/hovered/momentarily-visible/nav-hovered), OR
        //   - showAllMomentarily is true (after any click — all labels briefly visible)
        const isShown =
          showAllMomentarily ||
          (!isCollapsed && (
            isActive ||
            hoveredSection === section.id ||
            momentarilyVisibleSection === section.id ||
            isNavHovered
          ));

        const linkClass = [
          'flex items-center p-2 rounded-md transition-all duration-200 text-sm font-medium overflow-hidden',
          isActive && !isCollapsed
            ? `${theme.activeBg} ${theme.activeText} ${theme.containerShadow} rounded-lg scale-105`
            : 'text-gray-600 hover:bg-gray-50 opacity-60',
        ].join(' ');

        // When collapsed: ALL dots become small gray (no active color highlight)
        const dotClass = `rounded-full transition-all duration-200 ${
          isActive && !isCollapsed ? `w-3 h-3 ${theme.activeDot}` : 'w-1.5 h-1.5 bg-gray-400'
        }`;

        const labelClass = [
          'transition-all duration-200 ease-out',
          isShown ? 'w-auto opacity-100 ps-2' : 'w-0 opacity-0 ps-0',
          isActive && !isCollapsed ? 'font-bold text-lg' : '',
        ].join(' ');

        return (
          <Link
            key={section.id}
            href={`#${section.id}`}
            onMouseEnter={() => {
              setHoveredSection(section.id);
            }}
            onMouseLeave={() => {
              setHoveredSection(null);
            }}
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
