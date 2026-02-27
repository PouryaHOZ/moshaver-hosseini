'use client';

import { FadeIn, ZoomIn } from '../scroll-effector';
import Image from 'next/image';
import { BeakerIcon, CalculatorIcon, UsersIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { memo, type ReactNode, type ComponentType, type SVGProps } from 'react';

// ============================================================================
// Types
// ============================================================================

export type WhatDoWeDoMode = 'online' | 'qom' | 'qomTeaching';

interface ServiceCard {
  icon: string;
  iconBg: string;
  title: string;
  description: ReactNode;
  hoverColor: string;
  specialCard?: boolean;
  link?: string;
  linkText?: string;
}

interface TeachingService {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

interface ModeContent {
  title: string;
  subtitle: string;
  gradientLine: string;
  backgroundClass: string;
  services: ServiceCard[];
  // For qomTeaching mode
  useTeachingLayout?: boolean;
  teachingServices?: TeachingService[];
}

// ============================================================================
// Mode Configurations
// ============================================================================

const MODE_CONTENT: Record<WhatDoWeDoMode, ModeContent> = {
  online: {
    title: 'خدمات مشاوره کنکور برای سراسر کشور',
    subtitle: 'ارائه حرفه‌ای‌ترین خدمات برنامه‌ریزی شخصی و مشاوره تحصیلی آنلاین و تلفنی برای تمام دانش‌آموزان ایران که به دنبال رتبه‌های برتر هستند.',
    gradientLine: 'from-amber-500 to-emerald-500',
    backgroundClass: 'bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-indigo-200 via-red-200 to-yellow-100',
    services: [
      {
        icon: '/icons/man-to-consult.svg',
        iconBg: 'bg-amber-200',
        title: 'مشاوره جامع کنکور و هدایت تحصیلی (تجربی و ریاضی)',
        description: (
          <>
            با <span className="text-emerald-600 font-semibold">تجربه و دقت بالا</span>، دکتر حسینی شما را به صورت{' '}
            <span className="border-b-2 border-emerald-500 font-semibold">کاملا حرفه ای و تخصصی</span>{' '}
            مشاوره و راهنمایی می‌کند تا{' '}
            <span className="font-bold text-sky-600">بهترین عملکرد را داشته و به بهترین رتبه ممکن در کنکور</span> برسید.
          </>
        ),
        hoverColor: 'group-hover:text-amber-600 active:text-amber-600',
      },
      {
        icon: '/icons/step-up-male.svg',
        iconBg: 'bg-emerald-200',
        title: 'برنامه ریزی کنکور و گزارش کار مستمر',
        description: (
          <>
            برای <span className="text-amber-600 font-semibold">برنامه ریزی هفتگی</span> و{' '}
            <span className="text-emerald-600 font-semibold">گزارش کار منظم</span>، روندتان را{' '}
            <span className="bg-amber-400 px-2 py-0.5 rounded text-white font-semibold">دقیق</span> بررسی می‌کنیم تا با{' '}
            <span className="text-sky-600 font-semibold">اطمینان</span> به سوی{' '}
            <span className="text-xl text-red-500 font-bold">موفقیت</span> گام بردارید!
          </>
        ),
        hoverColor: 'group-hover:text-emerald-600 active:text-emerald-600',
      },
      {
        icon: '/icons/test-exam.svg',
        iconBg: 'bg-red-200',
        title: 'آموزش جامع روش های تستی و تشریحی کنکور',
        description: (
          <>
            راه رسیدن به <span className="text-amber-600 text-lg sm:text-xl md:text-2xl font-bold">نمره 20 نهایی</span> و{' '}
            <span className="text-red-500 text-lg sm:text-xl md:text-2xl font-bold">درصد 100 کنکور</span> را می‌آموزیم تا موفقیتتان تضمین شود!
          </>
        ),
        hoverColor: 'group-hover:text-red-600 active:text-red-600',
      },
      {
        icon: '/icons/book-gift.svg',
        iconBg: 'bg-yellow-200',
        title: 'معرفی بهترین منابع تستی و تشریحی کنکور',
        description: (
          <>
            <span className="text-yellow-600 font-semibold">بهترین و مناسب ترین</span> منابع را معرفی می‌کنیم تا متناسب با سطحتان{' '}
            <span className="text-emerald-600 font-semibold">بهترین عملکرد</span> را در کنکور داشته باشید!
          </>
        ),
        hoverColor: 'group-hover:text-yellow-600 active:text-yellow-600',
      },
      {
        icon: '/icons/fire-run.svg',
        iconBg: 'bg-purple-200',
        title: 'آموزش روش های تمرکز، افزایش انگیزه و مدیریت استرس کنکور',
        description: (
          <>
            تکنیک های مقابله با <span className="text-red-500 text-base sm:text-lg md:text-xl font-semibold">استرس و اضطراب</span> و{' '}
            <span className="text-emerald-600 text-base sm:text-lg md:text-xl font-semibold">افزایش تمرکز</span> را می‌آموزیم و با مشاوره‌های{' '}
            <span className="text-sky-600 text-base sm:text-lg md:text-xl font-semibold">انگیزشی</span>، بازدهی شما را{' '}
            <span className="text-emerald-600 text-lg sm:text-xl md:text-2xl font-bold">حداکثر</span> می‌کنیم!
          </>
        ),
        hoverColor: 'group-hover:text-purple-600 active:text-purple-600',
      },
    ],
  },

  qom: {
    title: 'خدمات مشاوره کنکور و تدریس در قم',
    subtitle: 'با کیفیت ترین خدمات مشاوره تحصیلی و آموزش دروس اختصاصی در شهر قم',
    gradientLine: 'from-amber-500 to-emerald-500',
    backgroundClass: 'bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-indigo-200 via-red-200 to-yellow-100',
    services: [
      {
        icon: '/icons/man-to-consult.svg',
        iconBg: 'bg-amber-200',
        title: 'مشاوره جامع کنکور و هدایت تحصیلی در قم (تجربی و ریاضی)',
        description: (
          <>
            با <span className="text-emerald-600 font-semibold">تجربه و دقت بالا</span>، دکتر حسینی شما را به صورت{' '}
            <span className="border-b-2 border-emerald-500 font-semibold">کاملا حرفه ای و تخصصی</span> و همچنین{' '}
            <span className="bg-amber-400 px-2 py-0.5 rounded text-white font-semibold">حضوری در قم</span>{' '}
            مشاوره و راهنمایی می‌کند تا{' '}
            <span className="font-bold text-sky-600">بهترین عملکرد را داشته و به بهترین رتبه ممکن در کنکور</span> برسید.
          </>
        ),
        hoverColor: 'group-hover:text-amber-600 active:text-amber-600',
      },
      {
        icon: '/icons/step-up-male.svg',
        iconBg: 'bg-emerald-200',
        title: 'برنامه ریزی کنکور و گزارش کار مستمر در قم',
        description: (
          <>
            برای <span className="text-amber-600 font-semibold">برنامه ریزی هفتگی</span> و{' '}
            <span className="text-emerald-600 font-semibold">گزارش کار منظم</span> در قم، روندتان را{' '}
            <span className="bg-amber-400 px-2 py-0.5 rounded text-white font-semibold">دقیق</span> بررسی می‌کنیم تا با{' '}
            <span className="text-sky-600 font-semibold">اطمینان</span> به سوی{' '}
            <span className="text-xl text-red-500 font-bold">موفقیت</span> گام بردارید!
          </>
        ),
        hoverColor: 'group-hover:text-emerald-600 active:text-emerald-600',
      },
      {
        icon: '/icons/test-exam.svg',
        iconBg: 'bg-red-200',
        title: 'آموزش جامع روش های تستی و تشریحی کنکور',
        description: (
          <>
            راه رسیدن به <span className="text-amber-600 text-lg sm:text-xl md:text-2xl font-bold">نمره 20 نهایی</span> و{' '}
            <span className="text-red-500 text-lg sm:text-xl md:text-2xl font-bold">درصد 100 کنکور</span> را می‌آموزیم تا موفقیتتان تضمین شود!
          </>
        ),
        hoverColor: 'group-hover:text-red-600 active:text-red-600',
      },
      {
        icon: '/icons/book-gift.svg',
        iconBg: 'bg-yellow-200',
        title: 'معرفی بهترین منابع تستی و تشریحی کنکور',
        description: (
          <>
            <span className="text-yellow-600 font-semibold">بهترین و مناسب ترین</span> منابع را معرفی می‌کنیم تا متناسب با سطحتان{' '}
            <span className="text-emerald-600 font-semibold">بهترین عملکرد</span> را در کنکور داشته باشید!
          </>
        ),
        hoverColor: 'group-hover:text-yellow-600 active:text-yellow-600',
      },
      {
        icon: '/icons/teacher-male-giving-a-lesson.svg',
        iconBg: 'bg-blue-200',
        title: 'تدریس تخصصی فیزیک و شیمی در قم',
        description: (
          <>
            آموزش دروس <span className="px-2 py-1 bg-blue-600 rounded text-white font-semibold text-sm sm:text-base">فیزیک و شیمی</span>{' '}
            به صورت <span className="text-blue-700 text-base sm:text-lg md:text-xl font-bold">حضوری در قم</span>{' '}
            برای مقاطع دهم، یازدهم، دوازدهم و کنکوری‌ها. با متد نوین{' '}
            <span className="text-sky-600 text-base sm:text-lg md:text-xl font-semibold">تستی و تشریحی</span>
          </>
        ),
        hoverColor: 'group-hover:text-blue-600 active:text-blue-600',
        specialCard: true,
        link: '/qom/teaching',
        linkText: 'جزئیات بیشتر و رزرو کلاس',
      },
      {
        icon: '/icons/fire-run.svg',
        iconBg: 'bg-purple-200',
        title: 'آموزش روش های تمرکز، افزایش انگیزه و مدیریت استرس کنکور',
        description: (
          <>
            تکنیک های مقابله با <span className="text-red-500 text-base sm:text-lg md:text-xl font-semibold">استرس و اضطراب</span> و{' '}
            <span className="text-emerald-600 text-base sm:text-lg md:text-xl font-semibold">افزایش تمرکز</span> را می‌آموزیم و با مشاوره‌های{' '}
            <span className="text-sky-600 text-base sm:text-lg md:text-xl font-semibold">انگیزشی</span>، بازدهی شما را{' '}
            <span className="text-emerald-600 text-lg sm:text-xl md:text-2xl font-bold">حداکثر</span> می‌کنیم!
          </>
        ),
        hoverColor: 'group-hover:text-purple-600 active:text-purple-600',
      },
    ],
  },

  qomTeaching: {
    title: 'خدمات تدریس فیزیک و شیمی در قم (خصوصی و گروهی)',
    subtitle: 'آموزش حرفه‌ای و مفهومی دروس اختصاصی برای امتحانات نهایی و کنکور در شهر قم',
    gradientLine: 'from-blue-500 to-amber-500',
    backgroundClass: 'bg-gradient-to-br from-blue-100 via-emerald-50 to-amber-100',
    services: [],
    useTeachingLayout: true,
    teachingServices: [
      {
        icon: BeakerIcon,
        title: 'تدریس فیزیک کنکور',
        description: 'آموزش مفهومی و تستی فیزیک ویژه کنکور سراسری، همراه با ارائه جزوه و حل تمرینات متنوع برای تمام سطوح.',
      },
      {
        icon: CalculatorIcon,
        title: 'تدریس شیمی کنکور',
        description: 'آموزش کامل شیمی کنکور با جدیدترین متدهای آموزشی، بررسی سوالات پرتکرار و رفع اشکال تشریحی و تستی.',
      },
      {
        icon: UsersIcon,
        title: 'کلاس خصوصی یا گروهی در آموزشگاه',
        description: 'امکان برگزاری کلاس به صورت خصوصی (تک نفره) یا گروهی در موسسات معتبر آموزشی قم و همچنین آموزش در منزل.',
      },
    ],
  },
};

// ============================================================================
// Sub-components
// ============================================================================

interface ServiceCardProps {
  service: ServiceCard;
}

const ServiceCard = memo(function ServiceCard({ service }: ServiceCardProps) {
  const cardClass = service.specialCard
    ? 'card-modern p-6 md:p-8 group h-full border-2 border-blue-200 bg-blue-50/30 hover:bg-blue-50 transition-colors shadow-lg hover:shadow-2xl'
    : 'card-modern p-6 md:p-8 group h-full';

  return (
    <div className={cardClass}>
      <div className="flex gap-5 flex-col items-center">
        <div className="relative">
          <div className={`absolute inset-0 ${service.iconBg} rounded-full blur-xl opacity-50 group-hover:opacity-75 active:opacity-75 transition-opacity`} />
          <Image
            quality={75}
            className="size-32 md:size-36 relative z-10 group-hover:scale-110 active:scale-110 transition-transform duration-300"
            src={service.icon}
            alt={service.title}
            width={144}
            height={144}
            sizes="(max-width: 768px) 128px, 144px"
          />
        </div>
        <h3 className={`text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 ${service.hoverColor} transition-colors`}>
          {service.title}
        </h3>
        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
          {service.description}
        </p>
        {service.link && service.linkText && (
          <Link
            href={service.link}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-full font-bold shadow-md hover:bg-blue-700 hover:scale-105 transition-all"
          >
            {service.linkText}
          </Link>
        )}
      </div>
    </div>
  );
});

interface TeachingServiceCardProps {
  service: TeachingService;
}

const TeachingServiceCard = memo(function TeachingServiceCard({ service }: TeachingServiceCardProps) {
  const Icon = service.icon;
  return (
    <div className="card-modern p-8 flex flex-col items-center gap-5 group bg-white/80 hover:bg-white transition-all rounded-xl shadow-lg max-w-md w-full border border-emerald-100">
      <div className="mb-2">
        <Icon className="w-16 h-16 text-blue-500 group-hover:text-amber-500 transition-colors" />
      </div>
      <h3 className="text-xl md:text-2xl font-bold text-gray-800 group-hover:text-blue-600 mb-2">
        {service.title}
      </h3>
      <p className="text-base md:text-lg text-gray-700 text-center leading-relaxed">
        {service.description}
      </p>
    </div>
  );
});

// Background blobs (static, no re-render)
const BackgroundBlobs = memo(function BackgroundBlobs() {
  return (
    <>
      <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000" />
      <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-sky-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000" />
    </>
  );
});

// ============================================================================
// Main Component
// ============================================================================

interface WhatDoWeDoProps {
  /** HTML id attribute for the container */
  id?: string;
  /** Display mode - determines content and styling */
  mode?: WhatDoWeDoMode;
}

export default function WhatDoWeDo({ id = 'services', mode = 'online' }: WhatDoWeDoProps) {
  const content = MODE_CONTENT[mode];

  // Teaching layout (qomTeaching mode)
  if (content.useTeachingLayout && content.teachingServices) {
    return (
      <ZoomIn>
        <section id={id} className={`relative flex px-2 flex-col leading-loose gap-16 ${content.backgroundClass} py-16 md:py-24 shadow-2xl overflow-hidden border-b-4 border-amber-200`}>
          <FadeIn>
            <div className="text-center mb-12 relative z-10">
              <h2 className="font-bold text-gray-800 text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4">
                {content.title}
              </h2>
              <div className={`w-24 h-1 bg-gradient-to-r ${content.gradientLine} mx-auto rounded-full`} />
              <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4">
                {content.subtitle}
              </p>
            </div>
          </FadeIn>
          <div className="flex gap-8 flex-wrap items-center justify-center max-w-6xl mx-auto px-4">
            {content.teachingServices.map((service) => (
              <FadeIn key={service.title}>
                <TeachingServiceCard service={service} />
              </FadeIn>
            ))}
          </div>
        </section>
      </ZoomIn>
    );
  }

  // Standard layout (online and qom modes)
  // Split services into rows for layout
  const firstRow = content.services.slice(0, 2);
  const middleCard = content.services[2];
  const fourthRow = content.services.slice(3, 5);
  const lastCard = content.services[5];

  return (
    <ZoomIn>
      <section id={id} className={`relative flex px-2 flex-col leading-loose gap-16 ${content.backgroundClass} py-16 md:py-24 shadow-2xl overflow-hidden border-b-4 border-amber-200`}>
        <BackgroundBlobs />

        {/* Header */}
        <FadeIn>
          <div className="text-center mb-12 relative z-10">
            <h2 className="font-bold text-gray-800 text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4">
              {content.title}
            </h2>
            <div className={`w-24 h-1 bg-linear-to-r ${content.gradientLine} mx-auto rounded-full`} />
            <p className="text-gray-700 font-medium text-base sm:text-lg md:text-xl mt-4 leading-relaxed max-w-3xl mx-auto">
              {content.subtitle}
            </p>
          </div>
        </FadeIn>

        {/* First Row - 2 cards */}
        <div className="flex gap-6 flex-wrap items-center justify-center max-w-7xl mx-auto">
          {firstRow.map((service) => (
            <div key={service.title} className="flex flex-col md:flex-1 gap-12">
              <FadeIn>
                <ServiceCard service={service} />
              </FadeIn>
            </div>
          ))}
        </div>

        {/* Middle Card - Centered */}
        {middleCard && (
          <div className="flex flex-col gap-12 flex-wrap justify-evenly w-full">
            <FadeIn>
              <div className="card-modern p-6 md:p-8 group max-w-2xl mx-auto">
                <div className="flex gap-5 flex-col items-center">
                  <div className="relative">
                    <div className={`absolute inset-0 ${middleCard.iconBg} rounded-full blur-xl opacity-50 group-hover:opacity-75 active:opacity-75 transition-opacity`} />
                    <Image
                      quality={75}
                      className="size-32 md:size-36 relative z-10 group-hover:scale-110 active:scale-110 transition-transform duration-300"
                      src={middleCard.icon}
                      alt={middleCard.title}
                      width={144}
                      height={144}
                      sizes="(max-width: 768px) 128px, 144px"
                    />
                  </div>
                  <h3 className={`text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 ${middleCard.hoverColor} transition-colors`}>
                    {middleCard.title}
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                    {middleCard.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        )}

        {/* Fourth Row - 2 cards */}
        <div className="flex gap-6 flex-wrap items-center justify-center w-full">
          {fourthRow.map((service) => (
            <div key={service.title} className="flex flex-col md:flex-1 gap-12">
              <FadeIn>
                <ServiceCard service={service} />
              </FadeIn>
            </div>
          ))}
        </div>

        {/* Last Card - Centered (only for qom mode) */}
        {lastCard && (
          <div className="flex flex-col gap-12 flex-wrap justify-evenly w-full">
            <FadeIn>
              <div className="card-modern p-6 md:p-8 group max-w-2xl mx-auto">
                <div className="flex gap-5 flex-col items-center">
                  <div className="relative">
                    <div className={`absolute inset-0 ${lastCard.iconBg} rounded-full blur-xl opacity-50 group-hover:opacity-75 active:opacity-75 transition-opacity`} />
                    <Image
                      quality={75}
                      className="size-32 md:size-36 relative z-10 group-hover:scale-110 active:scale-110 transition-transform duration-300"
                      src={lastCard.icon}
                      alt={lastCard.title}
                      width={144}
                      height={144}
                      sizes="(max-width: 768px) 128px, 144px"
                    />
                  </div>
                  <h3 className={`text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 ${lastCard.hoverColor} transition-colors`}>
                    {lastCard.title}
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                    {lastCard.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        )}
      </section>
    </ZoomIn>
  );
}