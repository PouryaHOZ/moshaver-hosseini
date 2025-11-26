'use client';

import { useEffect, useState } from 'react';
import { ArrowUpIcon, ListBulletIcon } from '@heroicons/react/24/outline';

interface ScrollToTocButtonProps {
  tocId: string; // The ID of the Table of Contents section
  triggerElementId: string; // The ID of the element (e.g., first h2) after which the button should appear
}

export default function ScrollToTocButton({ tocId, triggerElementId }: ScrollToTocButtonProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      const triggerElement = document.getElementById(triggerElementId);
      if (triggerElement) {
        // Check if the user has scrolled past the trigger element
        const scrolledPastTrigger = window.scrollY > triggerElement.offsetTop + triggerElement.offsetHeight;
        setIsVisible(scrolledPastTrigger);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, [triggerElementId]);

  const scrollToToc = () => {
    const tocElement = document.getElementById(tocId);
    if (tocElement) {
      tocElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToToc}
      className="fixed bottom-6 right-6 p-3 bg-amber-600 text-white rounded-full shadow-lg hover:bg-amber-700 transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-amber-300 z-50 flex items-center justify-center gap-2"
      aria-label="بازگشت به فهرست مطالب"
    >
      <ArrowUpIcon className="w-6 h-6 md:hidden" /> {/* ArrowUpIcon for mobile */}
      <ListBulletIcon className="w-6 h-6 hidden md:block" /> {/* ListBulletIcon for desktop */}
      <span className="hidden md:inline">فهرست مطالب</span>
    </button>
  );
}
