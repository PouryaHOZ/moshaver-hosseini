import type { Metadata } from 'next';
import Breadcrumbs from '../ui/breadcrumbs';
import Image from 'next/image';
import { FadeIn } from '../ui/scroll-effector';
import { AcademicCapIcon, TrophyIcon, StarIcon, PhoneIcon } from '@heroicons/react/24/solid';
import eitaaIcon from '@/public/icons/eitaa-colorful.svg';
import profile from '@/public/img/profile.webp';
import Tops from '../ui/page-sections/tops';
import FAQ from '../ui/page-sections/faq';
import PageSectionsNav from '../ui/page-sections/page-sections-nav';
import ReviewsSection from '../ui/page-sections/reviews/review-section';
import { JsonLd } from '../ui/json-ld';
import { webPageSchema, reviewsGraph, entekhabReshteServiceSchema, entekhabReshteCourseSchema } from '../lib/schema-data';
import VideoIntroductionPlayer from '../ui/video-introduction-player';

// ─── Unified color palette ──────────────────────────────────────────
// Primary:   emerald-500/600  (buttons, accents, numbers)
// Secondary: amber-500        (CTA highlights, icons)
// Bg light:  from-emerald-50 via-amber-50 to-white  (soft section bg)
// Bg medium: from-emerald-100 to-emerald-50         (stats, cards)
// Bg dark:   from-emerald-500 to-emerald-600         (CTA section, stats bar)
// Text:      gray-800 (headings), gray-600 (body), emerald-600 (keywords)
// Borders:   emerald-200 / amber-200

export const metadata: Metadata = {
  title: 'بهترین مشاور انتخاب رشته تجربی و ریاضی | مشاور دکتر حسینی',
  description:
    'انتخاب رشته کنکور تجربی و ریاضی با بهترین مشاور، دکتر محمدمهدی حسینی. مشاوره انتخاب رشته حضوری در قم و آنلاین سراسر کشور، چیدمان قبولی، بیش از ۸ سال تجربه.',
  keywords: [
    'انتخاب رشته کنکور',
    'مشاوره انتخاب رشته',
    'بهترین مشاور انتخاب رشته',
    'انتخاب رشته تجربی',
    'انتخاب رشته ریاضی',
    'چیدمان قبولی',
    'مشاوره انتخاب رشته رایگان',
    'انتخاب رشته آنلاین',
    'دکتر حسینی انتخاب رشته',
    'مشاور انتخاب رشته قم',
  ],
  alternates: { canonical: '/entekhab-reshte' },
  openGraph: {
    title: 'بهترین مشاور انتخاب رشته تجربی و ریاضی | مشاور دکتر حسینی',
    description: 'انتخاب رشته کنکور با دکتر محمدمهدی حسینی. مشاوره حضوری قم، آنلاین سراسر کشور، چیدمان قبولی تخصصی.',
    url: 'https://moshaverhosseini.ir/entekhab-reshte',
  },
};

export default function EntekhabReshtePage() {
  const processSteps = [
    { num: '۱', title: 'ارزیابی اولیه', desc: 'بررسی نمرات، علایق و شرایط دانشجو در جلسه کاملاً تخصصی' },
    { num: '۲', title: 'تحلیل گزینه‌ها', desc: 'بررسی ظرفیت‌ها، رشته‌های هدف و چیدمان قبولی بر اساس دفترچه' },
    { num: '۳', title: 'چیدمان نهایی', desc: 'تنظیم چیدمان اختصاصی بر اساس اولویت‌ها، ریسک و رتبه شما' },
    { num: '۴', title: 'پیگیری', desc: 'همراهی تا روز اعلام نتایج نهایی کنکور و اصلاح چیدمان در صورت نیاز' },
  ];

  const stats = [
    { num: '۸+', label: 'سال تجربه' },
    { num: '۵۰۰+', label: 'دانشجوی قبولی' },
    { num: '۴۰+', label: 'دانشگاه' },
    { num: '۲', label: 'رشته تخصصی' },
  ];

  const credentials = [
    { icon: AcademicCapIcon, iconColor: 'text-emerald-600', title: 'دانشجوی پزشکی', desc: 'دانشگاه علوم پزشکی قم' },
    { icon: StarIcon, iconColor: 'text-amber-600', title: 'دبیر رسمی آموزش و پرورش', desc: 'مدرس فیزیک و شیمی' },
    { icon: TrophyIcon, iconColor: 'text-amber-500', title: 'تدریس در تیزهوشان', desc: 'تهران و قم + مدرسه ماندگار امام صادق' },
  ];

  return (
    <>
      <JsonLd data={webPageSchema({
        path: '/entekhab-reshte',
        name: 'بهترین مشاور انتخاب رشته تجربی و ریاضی | مشاور دکتر حسینی',
        description: 'مشاوره تخصصی انتخاب رشته کنکور تجربی و ریاضی با دکتر محمدمهدی حسینی در قم و سراسر کشور.',
        areaServed: [{ '@type': 'City', name: 'Qom' }, { '@type': 'Country', name: 'Iran' }],
        about: { '@id': 'https://moshaverhosseini.ir/#organization' },
      })} />
      <JsonLd data={entekhabReshteServiceSchema()} />
      <JsonLd data={entekhabReshteCourseSchema()} />
      {(() => {
        const rg = reviewsGraph();
        return rg ? <JsonLd data={rg} /> : null;
      })()}

      {/* Right-side floating section navigation (matches all other pages) */}
      <PageSectionsNav mode="entekhabReshte" />

      {/* ─── بخش ۱: هیرو ─── */}
      <section id="hero" className="relative overflow-hidden border-b-4 border-emerald-200 bg-gradient-to-br from-emerald-50 via-amber-50 to-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.06),transparent_50%)]" />

          {/* Breadcrumbs — rendered inside the first section so they share its gradient background */}
          <Breadcrumbs items={[
            { label: 'خانه', href: '/' },
            { label: 'انتخاب رشته' }
          ]} />
          <div className="relative z-10 md:flex md:flex-row-reverse items-center gap-8 px-4 md:px-8 py-8 md:py-12 max-w-7xl mx-auto">
            <div className="flex-1 relative flex items-center justify-center">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <Image src={profile} alt="دکتر محمدمهدی حسینی - بهترین مشاور انتخاب رشته کنکور" width={400} height={400} className="object-cover" priority placeholder="blur" />
              </div>
            </div>
            <div className="flex flex-col gap-5 justify-center flex-1 mt-8 md:mt-0 text-center">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-800 leading-tight">
                انتخاب رشته کنکور
                <span className="block text-2xl sm:text-3xl md:text-4xl mt-2">
                  با <strong className="text-emerald-600">دکتر حسینی</strong>
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                آینده تو با یک <strong className="text-emerald-600 font-bold">انتخاب درست</strong> رقم می‌خورد.
                بیش از <strong className="text-amber-600 font-bold">۸ سال تجربه</strong> مشاوره انتخاب رشته با
                <strong className="text-emerald-600 font-bold"> قبولی‌های درخشان</strong> در پزشکی و مهندسی.
                <br/>
                <strong className="text-emerald-600">با یک جلسه تفاوت را حس کنید!</strong>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                <a href="tel:09931434970" className="inline-flex items-center gap-3 px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-lg md:text-xl rounded-full shadow-lg hover:scale-105 transition-all duration-300">
                  <PhoneIcon className="size-6" />
                  <span>تماس: ۰۹۹۳۱۴۳۴۹۷۰</span>
                </a>
                <a href="sms:09931434970" className="inline-flex items-center gap-3 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold text-base rounded-full shadow-md transition-all duration-300">
                  ارسال پیامک
                </a>
              </div>
              {/* Response time notice — under the SMS / call buttons */}
              <div className="mt-3 flex items-center justify-center gap-2 bg-white/70 backdrop-blur-sm rounded-full px-4 py-1.5 border border-amber-200 max-w-md mx-auto">
                <svg className="size-4 text-amber-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                  پاسخ به پیامک‌ها حداکثر ظرف{' '}
                  <span className="font-extrabold text-amber-700">۴۸ ساعت</span>{' '}
                  (و معمولاً کمتر) ارسال می‌شود.
                </p>
              </div>
              <div className="flex items-center justify-center gap-3 mt-2">
                <Image src={eitaaIcon} alt="کانال ایتا" width={20} height={20} className="size-5" />
                <a href="https://eitaa.com/rah_sefid" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-emerald-600 transition-colors">
                  کانال ایتا: @rah_sefid
                </a>
              </div>
            </div>
          </div>
        </section>

      {/* ─── بخش ۲: آمار اعتماد ─── */}
      <FadeIn>
        <section id="stats" className="py-10 md:py-14 bg-gradient-to-r from-emerald-400 to-emerald-500">
          <div className="max-w-4xl mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center text-center p-4 md:p-6 bg-white/15 rounded-2xl">
                  <span className="text-4xl md:text-5xl font-extrabold text-white">{stat.num}</span>
                  <span className="text-sm md:text-base text-emerald-50 font-medium mt-2">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* ─── بخش ۳: قبولی‌ها ─── */}
      <Tops mode="entekhabReshte" />

      {/* ─── بخش ۴: معرفی دکتر حسینی + ویدیو ─── */}
      <FadeIn>
        <section id="about" className="py-12 md:py-16 bg-gradient-to-br from-emerald-50 via-amber-50 to-white">
          <div className="max-w-5xl mx-auto px-4 md:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-3">
                همه این قبولی‌ها با <span className="text-emerald-600">دکتر حسینی</span> بود
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-amber-500 mx-auto rounded-full" />
            </div>

            {/* کارت رزومه */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-emerald-100 mb-8">
              {/* Image wrapper — centers image on mobile (flex-col), normal on desktop (flex-row) */}
              <div className="flex justify-center w-full md:w-auto md:block">
                <Image src={profile} alt="دکتر محمدمهدی حسینی - مشاور کنکور" className="rounded-2xl shadow-2xl w-40 md:w-48 h-auto object-cover border-4 border-emerald-50" width={192} height={192} placeholder="blur" />
              </div>
              <div className="flex flex-col gap-4 flex-1">
                {/* عنوان */}
                <div className="text-center md:text-right">
                  <h3 className="text-2xl md:text-3xl font-extrabold text-gray-800">
                    دکتر محمدمهدی <span className="text-emerald-600">حسینی</span>
                  </h3>
                  <p className="text-base md:text-lg text-gray-500 mt-1">
                    <strong className="text-emerald-600">مشاور کنکور</strong> و <strong className="text-amber-600">مدرس فیزیک و شیمی</strong>
                  </p>
                </div>

                {/* ویژگی‌های تفکیک‌شده */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
                  {credentials.map((cred, i) => {
                    const Icon = cred.icon;
                    return (
                      <div key={i} className="flex flex-col items-center text-center p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                        <Icon className={`size-8 ${cred.iconColor} mb-2`} />
                        <span className="font-bold text-sm md:text-base text-gray-800">{cred.title}</span>
                        <span className="text-xs md:text-sm text-gray-500 mt-1">{cred.desc}</span>
                      </div>
                    );
                  })}
                </div>

                {/* توضیح تکمیلی */}
                <p className="text-sm md:text-base text-gray-600 mt-2 leading-relaxed text-center md:text-right">
                  بیش از <strong className="text-emerald-600">۸ سال تجربه</strong> مشاوره کنکور و انتخاب رشته، با تخصص در
                  رشته‌های <strong className="text-emerald-600">تجربی و ریاضی</strong>. دکتر حسینی با تحلیل دقیق نمرات،
                  ظرفیت‌ها و اولویت‌های شما، <strong className="text-amber-600">چیدمان بهینه</strong> انتخاب رشته را تنظیم می‌کند.
                </p>
              </div>
            </div>

            {/* ویدیو معرفی */}
            <div className="max-w-2xl mx-auto">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 text-center mb-4">ویدیو معرفی دکتر حسینی</h3>
              <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <VideoIntroductionPlayer ariaLabel="ویدیو معرفی دکتر حسینی - مشاور کنکور" autoPlayOnView />
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* ─── بخش ۵: نظرات ─── */}
      <ReviewsSection />

      {/* ─── بخش ۶: مراحل فرایند ─── */}
      <FadeIn>
        <section id="process" className="py-12 md:py-16 bg-gradient-to-br from-emerald-50 via-white to-amber-50">
          <div className="max-w-5xl mx-auto px-4 md:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-3">
                فرایند <span className="text-emerald-600">انتخاب رشته</span> با دکتر حسینی
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-amber-500 mx-auto rounded-full" />
              <p className="text-gray-600 text-base md:text-lg mt-4">۴ گام تا انتخاب رشته ایده‌آل</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {processSteps.map((step) => (
                <div key={step.num} className="bg-white rounded-2xl shadow-lg p-5 md:p-6 border-t-4 border-emerald-400 hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex items-center justify-center size-10 bg-gradient-to-br from-emerald-400 to-emerald-500 text-white text-lg font-bold rounded-full shadow-md">{step.num}</span>
                    <h3 className="text-base md:text-lg font-bold text-gray-800">{step.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* ─── بخش ۷: CTA اختصاصی ─── */}
      <FadeIn>
        <section id="cta" className="py-16 md:py-24 bg-gradient-to-br from-emerald-500 to-emerald-600 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.06),transparent_70%)]" />
          <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-8 text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6">
              اگر می‌خواهی <span className="text-amber-300">انتخاب رشته موفقی</span> داشته باشی...
            </h2>
            <p className="text-lg md:text-xl text-emerald-50 mb-8 leading-relaxed">
              همین حالا با دکتر حسینی تماس بگیر. با اولین جلسه کاملاً تفاوت را حس می کنید.
              آینده تو فقط با یک تماس، یک پیامک، یک تصمیم فاصله دارد.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
              <a href="tel:09931434970" className="inline-flex items-center gap-3 px-10 py-5 bg-white text-emerald-600 font-bold text-lg md:text-xl rounded-full shadow-2xl hover:scale-105 transition-all duration-300">
                <PhoneIcon className="size-7" />
                <span>۰۹۹۳۱۴۳۴۹۷۰</span>
              </a>
              <a href="sms:09931434970" className="inline-flex items-center gap-3 px-8 py-4 bg-amber-500 text-white font-semibold text-base rounded-full shadow-lg hover:bg-amber-600 transition-all duration-300">
                ارسال پیامک
              </a>
            </div>
            {/* Response time notice — under the SMS button on dark emerald bg */}
            <div className="mt-4 flex items-center justify-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 border border-white/30 max-w-md mx-auto">
              <svg className="size-4 text-amber-200 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-xs md:text-sm text-emerald-50 leading-relaxed">
                پاسخ به پیامک‌ها حداکثر ظرف{' '}
                <span className="font-extrabold text-amber-200">۴۸ ساعت</span>{' '}
                (و معمولاً کمتر) ارسال می‌شود.
              </p>
            </div>
            <div className="mt-8 flex flex-col items-center gap-2">
              <p className="text-emerald-100 text-sm">با این روش‌ها می‌توانی ارتباط برقرار کنی:</p>
              <div className="flex items-center gap-3">
                <Image src={eitaaIcon} alt="ایتا" width={20} height={20} className="size-5" />
                <a href="https://eitaa.com/rah_sefid" target="_blank" rel="noopener noreferrer" className="text-emerald-50 hover:text-white font-medium text-sm transition-colors">
                  اینجا می‌توانی کانال ما رو ببینی و دنبال کنی و سطح مشاورمون رو ببینی
                </a>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* ─── بخش ۸: FAQ ─── */}
      <FAQ mode="entekhabReshte" />
    </>
  );
}
