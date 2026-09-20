// FIX AUD-045 (P2): converted from 'use client' to Server Component.
// The expand/collapse state (useState) is now in the client
// CategorySection component (./tops-category-section.tsx). All static
// content (section header, category data, theme) is server-rendered.

import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from 'react';
import { UserCircleIcon } from '@heroicons/react/24/outline';
import CategorySection from './tops-category-section';
import { JsonLd } from '../json-ld';

// ============================================================================
// Types
// ============================================================================

export type TopsMode = 'home' | 'online' | 'qom' | 'qomTeaching' | 'entekhabReshte';

export type AvatarIcon = ForwardRefExoticComponent<
  Omit<SVGProps<SVGSVGElement>, 'ref'> & { title?: string; titleId?: string }
> & RefAttributes<SVGSVGElement>;

export interface Student {
  readonly name: string;
  readonly acceptance: string;
  readonly category?: string;
}

export interface StudentCategory {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly students: readonly Student[];
  readonly initialVisible?: number;
}

export interface ModeTheme {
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
  entekhabReshte: {
    title: 'قبولی‌های انتخاب رشته با دکتر حسینی - ۱۴۰۴',
    description: 'دانشجویانی که با مشاوره انتخاب رشته دکتر حسینی به رشته دلخواه رسیدند',
    containerBg: 'from-white to-emerald-50',
    borderClass: 'border-emerald-200',
    cardHoverBg: 'from-amber-50 to-emerald-50',
    avatarRing: 'from-amber-400 to-emerald-500',
    nameHoverColor: 'group-hover:text-emerald-600 active:text-emerald-600',
    dividerGradient: 'from-emerald-500 to-amber-500',
    showTexture: true,
  },
} as const;

// ============================================================================
// Student Data by Category
// ============================================================================

// تجربی (Experimental Sciences) - Displayed at top, all visible
const TAJROBI_STUDENTS: readonly Student[] = [
  { name: 'آریان حدادی', acceptance: 'پزشکی اهواز', category: 'tajrobi' },
  { name: 'محیا صادقی', acceptance: 'دندانپزشکی قم', category: 'tajrobi' },
  { name: 'فاطمه طهماسبی', acceptance: 'پزشکی شهید بهشتی تهران', category: 'tajrobi' },
  { name: 'آیدا قاسمی', acceptance: 'داروسازی اصفهان', category: 'tajrobi' },
  { name: 'میترا ابوالحسنی', acceptance: 'پزشکی اراک', category: 'tajrobi' },
  { name: 'امیرحسین یزدانی', acceptance: 'دندانپزشکی شیراز', category: 'tajrobi' },
  { name: 'مهدی شاکری', acceptance: 'دندانپزشکی اصفهان', category: 'tajrobi' },
  { name: 'فاطمه انصاری', acceptance: 'پزشکی قزوین', category: 'tajrobi' },
  { name: 'محمد حیدری', acceptance: 'پزشکی البرز', category: 'tajrobi' },
  { name: 'زهرا سالاری', acceptance: 'داروسازی تهران', category: 'tajrobi' },
  // Older Acceptance
  { name: 'ریحانه محمدی', acceptance: 'دندانپزشکی شیراز', category: 'tajrobi' },
  { name: 'سهیل سهیلی', acceptance: 'دندانپزشکی سنندج', category: 'tajrobi' },
  { name: 'فاطمه رضایی', acceptance: 'دندانپزشکی اراک', category: 'tajrobi' },
  { name: 'سید ارحام طباطبایی', acceptance: 'دندانپزشکی رشت', category: 'tajrobi' },
  { name: 'زهرا مرادی', acceptance: 'داروسازی آزاد تهران', category: 'tajrobi' },
  { name: 'محمدطاها رازقی', acceptance: 'پزشکی بقیه الله تهران', category: 'tajrobi' },
  { name: 'ماهان بیغال', acceptance: 'پزشکی ساری', category: 'tajrobi' },
  { name: 'علی نوروزی', acceptance: 'پزشکی کرمان', category: 'tajrobi' },
  { name: 'آرمان رفیعی', acceptance: 'پزشکی اراک', category: 'tajrobi' },
  { name: 'دینا شیرازی', acceptance: 'هوشبری دانشگاه شهید بهشتی', category: 'tajrobi' },
  { name: 'محمد جمشیدی', acceptance: 'پزشکی دانشگاه اراک', category: 'tajrobi' },
] as const;

// ریاضی (Mathematics) - Show more functionality
const RIYAZI_STUDENTS: readonly Student[] = [
  { name: 'محمد حسین مجیدیان', acceptance: 'مهندسی کامپیوتر دانشگاه صنعتی شریف تهران', category: 'riyazi' },
  { name: 'سینا صالحی', acceptance: 'مهندسی برق صنعتی شریف', category: 'riyazi' },
  { name: 'معصومه علیزاده', acceptance: 'مهندسی کامپیوتر اصفهان', category: 'riyazi' },
  { name: 'ساجده ملاحسینی', acceptance: 'مهندسی شیمی دانشگاه قم', category: 'riyazi' },
  { name: 'محمدجواد بزرگیان', acceptance: 'مهندسی برق دانشگاه تهران', category: 'riyazi' },
] as const;

// انسانی (Humanities) - Show more functionality
const ENSANI_STUDENTS: readonly Student[] = [
  { name: 'مهدیه رضایی', acceptance: 'روانشناسی دانشگاه تهران', category: 'ensani' },
  { name: 'فاطمه جابری', acceptance: 'حقوق دانشگاه شهید بهشتی تهران', category: 'ensani' },
  { name: 'امیر رضا خادم', acceptance: 'حقوق دانشگاه تهران', category: 'ensani' },
  { name: 'حسین یکتا نژاد', acceptance: 'فرهنگیان تهران', category: 'ensani' },
] as const;

// Category configurations - used for home/online/qom/qomTeaching modes
const STUDENT_CATEGORIES: readonly StudentCategory[] = [
  {
    id: 'tajrobi',
    title: 'قبولی‌های رشته تجربی',
    subtitle: 'دانشجویان ممتاز در رشته‌های پزشکی، دندانپزشکی، داروسازی و علوم پایه',
    students: TAJROBI_STUDENTS,
    initialVisible: 5, // Show 5 initially, rest can be expanded
  },
  {
    id: 'riyazi',
    title: 'قبولی‌های رشته ریاضی',
    subtitle: 'دانشجویان ممتاز در رشته‌های مهندسی و علوم ریاضی',
    students: RIYAZI_STUDENTS,
    initialVisible: 3, // Show 3 initially, rest can be expanded
  },
  {
    id: 'ensani',
    title: 'قبولی‌های رشته انسانی',
    subtitle: 'دانشجویان ممتاز در رشته‌های حقوق، روانشناسی و علوم انسانی',
    students: ENSANI_STUDENTS,
    initialVisible: 1, // Show only 1 initially
  },
] as const;

// Entekhab-reshte categories: only tajrobi + riyazi (no ensani)
const ENTEKHAB_CATEGORIES: readonly StudentCategory[] = [
  {
    id: 'tajrobi',
    title: 'قبولی‌های رشته تجربی',
    subtitle: 'دانشجویان ممتاز در رشته‌های پزشکی، دندانشپزشکی، داروسازی و علوم پایه',
    students: TAJROBI_STUDENTS,
    initialVisible: 5,
  },
  {
    id: 'riyazi',
    title: 'قبولی‌های رشته ریاضی',
    subtitle: 'دانشجویان ممتاز در رشته‌های مهندسی و علوم ریاضی',
    students: RIYAZI_STUDENTS,
    initialVisible: 3,
  },
] as const;

// ============================================================================
// Sub-components
// ============================================================================

// TopElement and CategorySection are now in ./tops-category-section.tsx (Client Component).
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

  // Use different categories based on mode
  const categories = mode === 'entekhabReshte' ? ENTEKHAB_CATEGORIES : STUDENT_CATEGORIES;

  // N-04: ItemList schema for student rankings
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: theme.title,
    itemListElement: categories.flatMap((cat) =>
      cat.students.map((student, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: student.name,
        description: student.acceptance,
      }))
    ),
  };

  return (
    <>
    <JsonLd data={itemListSchema} />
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
      {categories.map((category, index) => (
        <CategorySection
          key={category.id}
          category={category}
          theme={theme}
          isLastCategory={index === STUDENT_CATEGORIES.length - 1}
        />
      ))}
    </section>
    </>
  );
}
