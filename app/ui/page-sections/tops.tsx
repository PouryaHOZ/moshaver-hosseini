'use client';

import { UserCircleIcon } from '@heroicons/react/24/outline';
import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from 'react';
import { memo } from 'react';

// ============================================================================
// Types
// ============================================================================

export type TopsMode = 'home' | 'online' | 'qom' | 'qomTeaching';

type AvatarIcon = ForwardRefExoticComponent<
  Omit<SVGProps<SVGSVGElement>, 'ref'> & { title?: string; titleId?: string }
> & RefAttributes<SVGSVGElement>;

interface Student {
  readonly name: string;
  readonly avatar: AvatarIcon;
  readonly acceptance: string;
}

interface ModeTheme {
  readonly title: string;
  readonly description: string;
  readonly containerBg: string;
  readonly borderClass: string;
  readonly cardHoverBg: string;
  readonly avatarRing: string;
  readonly nameHoverColor: string;
  readonly dividerGradient: string;
  readonly showTexture: boolean;
}

// ============================================================================
// Mode Themes Configuration
// ============================================================================

const MODE_THEMES: Record<TopsMode, ModeTheme> = {
  home: {
    title: 'مشاور خصوصی کنکور: تعدادی از قبولی‌های سراسر کشور - 1404',
    description: 'دانشجویان ممتاز ما از سراسر کشور و قبولی‌های درخشان با بهترین مشاور کنکور',
    containerBg: 'from-white to-emerald-50',
    borderClass: 'border-blue-200',
    cardHoverBg: 'from-amber-50 to-emerald-50',
    avatarRing: 'from-amber-400 to-emerald-500',
    nameHoverColor: 'group-hover:text-amber-600 active:text-amber-600',
    dividerGradient: 'from-amber-500 to-emerald-500',
    showTexture: true,
  },
  online: {
    title: 'نتایج درخشان دانش‌آموزان دکتر حسینی',
    description: 'دانشجویان ممتاز پزشکی و مهندسی در سراسر کشور که با استفاده از سیستم برنامه‌ریزی هوشمند و مشاوره تلفنی دکتر حسینی به موفقیت رسیدند.',
    containerBg: 'from-white to-emerald-50',
    borderClass: 'border-blue-200',
    cardHoverBg: 'from-amber-50 to-emerald-50',
    avatarRing: 'from-amber-400 to-emerald-500',
    nameHoverColor: 'group-hover:text-amber-600 active:text-amber-600',
    dividerGradient: 'from-amber-500 to-emerald-500',
    showTexture: true,
  },
  qom: {
    title: 'مشاور خصوصی کنکور در قم: تعدادی از قبولی‌های قم - 1404',
    description: 'دانشجویان ممتاز قمی و قبولی‌های درخشان با بهترین مشاور کنکور در قم',
    containerBg: 'from-white to-emerald-50',
    borderClass: 'border-blue-200',
    cardHoverBg: 'from-amber-50 to-emerald-50',
    avatarRing: 'from-amber-400 to-emerald-500',
    nameHoverColor: 'group-hover:text-amber-600 active:text-amber-600',
    dividerGradient: 'from-amber-500 to-emerald-500',
    showTexture: true,
  },
  qomTeaching: {
    title: 'نتایج درخشان کلاس‌های فیزیک و شیمی دکتر حسینی',
    description: 'برخی از دانش‌آموزان موفق که با شرکت در کلاس‌های تدریس فیزیک و شیمی به اهداف خود رسیدند',
    containerBg: 'from-white to-blue-50',
    borderClass: 'border-emerald-200',
    cardHoverBg: 'from-blue-50 to-amber-50',
    avatarRing: 'from-blue-400 to-amber-200',
    nameHoverColor: 'group-hover:text-blue-600 active:text-blue-600',
    dividerGradient: 'from-blue-500 to-amber-500',
    showTexture: false,
  },
} as const;

// ============================================================================
// Student Data
// ============================================================================

const STUDENTS: readonly Student[] = [
  { name: 'ریحانه محمدی', avatar: UserCircleIcon, acceptance: 'دندانپزشکی شیراز' },
  { name: 'سهیل سهیلی', avatar: UserCircleIcon, acceptance: 'دندانپزشکی سنندج' },
  { name: 'فاطمه رضایی', avatar: UserCircleIcon, acceptance: 'دندانپزشکی اراک' },
  { name: 'سید ارحام طباطبایی', avatar: UserCircleIcon, acceptance: 'دندانپزشکی رشت' },
  { name: 'زهرا مرادی', avatar: UserCircleIcon, acceptance: 'داروسازی آزاد تهران' },
  { name: 'محمدطاها رازقی', avatar: UserCircleIcon, acceptance: 'پزشکی بقیه الله تهران' },
  { name: 'ماهان بیغال', avatar: UserCircleIcon, acceptance: 'پزشکی ساری' },
  { name: 'علی نوروزی', avatar: UserCircleIcon, acceptance: 'پزشکی کرمان' },
  { name: 'آرمان رفیعی', avatar: UserCircleIcon, acceptance: 'پزشکی اراک' },
  { name: 'دینا شیرازی', avatar: UserCircleIcon, acceptance: 'هوشبری دانشگاه شهید بهشتی' },
  { name: 'محمد جمشیدی', avatar: UserCircleIcon, acceptance: 'پزشکی دانشگاه اراک' },
  { name: 'ساجده ملاحسینی', avatar: UserCircleIcon, acceptance: 'مهندسی شیمی دانشگاه قم' },
  { name: 'محمدجواد بزرگیان', avatar: UserCircleIcon, acceptance: 'مهندسی برق دانشگاه تهران' },
] as const;

// ============================================================================
// Sub-components
// ============================================================================

interface TopElementProps {
  student: Student;
  theme: ModeTheme;
}

const TopElement = memo(function TopElement({ student, theme }: TopElementProps) {
  const AvatarIcon = student.avatar;

  return (
    <div className="card-modern flex w-full md:w-80 justify-between items-center p-6 group hover:scale-105 transition-transform duration-300 relative overflow-hidden">
      {/* Hover background overlay */}
      <div
        className={`absolute inset-0 bg-linear-to-br ${theme.cardHoverBg} opacity-0 group-hover:opacity-100 active:opacity-100 transition-opacity duration-300`}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="flex flex-col flex-1 relative z-10">
        <h3 className={`text-lg sm:text-xl md:text-2xl font-bold text-center text-gray-800 ${theme.nameHoverColor} transition-colors`}>
          {student.name}
        </h3>
        <p className="text-sm sm:text-base md:text-lg text-gray-600 mt-1 font-medium">
          {student.acceptance}
        </p>
      </div>

      {/* Avatar */}
      <div className="relative z-10">
        <div className={`size-16 md:size-20 bg-linear-to-br ${theme.avatarRing} rounded-full p-1 group-hover:scale-110 active:scale-110 transition-transform duration-300`}>
          <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
            <AvatarIcon className="size-12 md:size-16 text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );
});

// ============================================================================
// Main Component
// ============================================================================

interface TopsProps {
  /** HTML id attribute for the container */
  id?: string;
  /** Display mode - determines title, colors, and styling */
  mode?: TopsMode;
}

export default function Tops({ id = 'success-stories', mode = 'home' }: TopsProps) {
  const theme = MODE_THEMES[mode];
  const textureClass = theme.showTexture
    ? 'bg-[url(\'https://www.transparenttextures.com/patterns/cubes.png\')]'
    : '';

  return (
    <section
      id={id}
      className={`
        flex flex-col pb-12 md:pb-16 items-center gap-12 md:gap-16
        bg-linear-to-tr ${theme.containerBg}
        py-16 md:py-20 shadow-2xl ${textureClass}
        border-b-4 ${theme.borderClass}
      `}
    >
      {/* Header */}
      <header className="text-center px-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">
          {theme.title}
        </h2>
        <div className={`w-24 h-1 bg-linear-to-r ${theme.dividerGradient} mx-auto rounded-full`} />
        <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4 max-w-3xl mx-auto leading-relaxed">
          {theme.description}
        </p>
      </header>

      {/* Students Grid */}
      <div className="flex flex-wrap items-center gap-6 md:gap-8 justify-center max-w-6xl mx-auto px-4">
        {STUDENTS.map((student) => (
          <TopElement
            key={student.name}
            student={student}
            theme={theme}
          />
        ))}
      </div>
    </section>
  );
}
