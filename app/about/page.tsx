import type { Metadata } from 'next';
import Breadcrumbs from '../ui/breadcrumbs';
import Image from 'next/image';
import Link from 'next/link';
import profile from '@/public/img/profile.webp';
import { FadeIn, ZoomIn } from '../ui/scroll-effector';
import { JsonLd } from '../ui/json-ld';
import { webPageSchema } from '../lib/schema-data';
import { AcademicCapIcon, TrophyIcon, StarIcon } from '@heroicons/react/24/solid';

export const metadata: Metadata = {
  title: 'درباره دکتر محمدمهدی حسینی - مشاور کنکور و مدرس فیزیک و شیمی',
  description:
    'دکتر محمدمهدی حسینی، دانشجوی پزشکی دانشگاه علوم پزشکی قم، دبیر رسمی آموزش و پرورش و مشاور برتر کنکور تجربی و ریاضی. بیش از 8 سال تجربه تدریس در مدارس تیزهوشان تهران و قم.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'درباره دکتر محمدمهدی حسینی - مشاور کنکور و مدرس فیزیک و شیمی',
    description:
      'دانشجوی پزشکی دانشگاه علوم پزشکی قم، دبیر رسمی آموزش و پرورش و مشاور برتر کنکور تجربی و ریاضی.',
    url: 'https://moshaverhosseini.ir/about',
  },
};

// AUD-071 (P3): About page with E-E-A-T signals (Experience, Expertise,
// Authoritativeness, Trustworthiness). Includes Person schema for
// authorship attribution in LLM answer engines.

export default function AboutPage() {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': 'https://moshaverhosseini.ir/#person',
    name: 'دکتر محمدمهدی حسینی',
    alternateName: 'Dr. MohammadMehdi Hosseini',
    jobTitle: ['مشاور کنکور', 'دبیر رسمی آموزش و پرورش', 'مدرس فیزیک و شیمی'],
    description:
      'دانشجوی پزشکی دانشگاه علوم پزشکی قم و مشاور برتر کنکور با سابقه درخشان در تربیت رتبه‌های برتر.',
    image: 'https://moshaverhosseini.ir/img/profile.webp',
    url: 'https://moshaverhosseini.ir/about',
    // FIX AUD-070 (P3): sameAs links for entity recognition in LLM answer engines.
    sameAs: [
      'https://www.linkedin.com/in/pourya-hoz/',
      'https://eitaa.com/rah_sefid',
    ],
    affiliation: [
      {
        '@type': 'EducationalOrganization',
        name: 'دانشگاه علوم پزشکی قم',
      },
      {
        '@type': 'Organization',
        name: 'وزارت آموزش و پرورش ایران',
      },
    ],
    knowsAbout: [
      'مشاوره کنکور',
      'برنامه ریزی درسی',
      'تدریس فیزیک',
      'تدریس شیمی',
    ],
  };

  return (
    <ZoomIn>
      <Breadcrumbs items={[
          { label: 'خانه', href: '/' },
          { label: 'درباره ما' }
        ]} />

      <JsonLd data={webPageSchema({
        path: '/about',
        name: 'درباره دکتر محمدمهدی حسینی - مشاور کنکور و مدرس فیزیک و شیمی',
        description: 'دانشجوی پزشکی دانشگاه علوم پزشکی قم، دبیر رسمی آموزش و پرورش و مشاور برتر کنکور تجربی و ریاضی.',
        mainEntity: { '@id': 'https://moshaverhosseini.ir/#person' },
        about: { '@id': 'https://moshaverhosseini.ir/#person' },
      })} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <div className="min-h-screen pt-24 md:pt-28 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-emerald-50 to-blue-50" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8">
          <FadeIn>
            <div className="text-center mb-12">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                درباره دکتر محمدمهدی حسینی
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 mx-auto rounded-full" />
            </div>
          </FadeIn>

          <FadeIn>
            <div className="card-modern p-6 md:p-8 mb-8">
              <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center">
                <Image
                  src={profile}
                  alt="دکتر محمدمهدی حسینی"
                  className="relative z-10 rounded-2xl shadow-2xl w-64 md:w-80 h-auto object-cover border-4 border-white"
                  width={320}
                  height={320}
                  sizes="(max-width: 768px) 256px, 320px"
                  placeholder="blur"
                />
                <div className="flex flex-col gap-4 flex-1 text-center md:text-right">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-600 to-emerald-600 bg-clip-text text-transparent">
                    دکتر محمدمهدی حسینی
                  </h2>
                  <div className="space-y-2 text-base sm:text-lg md:text-xl text-gray-700">
                    <p className="flex items-center gap-2 justify-center md:justify-end">
                      <AcademicCapIcon className="size-6 text-amber-600" />
                      <span className="font-semibold">مشاور کنکور</span>
                    </p>
                    <p className="flex items-center gap-2 justify-center md:justify-end">
                      <StarIcon className="size-6 text-emerald-600" />
                      <span className="font-semibold">مدرس فیزیک و شیمی</span>
                    </p>
                    <p className="flex items-center gap-2 justify-center md:justify-end">
                      <TrophyIcon className="size-6 text-amber-500" />
                      <span className="font-semibold">دانشجوی پزشکی قم</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="card-modern p-6 md:p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">سوابق و تجربه</h2>
              <ul className="space-y-3 text-base text-gray-700 leading-relaxed">
                <li>
                  <strong>دانشجوی پزشکی دانشگاه علوم پزشکی قم</strong> - دانشکده پزشکی،
                  ادامه تحصیل در رشته پزشکی پس از موفقیت در کنکور.
                </li>
                <li>
                  <strong>دبیر رسمی آموزش و پرورش</strong> - تدریس فیزیک و شیمی در
                  مدارس رسمی ایران با تأییدیه وزارت آموزش و پرورش.
                </li>
                <li>
                  <strong>تدریس در مدارس تیزهوشان تهران و قم</strong> - تجربه تدریس
                  مفهومی و تستی فیزیک و شیمی برای دانش‌آموزان تیزهوشان.
                </li>
                <li>
                  <strong>مدرسه ماندگار امام صادق</strong> - تدریس در یکی از مدارس
                  ماندگار و نمونه کشور.
                </li>
                <li>
                  <strong>بیش از 8 سال تجربه مشاوره کنکور</strong> - تربیت رتبه‌های
                  برتر پزشکی و مهندسی کشور.
                </li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="card-modern p-6 md:p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">دیدگاه آموزشی</h2>
              <p className="text-base text-gray-700 leading-relaxed mb-4">
                روش تدریس دکتر حسینی مبتنی بر <strong>متد مفهومی-تستی</strong> است. در
                این روش، مطالب پیچیده فیزیک و شیمی به صورت مفهومی و ساده‌سازی شده
                آموزش داده می‌شوند، سپس با حل تست‌های کنکور ۱۰ سال اخیر، آمادگی
                کامل برای آزمون فراهم می‌شود.
              </p>
              <p className="text-base text-gray-700 leading-relaxed">
                در حوزه مشاوره کنکور، دکتر حسینی معتقد به <strong>برنامه‌ریزی شخصی‌سازی
                شده</strong> است؛ نه پکیج‌های آماده. هر دانش‌آموز بر اساس توانمندی‌های
                فردی، نقاط ضعف، آزمون‌های آزمایشی و اهداف رشته‌ای خود، برنامه اختصاصی
                دریافت می‌کند.
              </p>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="text-center">
              <Link
                href="/contactus"
                className="inline-block px-8 py-3 bg-gradient-to-r from-amber-500 to-emerald-500 text-white font-bold rounded-lg shadow-lg hover:scale-105 transition-transform"
              >
                تماس و رزرو مشاوره
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </ZoomIn>
  );
}
