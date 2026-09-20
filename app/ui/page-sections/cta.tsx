// FIX AUD-047 (P2): converted from 'use client' to Server Component.
// The gtag click handler is delegated to the client CTAButton component
// (app/ui/page-sections/cta-button.tsx). All other content (titles,
// subtitles, gradients, layout) is now server-rendered.

import Link from 'next/link';
import Image from 'next/image';
import { FadeIn, ZoomIn } from '../scroll-effector';
import eitaaImage from '@/public/icons/eitaa-colorful.svg';
import CTAButton from './cta-button';
import { memo, type ReactNode } from 'react';

// ============================================================================
// Types
// ============================================================================

export type CTAMode = 'home' | 'online' | 'qom' | 'qomTeaching' | 'entekhabReshte';

interface ModeContent {
  // Background
  backgroundGradient: string;
  radialGradientColor: string;
  borderColor: string;

  // Eitaa section
  eitaaTitle: string;
  eitaaSubtitle: string;
  eitaaBorderColor: string;
  eitaaHoverGradient: string;

  // CTA section
  ctaPreTitle: string;
  ctaHighlight: ReactNode;
  ctaOffer: ReactNode;
  ctaButtonEmoji: string;
  ctaButtonText: ReactNode;
  ctaButtonClass: string;
  ctaSecondaryText: string;

  // Final message
  finalMessage: ReactNode;
  finalHighlightColor: string;

  // Analytics
  eventLabel: string;
}

// ============================================================================
// Mode Configurations
// ============================================================================

const MODE_CONTENT: Record<CTAMode, ModeContent> = {
  home: {
    backgroundGradient: 'from-amber-100 via-amber-50 to-emerald-100',
    radialGradientColor: 'rgba(245,158,11,0.2)',
    borderColor: 'border-amber-300',
    eitaaTitle: 'بهترین مشاوره کنکور را تجربه کنید!',
    eitaaSubtitle: 'برای مشاهده مشاوره‌های حرفه‌ای و آشنایی با رویکرد دکتر حسینی در برنامه ریزی کنکور، از کانال ایتای ما بازدید کنید!',
    eitaaBorderColor: 'border-amber-400',
    eitaaHoverGradient: 'from-amber-400 to-amber-500',
    ctaPreTitle: 'یک جلسه مشاوره خصوصی کنکور کافیست تا تفاوت را حس کنید!',
    ctaHighlight: (
      <>
        ما موفقیت شما را در کنکور با{' '}
        <span className="text-amber-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
          بهترین برنامه ریزی کنکور
        </span>{' '}
        تضمین می‌کنیم!
      </>
    ),
    ctaOffer: (
      <>
        اولین جلسه مشاوره تحصیلی شما{' '}
        <span className="text-emerald-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">رایگان</span>{' '}
        است!
      </>
    ),
    ctaButtonEmoji: '📞',
    ctaButtonText: (
      <>
        درخواست <span className="text-emerald-100">مشاوره کنکور رایگان</span>
      </>
    ),
    ctaButtonClass: 'bg-amber-600 hover:bg-amber-700',
    ctaSecondaryText: 'ارتباط با بهترین مشاور کنکور از طریق ایتا',
    finalMessage: (
      <>
        آینده درخشان شما در کنکور همینجاست! همین حالا با بهترین مشاور کنکور برای رزرو{' '}
        <span className="text-amber-600">مشاوره خصوصی کنکور</span> و{' '}
        <span className="text-amber-600">برنامه ریزی کنکور</span>{' '}
        خود تماس بگیرید و گام اول را قاتعانه بردارید!
      </>
    ),
    finalHighlightColor: 'text-amber-700',
    eventLabel: 'تماس با دکتر حسینی',
  },

  online: {
    backgroundGradient: 'from-emerald-100 via-indigo-50 to-emerald-50',
    radialGradientColor: 'rgba(16,185,129,0.1)',
    borderColor: 'border-emerald-400',
    eitaaTitle: 'در هر جای ایران که هستید، بهترین باشید!',
    eitaaSubtitle: 'برای دریافت جدیدترین استراتژی‌های کنکور و متدهای برنامه‌ریزی دکتر حسینی، به کانال کشوری ما بپیوندید.',
    eitaaBorderColor: 'border-emerald-400',
    eitaaHoverGradient: 'from-emerald-400 to-emerald-500',
    ctaPreTitle: 'فاصله مکانی مانعی برای رسیدن به رتبه برتر نیست!',
    ctaHighlight: (
      <>
        ارائه{' '}
        <span className="text-emerald-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold">
          مشاوره تخصصی تلفنی
        </span>{' '}
        و برنامه‌ریزی هوشمند برای دانش‌آموزان سراسر کشور
      </>
    ),
    ctaOffer: (
      <>
        اولین جلسه مشاوره و برنامه‌ریزی تلفنی شما{' '}
        <span className="text-emerald-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">رایگان</span>{' '}
        است!
      </>
    ),
    ctaButtonEmoji: '📞',
    ctaButtonText: (
      <>
        درخواست <span className="text-emerald-100">مشاوره تلفنی (رایگان)</span>
      </>
    ),
    ctaButtonClass: 'bg-emerald-600 hover:bg-emerald-700',
    ctaSecondaryText: 'ارتباط در ایتا (سراسر کشور)',
    finalMessage: (
      <>
        مهم نیست کجای ایران هستید، ما تا روز کنکور در کنار شما خواهیم بود.
        <br />
        <span className="text-emerald-600">یک تماس با تحول آموزشی شما فاصله دارد.</span>
      </>
    ),
    finalHighlightColor: 'text-emerald-800',
    eventLabel: 'تماس برای مشاوره تلفنی کشوری - دکتر حسینی',
  },

  qom: {
    backgroundGradient: 'from-amber-100 via-emerald-50 to-amber-50',
    radialGradientColor: 'rgba(245,158,11,0.15)',
    borderColor: 'border-amber-400',
    eitaaTitle: 'به جمع دانش‌آموزان موفق قم بپیوندید!',
    eitaaSubtitle: 'برای مشاهده نتایج درخشان قبولی‌های قم و نکات مشاوره‌ای روزانه، در کانال ایتای ما عضو شوید.',
    eitaaBorderColor: 'border-amber-400',
    eitaaHoverGradient: 'from-amber-400 to-amber-500',
    ctaPreTitle: 'تغییر سرنوشت کنکور شما از یک جلسه حضوری شروع می‌شود!',
    ctaHighlight: (
      <>
        بهترین{' '}
        <span className="text-amber-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold">
          مشاوره حضوری در قم
        </span>{' '}
        با برنامه‌ریزی شخصی‌سازی شده برای هر دانش‌آموز!
      </>
    ),
    ctaOffer: (
      <>
        رزرو اولین جلسه{' '}
        <span className="text-emerald-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">رایگان</span>{' '}
        است! (ظرفیت محدود)
      </>
    ),
    ctaButtonEmoji: '📞',
    ctaButtonText: (
      <>
        رزرو <span className="text-amber-100">مشاوره حضوری در قم</span>
      </>
    ),
    ctaButtonClass: 'bg-amber-600 hover:bg-amber-700',
    ctaSecondaryText: 'ارتباط مستقیم در ایتا',
    finalMessage: (
      <>
        موفقیت در کنکور اتفاقی نیست، بلکه نتیجه یک انتخاب درست است.
        <br />
        <span className="text-amber-600">همین حالا با مشاور برتر قم تماس بگیرید و اولین قدم را محکم بردارید!</span>
      </>
    ),
    finalHighlightColor: 'text-gray-800',
    eventLabel: 'تماس برای مشاوره حضوری قم - دکتر حسینی',
  },

  qomTeaching: {
    backgroundGradient: 'from-blue-100 via-indigo-50 to-emerald-100',
    radialGradientColor: 'rgba(37,99,235,0.1)',
    borderColor: 'border-blue-400',
    eitaaTitle: 'یادگیری فیزیک و شیمی با دکتر حسینی',
    eitaaSubtitle: 'برای مشاهده نمونه تدریس‌ها و نکات تستی و تشریحی فیزیک و شیمی، به کانال ایتای ما ملحق شوید!',
    eitaaBorderColor: 'border-blue-400',
    eitaaHoverGradient: 'from-blue-400 to-blue-500',
    ctaPreTitle: 'تغییر در سطح درسی شما از همین جلسه اول شروع می‌شود!',
    ctaHighlight: (
      <>
        تدریس حرفه‌ای{' '}
        <span className="text-blue-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold">
          فیزیک و شیمی در قم
        </span>{' '}
        با متدی که مفاهیم را برایتان شیرین می‌کند!
      </>
    ),
    ctaOffer: (
      <>
        جلسه اول برای ارزیابی سطح و شروع طوفانی{' '}
        <span className="text-emerald-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">تخفیف ویژه</span>{' '}
        دارد!
      </>
    ),
    ctaButtonEmoji: '📞',
    ctaButtonText: (
      <>
        رزرو <span className="text-blue-100">جلسه تدریس در قم</span>
      </>
    ),
    ctaButtonClass: 'bg-blue-600 hover:bg-blue-700',
    ctaSecondaryText: 'پیام در ایتا (دکتر حسینی)',
    finalMessage: (
      <>
        نمره ۲۰ نهایی و بالاترین درصد کنکور دور از دسترس نیست.
        <br />
        <span className="text-blue-600">همین حالا با مدرس برتر فیزیک و شیمی قم تماس بگیرید و آینده درسی خود را بسازید!</span>
      </>
    ),
    finalHighlightColor: 'text-blue-800',
    eventLabel: 'تماس برای تدریس فیزیک و شیمی - دکتر حسینی',
  },
  entekhabReshte: {
    backgroundGradient: 'from-emerald-100 via-amber-50 to-emerald-100',
    radialGradientColor: 'rgba(16,185,129,0.15)',
    borderColor: 'border-emerald-300',
    eitaaTitle: 'انتخاب رشته موفق با دکتر حسینی',
    eitaaSubtitle: 'برای دیدن نمونه چیدمان‌های قبولی و نکات انتخاب رشته، کانال ایتای راه سفید را دنبال کنید!',
    eitaaBorderColor: 'border-emerald-400',
    eitaaHoverGradient: 'from-emerald-400 to-emerald-500',
    ctaPreTitle: 'یک انتخاب رشته درست، آینده‌ای متفاوت می‌سازد!',
    ctaHighlight: (
      <>
        ما با <strong className="text-emerald-600">مشاوره تخصصی انتخاب رشته</strong>{' '}
        دانش‌آموزان زیادی را به رشته دلخواهشان رسانده‌ایم.
      </>
    ),
    ctaOffer: (
      <>
        <strong>جلسه اول مشاوره انتخاب رشته کاملاً رایگان است</strong> — همین حالا تماس بگیرید!
      </>
    ),
    ctaButtonEmoji: '🎯',
    ctaButtonText: 'مشاوره انتخاب رشته رایگان',
    ctaButtonClass: 'bg-emerald-600 hover:bg-emerald-700',
    ctaSecondaryText: 'یا کانال ایتای ما را دنبال کنید',
    finalMessage: (
      <>
        آینده تو با یک <strong className="text-emerald-600">انتخاب درست</strong>{' '}
        رقم می‌خورد — همین امروز شروع کن!
      </>
    ),
    finalHighlightColor: 'text-emerald-700',
    eventLabel: 'entekhab-reshte - phone',
  },
};

// ============================================================================
// Sub-components
// ============================================================================

interface EitaaButtonProps {
  borderColor: string;
  hoverGradient: string;
}

const EitaaButton = memo(function EitaaButton({ borderColor, hoverGradient }: EitaaButtonProps) {
  return (
    <Link
      className={`group relative size-20 md:size-24 rounded-full bg-white overflow-clip border-4 ${borderColor} shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 animate-[pulse-glow_3s_ease-in-out_infinite]`}
      title="لینک ایتا"
      target="_blank"
      href="https://eitaa.com/rah_sefid"
    >
      <div className={`absolute inset-0 bg-linear-to-br ${hoverGradient} opacity-0 group-hover:opacity-20 transition-opacity`} />
      <Image
        alt="لینک ایتای دکتر حسینی"
        src={eitaaImage}
        className="p-2"
        width={96}
        height={96}
        sizes="(max-width: 768px) 80px, 96px"
      />
    </Link>
  );
});

interface CTAButtonProps {
  buttonClass: string;
  buttonEmoji: string;
  buttonText: ReactNode;
  eventLabel: string;
}

// CTAButton is now imported from ./cta-button (Client Component).
// The inline definition has been removed; the parent CTA is a Server Component.

interface SecondaryButtonProps {
  text: string;
  borderColor: string;
  textColor: string;
  hoverBg: string;
}

const SecondaryButton = memo(function SecondaryButton({ text, borderColor, textColor, hoverBg }: SecondaryButtonProps) {
  return (
    <Link
      href="https://eitaa.com/rah_sefid"
      target="_blank"
      className={`${textColor} font-bold border-2 ${borderColor} rounded-full text-base sm:text-lg md:text-xl lg:text-2xl px-6 sm:px-8 py-3 sm:py-4 mt-2 ${hoverBg} transition-colors`}
    >
      {text}
    </Link>
  );
});

// ============================================================================
// Main Component
// ============================================================================

interface CTAProps {
  /** HTML id attribute for the container */
  id?: string;
  /** Display mode - determines content and styling */
  mode?: CTAMode;
}

export default function CTA({ id = 'contact-cta', mode = 'home' }: CTAProps) {
  const content = MODE_CONTENT[mode];

  // FIX AUD-047 (P2): removed useCallback - the click handler is now
  // inside the CTAButton client component (./cta-button.tsx).

  return (
    <ZoomIn>
      <FadeIn>
        <section id={id} className="relative overflow-hidden">
          {/* Animated gradient background */}
          <div className={`absolute inset-0 bg-gradient-to-br ${content.backgroundGradient}`} />
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,var(--tw-radial-color),transparent_70%)] animate-pulse"
            style={{ '--tw-radial-color': content.radialGradientColor } as React.CSSProperties}
          />

          <div className={`relative z-10 flex flex-col border-y-4 ${content.borderColor} py-16 md:py-24 gap-12 md:gap-16 px-4 md:px-8`}>
            {/* Eitaa Channel Section */}
            <div className="flex flex-col justify-center items-center gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
                  {content.eitaaTitle}
                </h3>
                <p className="text-base sm:text-lg md:text-xl text-gray-700">
                  {content.eitaaSubtitle}
                </p>
              </div>
              <EitaaButton
                borderColor={content.eitaaBorderColor}
                hoverGradient={content.eitaaHoverGradient}
              />
            </div>

            {/* CTA Section */}
            <div className="flex-col text-lg sm:text-xl md:text-2xl lg:text-3xl items-center flex gap-6 max-w-3xl mx-auto text-center">
              <div className="space-y-4">
                <p className="font-semibold text-gray-800 text-base sm:text-lg md:text-xl">
                  {content.ctaPreTitle}
                </p>
                <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed">
                  {content.ctaHighlight}
                </p>
                <p className="text-gray-700 text-base sm:text-lg md:text-xl bg-gray-50/50 p-4 rounded-2xl border border-gray-200">
                  {content.ctaOffer}
                </p>
              </div>

              <CTAButton
                buttonClass={content.ctaButtonClass}
                buttonEmoji={content.ctaButtonEmoji}
                buttonText={content.ctaButtonText}
                eventLabel={content.eventLabel}
              />

              <SecondaryButton
                text={content.ctaSecondaryText}
                borderColor={content.ctaButtonClass.split(' ')[0].replace('bg-', 'border-').replace('-600', '-600')}
                textColor={content.ctaButtonClass.split(' ')[0].replace('bg-', 'text-').replace('-600', '-700')}
                hoverBg={content.ctaButtonClass.split(' ')[0].replace('bg-', 'hover:bg-').replace('-600', '-50')}
              />
            </div>

            {/* Final Message */}
            <div className="text-center max-w-4xl mx-auto">
              <h2 className={`text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold ${content.finalHighlightColor} leading-relaxed`}>
                {content.finalMessage}
              </h2>
            </div>
          </div>
        </section>
      </FadeIn>
    </ZoomIn>
  );
}
