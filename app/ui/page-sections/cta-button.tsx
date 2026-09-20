'use client';

// FIX AUD-047 (P2): extracted from app/ui/page-sections/cta.tsx so the
// parent CTA component can be a Server Component. This small client
// component handles the gtag click event; everything else (title, subtitle,
// layout, gradients) is server-rendered by the parent.

import { memo } from 'react';
import type { ReactNode } from 'react';

interface CTAButtonProps {
  buttonClass: string;
  buttonEmoji: string;
  buttonText: ReactNode;
  eventLabel: string;
}

const CTAButton = memo(function CTAButton({ buttonClass, buttonEmoji, buttonText, eventLabel }: CTAButtonProps) {
  const handleClick = () => {
    if (typeof window !== 'undefined' && 'gtag' in window) {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', 'click_phone', {
        event_category: 'contact',
        event_label: eventLabel,
      });
    }
  };

  return (
    <a
      onClick={handleClick}
      href="tel:09931434970"
      className={`inline-flex items-center gap-2 ${buttonClass} text-white font-bold text-base sm:text-lg md:text-xl lg:text-2xl px-8 sm:px-10 py-4 sm:py-5 rounded-full shadow-lg hover:scale-105 transition-all duration-300 animate-[pulse-glow_2s_ease-in-out_infinite]`}
    >
      {buttonEmoji} {buttonText}
    </a>
  );
});

CTAButton.displayName = 'CTAButton';

export default CTAButton;
