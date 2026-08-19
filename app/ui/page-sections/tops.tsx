'use client';

import { UserCircleIcon, ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from 'react';
import { memo, useState, useCallback } from 'react';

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
  readonly category?: string;
}

interface StudentCategory {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly students: readonly Student[];
  readonly initialVisible?: number;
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
// Student Data by Category
// ============================================================================

// تجربی (Experimental Sciences) - Displayed at top, all visible
const TAJROBI_STUDENTS: readonly Student[] = [
  { name: 'آریان حدادی', avatar: UserCircleIcon, acceptance: 'پزشکی اهواز', category: 'tajrobi' },
  { name: 'محیا صادقی', avatar: UserCircleIcon, acceptance: 'دندانپزشکی قم', category: 'tajrobi' },
  { name: 'فاطمه طهماسبی', avatar: UserCircleIcon, acceptance: 'پزشکی شهید بهشتی تهران', category: 'tajrobi' },
  { name: 'آیدا قاسمی', avatar: UserCircleIcon, acceptance: 'داروسازی اصفهان', category: 'tajrobi' },
  { name: 'میترا ابوالحسنی', avatar: UserCircleIcon, acceptance: 'پزشکی اراک', category: 'tajrobi' },
  { name: 'امیرحسین یزدانی', avatar: UserCircleIcon, acceptance: 'دندانپزشکی شیراز', category: 'tajrobi' },
  { name: 'مهدی شاکری', avatar: UserCircleIcon, acceptance: 'دندانپزشکی اصفهان', category: 'tajrobi' },
  { name: 'فاطمه انصاری', avatar: UserCircleIcon, acceptance: 'پزشکی قزوین', category: 'tajrobi' },
  { name: 'محمد حیدری', avatar: UserCircleIcon, acceptance: 'پزشکی البرز', category: 'tajrobi' },
  { name: 'زهرا سالاری', avatar: UserCircleIcon, acceptance: 'داروسازی تهران', category: 'tajrobi' },
  // Older Acceptance
  { name: 'ریحانه محمدی', avatar: UserCircleIcon, acceptance: 'دندانپزشکی شیراز', category: 'tajrobi' },
  { name: 'سهیل سهیلی', avatar: UserCircleIcon, acceptance: 'دندانپزشکی سنندج', category: 'tajrobi' },
  { name: 'فاطمه رضایی', avatar: UserCircleIcon, acceptance: 'دندانپزشکی اراک', category: 'tajrobi' },
  { name: 'سید ارحام طباطبایی', avatar: UserCircleIcon, acceptance: 'دندانپزشکی رشت', category: 'tajrobi' },
  { name: 'زهرا مرادی', avatar: UserCircleIcon, acceptance: 'داروسازی آزاد تهران', category: 'tajrobi' },
  { name: 'محمدطاها رازقی', avatar: UserCircleIcon, acceptance: 'پزشکی بقیه الله تهران', category: 'tajrobi' },
  { name: 'ماهان بیغال', avatar: UserCircleIcon, acceptance: 'پزشکی ساری', category: 'tajrobi' },
  { name: 'علی نوروزی', avatar: UserCircleIcon, acceptance: 'پزشکی کرمان', category: 'tajrobi' },
  { name: 'آرمان رفیعی', avatar: UserCircleIcon, acceptance: 'پزشکی اراک', category: 'tajrobi' },
  { name: 'دینا شیرازی', avatar: UserCircleIcon, acceptance: 'هوشبری دانشگاه شهید بهشتی', category: 'tajrobi' },
  { name: 'محمد جمشیدی', avatar: UserCircleIcon, acceptance: 'پزشکی دانشگاه اراک', category: 'tajrobi' },
  { name: 'ساجده ملاحسینی', avatar: UserCircleIcon, acceptance: 'مهندسی شیمی دانشگاه قم', category: 'tajrobi' },
  { name: 'محمدجواد بزرگیان', avatar: UserCircleIcon, acceptance: 'مهندسی برق دانشگاه تهران', category: 'tajrobi' },
] as const;

// ریاضی (Mathematics) - Show more functionality
const RIYAZI_STUDENTS: readonly Student[] = [
  { name: 'محمد حسین مجیدیان', avatar: UserCircleIcon, acceptance: 'مهندسی کامپیوتر دانشگاه صنعتی شریف تهران', category: 'riyazi' },
  { name: 'سینا صالحی', avatar: UserCircleIcon, acceptance: 'مهندسی برق صنعتی شریف', category: 'riyazi' },
  { name: 'معصومه علیزاده', avatar: UserCircleIcon, acceptance: 'مهندسی کامپیوتر اصفهان', category: 'riyazi' },
] as const;

// انسانی (Humanities) - Show more functionality
const ENSANI_STUDENTS: readonly Student[] = [
  { name: 'مهدیه رضایی', avatar: UserCircleIcon, acceptance: 'روانشناسی دانشگاه تهران', category: 'ensani' },
  { name: 'فاطمه جابری', avatar: UserCircleIcon, acceptance: 'حقوق دانشگاه شهید بهشتی تهران', category: 'ensani' },
  { name: 'امیر رضا خادم', avatar: UserCircleIcon, acceptance: 'حقوق دانشگاه تهران', category: 'ensani' },
  { name: 'حسین یکتا نژاد', avatar: UserCircleIcon, acceptance: 'فرهنگیان تهران', category: 'ensani' },
] as const;

// Category configurations
const STUDENT_CATEGORIES: readonly StudentCategory[] = [
  {
    id: 'tajrobi',
    title: 'قبولی‌های رشته تجربی',
    subtitle: 'دانشجویان ممتاز در رشته‌های پزشکی، دندانپزشکی، داروسازی و علوم پایه',
    students: TAJROBI_STUDENTS,
    initialVisible: 7, // Show 7 initially, rest can be expanded
  },
  {
    id: 'riyazi',
    title: 'قبولی‌های رشته ریاضی',
    subtitle: 'دانشجویان ممتاز در رشته‌های مهندسی و علوم ریاضی',
    students: RIYAZI_STUDENTS,
    initialVisible: 1, // Show only 1 initially
  },
  {
    id: 'ensani',
    title: 'قبولی‌های رشته انسانی',
    subtitle: 'دانشجویان ممتاز در رشته‌های حقوق، روانشناسی و علوم انسانی',
    students: ENSANI_STUDENTS,
    initialVisible: 1, // Show only 1 initially
  },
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
// Expandable Category Section Component
// ============================================================================

interface CategorySectionProps {
  category: StudentCategory;
  theme: ModeTheme;
  isLastCategory: boolean;
}

function CategorySection({ category, theme, isLastCategory }: CategorySectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasMoreButton = category.initialVisible !== undefined && category.students.length > category.initialVisible!;
  const visibleCount = isExpanded ? category.students.length : (category.initialVisible ?? category.students.length);
  const visibleStudents = category.students.slice(0, visibleCount);
  const hiddenCount = category.students.length - visibleCount;

  const handleToggleExpand = useCallback(() => {
    setIsExpanded(prev => !prev);
  }, []);

  return (
    <div className={`w-full max-w-6xl mx-auto ${!isLastCategory ? 'mb-12 md:mb-16' : ''}`}>
      {/* Category Header */}
      <div className="text-center mb-8">
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3">
          {category.title}
        </h3>
        <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
          {category.subtitle}
        </p>
        <div className={`w-20 h-1 bg-linear-to-r ${theme.dividerGradient} mx-auto rounded-full mt-4`} />
      </div>

      {/* Students Grid */}
      <div className="flex flex-wrap items-center gap-6 md:gap-8 justify-center px-4">
        {visibleStudents.map((student) => (
          <TopElement
            key={`${category.id}-${student.name}`}
            student={student}
            theme={theme}
          />
        ))}
      </div>

      {/* Show More/Less Button */}
      {hasMoreButton && (
        <div className="flex justify-center mt-8">
          <button
            onClick={handleToggleExpand}
            className="
              group flex items-center gap-2 px-8 py-3
              bg-gradient-to-r from-emerald-500 to-teal-600
              hover:from-emerald-600 hover:to-teal-700
              text-white font-semibold rounded-full
              shadow-lg hover:shadow-xl
              transform hover:-translate-y-0.5
              transition-all duration-300
              focus:outline-none focus:ring-4 focus:ring-emerald-300
              active:translate-y-0
            "
            aria-expanded={isExpanded}
            aria-label={isExpanded ? `بستن لیست ${category.title}` : `نمایش تمام ${category.title}`}
          >
            <span className="text-sm sm:text-base">
              {isExpanded ? 'نمایش کمتر' : `نمایش بیشتر (${hiddenCount} نفر دیگر)`}
            </span>
            {isExpanded ? (
              <ChevronUpIcon className="size-5 group-hover:animate-bounce" />
            ) : (
              <ChevronDownIcon className="size-5 group-hover:animate-bounce" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}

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
  // Phase 3: Replaced external texture URL with CSS pattern to eliminate DNS lookup
  const textureClass = theme.showTexture
    ? //'bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[length:20px_20px]'
    '' : '';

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
      {/* Main Header */}
      <header className="text-center px-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">
          {theme.title}
        </h2>
        <div className={`w-24 h-1 bg-linear-to-r ${theme.dividerGradient} mx-auto rounded-full`} />
        <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4 max-w-3xl mx-auto leading-relaxed">
          {theme.description}
        </p>
      </header>

      {/* Category Sections */}
      {STUDENT_CATEGORIES.map((category, index) => (
        <CategorySection
          key={category.id}
          category={category}
          theme={theme}
          isLastCategory={index === STUDENT_CATEGORIES.length - 1}
        />
      ))}
    </section>
  );
}
