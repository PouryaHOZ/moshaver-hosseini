'use client';
import Link from 'next/link';
import { useEffect, useState, useRef } from 'react';

const sections = [
  { id: 'introduction', label: 'معرفی' },
  { id: 'services', label: 'خدمات تدریس' },
  { id: 'success-stories', label: 'قبولی‌ها' },
  { id: 'contact-cta', label: 'تماس با ما' },
  { id: 'blog-posts', label: 'مقالات' },
  { id: 'faq', label: 'سوالات متداول' },
];

export default function PageSectionsNav() {
  const [activeSection, setActiveSection] = useState('');
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [momentarilyVisibleSection, setMomentarilyVisibleSection] = useState<string | null>(null);
  const [isNavHovered, setIsNavHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [clickedSection, setClickedSection] = useState<string | null>(null);
  const momentaryTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsTouchDevice(window.matchMedia('(hover: none), (pointer: coarse)').matches);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      let currentActive = '';
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            currentActive = section.id;
            break;
          }
        }
      }
      setActiveSection(currentActive);
      if (isTouchDevice && currentActive !== clickedSection) {
        setClickedSection(null);
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isTouchDevice, clickedSection]);

  useEffect(() => {
    if (activeSection) {
      if (momentaryTimeoutRef.current) {
        clearTimeout(momentaryTimeoutRef.current);
      }
      setMomentarilyVisibleSection(activeSection);
      momentaryTimeoutRef.current = setTimeout(() => {
        setMomentarilyVisibleSection(null);
        momentaryTimeoutRef.current = null;
      }, 3000);
    } else {
      if (momentaryTimeoutRef.current) {
        clearTimeout(momentaryTimeoutRef.current);
        momentaryTimeoutRef.current = null;
      }
      setMomentarilyVisibleSection(null);
    }
    return () => {
      if (momentaryTimeoutRef.current) {
        clearTimeout(momentaryTimeoutRef.current);
      }
    };
  }, [activeSection]);

  const handleSectionClick = (sectionId: string) => {
    if (isTouchDevice) {
      setClickedSection(sectionId === clickedSection ? null : sectionId);
    }
  };

  return (
    <div
      className={`fixed right-4 top-1/2 -translate-y-1/2 z-40 p-2 flex flex-col gap-2 ${
        isNavHovered || (isTouchDevice && clickedSection) ? 'bg-white/60 backdrop-blur-xl rounded-xl shadow-xl transition-all duration-300' : ''
      }`}
      onMouseEnter={() => setIsNavHovered(true)}
      onMouseLeave={() => setIsNavHovered(false)}
    >
      {sections.map((section) => (
        <Link
          key={section.id}
          href={`#${section.id}`}
          onMouseEnter={() => setHoveredSection(section.id)}
          onMouseLeave={() => setHoveredSection(null)}
          onClick={() => handleSectionClick(section.id)}
          className={`flex items-center justify-start p-2 rounded-md transition-colors duration-200 text-sm font-medium overflow-hidden ${
            activeSection === section.id
              ? 'bg-white/80 backdrop-blur-sm text-blue-700 shadow-xl rounded-lg scale-105 transition-all duration-300'
              : `${isNavHovered || (isTouchDevice && clickedSection === section.id) ? 'text-gray-600 hover:bg-gray-50' : 'text-gray-600 hover:bg-gray-50 opacity-60'}`
          }`}
          aria-label={section.label}
        >
          <span className={`rounded-full transition-all duration-200 ease-out ${
            activeSection === section.id ? 'w-3 h-3 bg-blue-500 ring-2 ring-blue-500/50' : 'w-1.5 h-1.5 bg-gray-400'
          }`}></span>
          <span className={`transition-all duration-200 ease-out ${
            (hoveredSection === section.id || momentarilyVisibleSection === section.id || isNavHovered || (isTouchDevice && clickedSection === section.id))
              ? 'w-auto opacity-100 ps-2'
              : 'w-0 opacity-0 ps-0'
          } ${activeSection === section.id ? 'font-bold text-lg' : ''}`}>{section.label}</span>
        </Link>
      ))}
    </div>
  );
}

