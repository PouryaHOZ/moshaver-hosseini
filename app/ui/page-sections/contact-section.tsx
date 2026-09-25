'use client';

// FIX AUD-044 (P2): extracted from app/ui/page-sections/introduction.tsx
// so the parent Introduction can be a Server Component. The ContactSection
// handles gtag click events; everything else (H1, badges, layout) is now
// server-rendered by the parent.

import { memo, useCallback } from 'react';

interface ContactSectionProps {
  eventUrl?: string;
}

const ContactSection = memo(function ContactSection({ eventUrl }: ContactSectionProps) {
  const handleCallClick = useCallback(() => {
    if (typeof window !== 'undefined' && 'gtag' in window) {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', 'click_phone', {
        event_category: 'contact',
        event_label: 'تماس با دکتر حسینی',
        event_url: eventUrl || (typeof window !== 'undefined' ? window.location.href : ''),
        event_pos: 'inline',
      });
    }
  }, [eventUrl]);

  const handleSmsClick = useCallback(() => {
    if (typeof window !== 'undefined' && 'gtag' in window) {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', 'click_sms', {
        event_category: 'contact',
        event_label: 'ارسال پیامک با دکتر حسینی',
        event_url: eventUrl || (typeof window !== 'undefined' ? window.location.href : ''),
        event_pos: 'inline',
      });
    }
  }, [eventUrl]);

  return (
    <div className="flex flex-col gap-2 mx-2">
      <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200">
        <span className="text-xl md:text-2xl font-bold text-gray-700">
          برای تماس و دریافت مشاوره بر شماره{' '}
          <a
            onClick={handleCallClick}
            href="tel:09931434970"
            dir="ltr"
            className="text-3xl md:text-5xl inline-block text-transparent bg-clip-text bg-linear-to-br from-amber-500 to-amber-700 font-bold"
          >
            0993 143 4970
          </a>{' '}
          کلیک کنید!
        </span>
      </div>
      <div className="bg-emerald-100 p-4 rounded-2xl border border-emerald-200">
        <a
          onClick={handleSmsClick}
          href="sms:09931434970?body=نام%20و%20نام%20خانوادگی:%0A%20رشته%20تحصیلی:%0A%20پایه:%0A%20پیام%20را%20پر%20کنید%20و%20بفرستید.%20به%20زودی%20با%20شما%20تماس%20میگیریم!"
          className="text-xl md:text-2xl font-bold text-gray-700 block"
        >
          یا برای{' '}
          <span className="text-transparent bg-clip-text bg-linear-to-br from-emerald-400 to-emerald-600">
            ارسال پیامک
          </span>{' '}
          برای تماس مشاور کلیک کنید.
        </a>
        {/* Response time notice — placed directly under the SMS button */}
        <div className="mt-3 flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-xl px-3 py-2 border border-emerald-200">
          <svg className="size-4 md:size-5 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
            پاسخ به پیامک‌ها حداکثر ظرف{' '}
            <span className="font-extrabold text-emerald-700">۴۸ ساعت</span>{' '}
            (و معمولاً کمتر) ارسال می‌شود.
          </p>
        </div>
      </div>
    </div>
  );
});

ContactSection.displayName = 'ContactSection';

export default ContactSection;
