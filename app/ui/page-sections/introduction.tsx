'use client';

import wavingHandIcon from '@/public/icons/waving-hand.svg';
import { FadeIn, ZoomIn } from '../scroll-effector';
import Image from 'next/image';
import { AcademicCapIcon, TrophyIcon, StarIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';
import VideoIntroductionPlayer from '../video-introduction-player';
import { memo, useCallback, useMemo, type ReactNode } from 'react';

// ============================================================================
// Types
// ============================================================================

export type IntroductionMode = 'home' | 'online' | 'qom' | 'qomTeaching';

interface Badge {
  text: ReactNode;
  variant: 'emerald' | 'amber' | 'blue' | 'indigo' | 'green' | 'purple';
  boldText?: string;
  isLink?: boolean;
  href?: string;
}

interface TrustBadge {
  icon: typeof AcademicCapIcon;
  text: string;
  iconColor: string;
}

interface ModeContent {
  // Header
  showWavingHand: boolean;
  title: ReactNode;
  subtitle: ReactNode;

  // Media
  mediaType: 'video' | 'image';
  imageSrc?: string;
  imageAlt?: string;
  videoLabel: string;

  // Badges row 1
  badges1: Badge[];

  // Experience text
  experienceText: ReactNode;

  // Trust badges
  trustBadges: TrustBadge[];

  // CTA button
  ctaText?: string;
  ctaHref?: string;

  // Styling
  gradientFrom: string;
  radialGradientColor: string;
}

// ============================================================================
// Mode Configurations
// ============================================================================

const MODE_CONTENT: Record<IntroductionMode, ModeContent> = {
  home: {
    showWavingHand: true,
    title: (
      <>
        سلام! من <span className="text-gradient">دکتر حسینی</span> هستم
        <span className="block text-xl sm:text-2xl md:text-3xl mt-2">
          <strong className="text-emerald-600">دانشجوی رتبه برتر پزشکی</strong>{' '}
          <span className="text-gray-400 font-normal">و</span>{' '}
          <strong className="text-amber-600">مشاور تخصصی کنکور</strong>
        </span>
      </>
    ),
    subtitle: null,
    mediaType: 'video',
    videoLabel: 'ویدیو معرفی دکتر حسینی - مشاور کنکور',
    badges1: [
      { text: 'دانشجوی پزشکی', variant: 'emerald' },
      { text: 'دبیر رسمی آموزش و پرورش', variant: 'amber' },
      { text: 'مدرس فیزیک و شیمی', variant: 'blue' },
    ],
    experienceText: (
      <>
        با بیش از{' '}
        <ExperienceYears />
        {' '}سال سابقه درخشان در تربیت رتبه‌های برتر مدارس{' '}
        <strong className="text-blue-600">تیزهوشان</strong>،{' '}
        <strong className="text-purple-600">نمونه دولتی</strong> و{' '}
        <strong className="text-indigo-600">ماندگار</strong>،
        در کنار شما هستم تا{' '}
        <strong className="text-emerald-700 decoration-emerald-200 decoration-4 underline-offset-4">کاملاً اصولی</strong>{' '}
        مسیر موفقیت را با هم طی کنیم.
      </>
    ),
    trustBadges: [
      { icon: TrophyIcon, text: 'صدها قبولی پزشکی و مهندسی', iconColor: 'text-emerald-600' },
      { icon: AcademicCapIcon, text: 'متد برنامه‌ریزی اختصاصی', iconColor: 'text-blue-600' },
    ],
    ctaText: 'مشاهده خدمات و رزرو وقت',
    ctaHref: '#decision-section',
    gradientFrom: 'from-amber-50',
    radialGradientColor: 'rgba(245,158,11,0.1)',
  },

  online: {
    showWavingHand: true,
    title: (
      <>
        سلام! من <span className="text-gradient">دکتر حسینی</span> هستم
        <span className="block text-xl sm:text-2xl md:text-3xl mt-2 text-gray-700 font-extrabold">
          بهترین مشاور کنکور در سراسر کشور (تلفنی و آنلاین)
        </span>
      </>
    ),
    subtitle: null,
    mediaType: 'video',
    videoLabel: 'ویدیو معرفی دکتر حسینی - مشاور کنکور در سراسر کشور',
    badges1: [
      { text: 'مشاوره تلفنی کنکور از تمام ایران', variant: 'emerald' },
      { text: 'برنامه‌ریزی شخصی آنلاین در ایتا و تلگرام', variant: 'amber' },
      { text: 'دسترسی به رتبه برترها بدون محدودیت مکان', variant: 'blue' },
    ],
    experienceText: (
      <>
        با بیش از <ExperienceYears /> سال تجربه تدریس و مشاوره کنکور در:{' '}
        <ExperienceBadge text="تیزهوشان و نمونه دولتی تهران و قم" variant="amber" />
        <ExperienceBadge text="موسسات معتبر کنکوری تهران" variant="green" />
        <ExperienceBadge text="مدرسه ماندگار امام صادق قم و موسسات کنکوری قم" variant="blue" />
        <ExperienceBadge text="موسسه مشاوره کنکور راه سفید" variant="purple" />
        <span className="text-gray-500">و</span>{' '}
        <span className="text-amber-600 font-bold">ارائه بهترین مشاوره تخصصی کنکور با سوابق درخشان</span>
      </>
    ),
    trustBadges: [
      { icon: AcademicCapIcon, text: 'دبیر رسمی آموزش و پرورش', iconColor: 'text-amber-600' },
      { icon: TrophyIcon, text: 'مشاور موفق', iconColor: 'text-emerald-600' },
      { icon: StarIcon, text: 'مدرس تیزهوشان', iconColor: 'text-amber-500' },
    ],
    ctaText: 'خدمات مشاوره و تدریس دکتر حسینی را مشاهده کنید',
    ctaHref: '#services',
    gradientFrom: 'from-amber-50',
    radialGradientColor: 'rgba(245,158,11,0.1)',
  },

  qom: {
    showWavingHand: true,
    title: (
      <>
        سلام! من <span className="text-gradient">دکتر حسینی</span> هستم
        <span className="block text-xl sm:text-2xl md:text-3xl mt-2 text-gray-700">
          با افتخار: <strong>بهترین مشاور کنکور تجربی و ریاضی در قم</strong>
        </span>
      </>
    ),
    subtitle: null,
    mediaType: 'video',
    videoLabel: 'ویدیو معرفی دکتر حسینی - مشاور حضوری کنکور در قم',
    badges1: [
      { text: <><strong>دانشجوی پزشکی قم</strong> و مشاور فعال حضوری</>, variant: 'emerald' },
      { text: <><strong>مشاور موفق کنکور در قم</strong> (برنامه‌ریزی شخصی)</>, variant: 'amber' },
      { text: <><strong>مدرس فیزیک و شیمی</strong></>, variant: 'blue', isLink: true, href: '/qom/teaching' },
    ],
    experienceText: (
      <>
        با بیش از <ExperienceYears /> سال تجربه تدریس و{' '}
        <strong>مشاوره تخصصی کنکور</strong> در:{' '}
        <ExperienceBadge text="تیزهوشان و نمونه دولتی تهران و قم" variant="amber" />
        <ExperienceBadge text="مدرسه ماندگار امام صادق قم" variant="blue" bold />
        <ExperienceBadge text="موسسه مشاوره کنکور راه سفید در قم" variant="purple" bold />
      </>
    ),
    trustBadges: [
      { icon: AcademicCapIcon, text: 'دبیر رسمی آموزش و پرورش', iconColor: 'text-amber-600' },
      { icon: TrophyIcon, text: 'مشاور موفق', iconColor: 'text-emerald-600' },
      { icon: StarIcon, text: 'مدرس تیزهوشان', iconColor: 'text-amber-500' },
    ],
    ctaText: 'مشاهده خدمات مشاوره و تدریس',
    ctaHref: '#services',
    gradientFrom: 'from-amber-50',
    radialGradientColor: 'rgba(245,158,11,0.1)',
  },

  qomTeaching: {
    showWavingHand: false,
    title: (
      <>
        تدریس حرفه ای <strong>فیزیک و شیمی در قم</strong>
        <span className="block text-xl sm:text-2xl md:text-3xl mt-2 text-gray-700">
          با <strong>دکتر حسینی</strong>، مدرس رسمی آموزش و پرورش
        </span>
      </>
    ),
    subtitle: null,
    mediaType: 'image',
    imageSrc: '/img/teaching-physics-c.png',
    imageAlt: 'مدرس فیزیک و شیمی در قم',
    videoLabel: '',
    badges1: [
      { text: <><strong>مدرس رسمی آموزش و پرورش</strong></>, variant: 'blue' },
      { text: <>تدریس در مدرسه ماندگار <strong>امام صادق قم</strong></>, variant: 'indigo' },
      { text: <>تدریس در <strong>تیزهوشان تهران و قم</strong></>, variant: 'amber' },
      { text: 'تدریس در مدارس نمونه تهران و قم', variant: 'green' },
    ],
    experienceText: (
      <>
        بیش از <ExperienceYears /> سال سابقه موفق{' '}
        <strong>تدریس فیزیک و شیمی کنکور</strong>
      </>
    ),
    trustBadges: [
      { icon: AcademicCapIcon, text: 'مدرس رسمی آموزش و پرورش', iconColor: 'text-emerald-600' },
    ],
    ctaText: undefined,
    ctaHref: undefined,
    gradientFrom: 'from-blue-50',
    radialGradientColor: 'rgba(59,130,246,0.08)',
  },
};

// ============================================================================
// Helper Components
// ============================================================================

const badgeVariants: Record<Badge['variant'], string> = {
  emerald: 'bg-emerald-100 text-emerald-700',
  amber: 'bg-amber-100 text-amber-700',
  blue: 'bg-blue-100 text-blue-700',
  indigo: 'bg-indigo-100 text-indigo-700',
  green: 'bg-green-100 text-green-700',
  purple: 'bg-purple-100 text-purple-700',
};

function ExperienceYears() {
  const years = useMemo(() => new Date().getFullYear() - 2018, []);
  return (
    <span className="inline-flex items-center justify-center size-12 sm:size-14 md:size-16 lg:size-20 bg-linear-to-br from-emerald-500 to-emerald-600 text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold rounded-2xl shadow-lg">
      {years}
    </span>
  );
}

interface ExperienceBadgeProps {
  text: string;
  variant: Badge['variant'];
  bold?: boolean;
}

const experienceBadgeVariants: Record<Badge['variant'], string> = {
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  blue: 'bg-blue-500',
  indigo: 'bg-indigo-500',
  green: 'bg-green-500',
  purple: 'bg-purple-500',
};

function ExperienceBadge({ text, variant, bold }: ExperienceBadgeProps) {
  return (
    <span className={`inline-block px-3 py-1.5 ${experienceBadgeVariants[variant]} text-white rounded-full font-semibold text-sm sm:text-base md:text-lg ${bold ? 'shadow-md' : ''}`}>
      {bold ? <strong>{text}</strong> : text}
    </span>
  );
}

interface BadgeItemProps {
  badge: Badge;
}

const BadgeItem = memo(function BadgeItem({ badge }: BadgeItemProps) {
  const className = `inline-flex items-center gap-2 px-3 py-1.5 ${badgeVariants[badge.variant]} rounded-full font-semibold text-sm sm:text-base md:text-lg`;

  if (badge.isLink && badge.href) {
    return (
      <Link href={badge.href} className={`${className} hover:opacity-80 transition-opacity border border-current shadow-sm`}>
        {badge.text}
      </Link>
    );
  }

  return <span className={className}>{badge.text}</span>;
});

interface TrustBadgeItemProps {
  badge: TrustBadge;
}

const TrustBadgeItem = memo(function TrustBadgeItem({ badge }: TrustBadgeItemProps) {
  const Icon = badge.icon;
  return (
    <div className="trust-badge">
      <Icon className={`size-4 md:size-5 ${badge.iconColor}`} />
      <span className="text-xs sm:text-sm md:text-base font-semibold text-gray-700">{badge.text}</span>
    </div>
  );
});

// ============================================================================
// Contact Section (Shared)
// ============================================================================

interface ContactSectionProps {
  onCallClick: () => void;
  onSmsClick: () => void;
}

const ContactSection = memo(function ContactSection({ onCallClick, onSmsClick }: ContactSectionProps) {
  return (
    <div className="flex flex-col gap-2 mx-2">
      <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200">
        <span className="text-xl md:text-2xl font-bold text-gray-700">
          برای تماس و دریافت مشاوره بر شماره{' '}
          <a
            onClick={onCallClick}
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
          onClick={onSmsClick}
          href="sms:09931434970?body=نام%20و%20نام%20خانوادگی:%0A%20رشته%20تحصیلی:%0A%20پایه:%0A%20پیام%20را%20پر%20کنید%20و%20بفرستید.%20به%20زودی%20با%20شما%20تماس%20میگیریم!"
          className="text-xl md:text-2xl font-bold text-gray-700 block"
        >
          یا برای{' '}
          <span className="text-transparent bg-clip-text bg-linear-to-br from-emerald-400 to-emerald-600">
            ارسال پیامک
          </span>{' '}
          برای تماس مشاور کلیک کنید.
        </a>
      </div>
    </div>
  );
});

// ============================================================================
// Main Component
// ============================================================================

interface IntroductionProps {
  /** HTML id attribute for the container */
  id?: string;
  /** Display mode - determines content and styling */
  mode?: IntroductionMode;
}

export default function Introduction({ id = 'introduction', mode = 'home' }: IntroductionProps) {
  const content = MODE_CONTENT[mode];

  // Stable event handlers
  const handleCallClick = useCallback(() => {
    if (typeof window !== 'undefined' && 'gtag' in window) {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', 'click_phone', {
        event_category: 'contact',
        event_label: 'تماس با دکتر حسینی',
        event_url: window.location.href,
        event_pos: 'inline',
      });
    }
  }, []);

  const handleSmsClick = useCallback(() => {
    if (typeof window !== 'undefined' && 'gtag' in window) {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', 'click_sms', {
        event_category: 'contact',
        event_label: 'ارسال پیامک با دکتر حسینی',
        event_url: window.location.href,
        event_pos: 'inline',
      });
    }
  }, []);

  return (
    <ZoomIn>
      <FadeIn>
        <section id={id} className="pt-8 md:pt-12 relative overflow-hidden border-b-4 border-emerald-200">
          {/* Gradient Background */}
          <div className={`absolute inset-0 bg-linear-to-br ${content.gradientFrom} via-emerald-50 to-blue-50 opacity-80`} />
          <div className={`absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,${content.radialGradientColor},transparent_50%)]`} />

          <div className="relative z-10 md:flex md:flex-row-reverse items-center gap-8 px-4 md:px-8 py-12 md:py-16 max-w-7xl mx-auto">
            {/* Media Container */}
            <div className={'flex-1 relative ' + (content.mediaType === 'video' ? '' : 'flex items-center justify-center')}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                {content.mediaType === 'video' ? (
                  <>
                    <VideoIntroductionPlayer ariaLabel={content.videoLabel} />
                    <div className="absolute top-4 right-4 z-20 pointer-events-none">
                      <div className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-gray-800 pointer-events-auto">
                        معرفی دکتر حسینی
                      </div>
                    </div>
                  </>
                ) : (
                  content.imageSrc && (
                    <Image
                      src={content.imageSrc}
                      alt={content.imageAlt || ''}
                      width={400}
                      height={400}
                      className="object-cover"
                    />
                  )
                )}
              </div>
            </div>

            {/* Text Content */}
            <div className="flex flex-col gap-6 justify-center flex-1 mt-8 md:mt-0 text-center">
              {/* Header */}
              <div className="flex items-center gap-3 mb-2">
                {content.showWavingHand && (
                  <Image
                    src={wavingHandIcon}
                    alt="دکتر حسینی"
                    className="size-10 md:size-12 animate-[float_3s_ease-in-out_infinite]"
                    width={48}
                    height={48}
                    sizes="(max-width: 768px) 40px, 48px"
                  />
                )}
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                  {content.title}
                </h1>
              </div>

              {/* Contact Section */}
              <ContactSection onCallClick={handleCallClick} onSmsClick={handleSmsClick} />

              {/* Content Section */}
              <div className="space-y-4 md:space-y-5">
                {/* Badges Row 1 */}
                <div className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed flex flex-wrap items-center gap-2 md:gap-3 justify-center">
                  {content.badges1.map((badge, index) => (
                    <span key={index} className="flex items-center gap-2">
                      {index > 0 && <span className="text-gray-500 text-sm sm:text-base">|</span>}
                      <BadgeItem badge={badge} />
                    </span>
                  ))}
                </div>

                {/* Experience Text */}
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 leading-relaxed flex flex-wrap items-center gap-2 md:gap-3 justify-center">
                  {content.experienceText}
                </p>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-2 md:gap-3 mt-6 justify-center">
                {content.trustBadges.map((badge, index) => (
                  <TrustBadgeItem key={index} badge={badge} />
                ))}
              </div>

              {/* CTA Button */}
              {content.ctaText && content.ctaHref && (
                <Link
                  href={content.ctaHref}
                  className="mt-8 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-amber-600 hover:bg-amber-700 shadow-lg transition-all duration-300"
                >
                  {content.ctaText}
                </Link>
              )}
            </div>
          </div>
        </section>
      </FadeIn>
    </ZoomIn>
  );
}
