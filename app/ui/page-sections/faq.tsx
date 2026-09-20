'use client';

import { memo, useMemo } from 'react';
import { Disclosure } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

import { FadeIn, ZoomIn } from '../scroll-effector';

// ============================================================================
// Types
// ============================================================================

export type FAQMode = 'home' | 'online' | 'qom' | 'qomTeaching' | 'entekhabReshte';

interface FAQItem {
  question: string;
  answer: string;
}

interface ModeContent {
  title: string;
  subtitle: string;
  backgroundClass: string;
  gradientLine: string;
  chevronColor: string;
  faqs: readonly FAQItem[];
}

// ============================================================================
// FAQ Data per Mode
// ============================================================================

const HOME_FAQS: readonly FAQItem[] = [
  {
    question: 'هزینه بهترین مشاور کنکور و مشاوره خصوصی کنکور چقدر است؟',
    answer:
      'هزینه مشاوره کنکور و مشاوره خصوصی کنکور به نوع و تعداد جلسات (حضوری در قم یا تلفنی سراسر کشور) بستگی دارد. برای اطلاعات دقیق‌تر و دریافت پکیج‌های مشاوره، لطفاً با بهترین مشاور کنکور تماس بگیرید. یک جلسه مشاوره اولیه رایگان نیز برای آشنایی بیشتر فراهم است.',
  },
  {
    question: 'آیا مشاوره کنکور تلفنی یا حضوری هم دارید؟',
    answer:
      'بله، علاوه بر جلسات حضوری در قم، مشاوره کنکور تلفنی نیز ارائه می‌دهیم تا دانش‌آموزان عزیز از سراسر کشور بتوانند به راحتی از خدمات برنامه ریزی کنکور، انتخاب رشته و مشاوره انگیزشی بهره‌مند شوند.',
  },
  {
    question: 'بهترین مشاور کنکور برای چه رشته‌هایی مشاوره ارائه می‌کند؟',
    answer:
      'بهترین مشاور کنکور، مشاوره تخصصی برای کنکورهای سراسری رشته‌های تجربی و ریاضی را پوشش می‌دهد. خدمات ما شامل برنامه ریزی کنکور شخصی‌سازی شده، آموزش تکنیک‌های تست‌زنی و مشاوره تخصصی انتخاب رشته است.',
  },
  {
    question: 'آیا تدریس خصوصی فیزیک و شیمی هم دارید؟',
    answer:
      'بله، تدریس خصوصی فیزیک و شیمی برای دانش‌آموزان کنکوری و متقاضیان امتحانات نهایی، به صورت حضوری در قم و یا به صورت تلفنی/آنلاین برای هر دو مقطع دخترانه و پسرانه برگزار می‌شود.',
  },
  {
    question:
      'چطور می‌توانم برای جلسه مشاوره خصوصی کنکور یا کلاس خصوصی رزرو کنم؟',
    answer:
      'برای رزرو جلسه مشاوره خصوصی کنکور رایگان اولیه یا ثبت‌نام در کلاس‌های تدریس خصوصی، می‌توانید با شماره 09931434970 تماس بگیرید. همچنین می‌توانید از طریق کانال ایتای ما به آدرس @rah_sefid در ارتباط باشید و سوالات خود را مطرح کنید.',
  },
] as const;

const ONLINE_FAQS: readonly FAQItem[] = [
  {
    question:
      'مشاوره تلفنی دکتر حسینی برای دانش‌آموزان خارج از قم چگونه برگزار می‌شود؟',
    answer:
      'مشاوره برای سراسر کشور به صورت **تلفنی و آنلاین** (در پلتفرم‌های ایتا و تلگرام) برگزار می‌شود. دانش‌آموزان در هر کجای ایران که باشند، می‌توانند برنامه شخصی دریافت کرده و گزارش‌کار روزانه خود را برای دکتر حسینی ارسال کنند.',
  },
  {
    question:
      'آیا کیفیت مشاوره تلفنی با مشاوره حضوری متفاوت است؟',
    answer:
      'خیر، متد برنامه‌ریزی و محتوای جلسات کاملاً یکسان است. تنها تفاوت در بستر ارتباطی است. ما با استفاده از **تماس‌های منظم هفتگی و بررسی دقیق گزارش‌کارها**، همان خروجی و انگیزه جلسات حضوری را برای دانش‌آموزان ملی ایجاد می‌کنیم.',
  },
  {
    question:
      'هزینه مشاوره کنکور غیرحضوری دکتر حسینی چقدر است؟',
    answer:
      'हزینه مشاوره ملی به صرفه‌تر از جلسات حضوری است تا دانش‌آموزان سراسر کشور به راحتی بتوانند از تخصص رتبه‌های برتر استفاده کنند. برای اطلاع از تعرفه ماهانه و سالانه، شماره **09931434970** را شماره‌گیری کنید.',
  },
  {
    question:
      'چگونه می‌توانم اولین جلسه مشاوره رایگان تلفنی را رزرو کنم؟',
    answer:
      'شما می‌توانید با شماره **09931434970** تماس بگیرید یا در ایتا به آدرس **@rah_sefid** پیام دهید. یک جلسه ارزیابی اولیه به صورت کاملاً رایگان برای شما هماهنگ خواهد شد.',
  },
  {
    question:
      'آیا دکتر حسینی برای تمام رشته‌ها مشاوره تلفنی می‌دهد؟',
    answer:
      'تمرکز اصلی دکتر حسینی بر روی **رشته‌های تجربی و ریاضی** است. به دلیل تسلط ایشان بر دروس فیزیک و شیمی و تجربه پزشکی، بهترین استراتژی‌های قبولی را برای این دو رشته ارائه می‌دهند.',
  },
] as const;

const QOM_FAQS: readonly FAQItem[] = [
  {
    question: 'چرا دکتر حسینی بهترین مشاور کنکور در قم شناخته می‌شود؟',
    answer:
      'دکتر حسینی به دلیل **دانشجوی پزشکی بودن**، تجربه تدریس در مدارس تیزهوشان و ارائه **برنامه‌ریزی کاملاً شخصی‌سازی شده** (نه پکیج‌های آماده)، به عنوان بهترین مشاور کنکور در قم شناخته می‌شود. ایشان تسلط کاملی بر چالش‌های بومی دانش‌آموزان قمی دارند.',
  },
  {
    question: 'هزینه مشاوره خصوصی کنکور در قم چقدر است؟',
    answer:
      'هزینه جلسات مشاوره به نوع خدمات (هفتگی، ماهانه یا تک جلسه) بستگی دارد. ما در قم پکیج‌های متنوعی برای تمام سطوح مالی در نظر گرفته‌ایم. برای اطلاع از تعرفه دقیق سال ۱۴۰۴، با شماره **09931434970** تماس بگیرید.',
  },
  {
    question: 'آیا جلسات مشاوره دکتر حسینی در قم حضوری است؟',
    answer:
      'بله، جلسات اصلی به صورت **حضوری در دفتر قم (منطقه زنبیل‌آباد/بلوار عراقی)** برگزار می‌شود. این جلسات شامل بررسی دفترچه برنامه‌ریزی، گزارش کار و جلسات انگیزشی رو در رو است که تاثیر بسیار بالاتری نسبت به مشاوره غیرحضوری دارد.',
  },
  {
    question:
      'برنامه‌ریزی کنکور دکتر حسینی برای دانش‌آموزان قمی چه ویژگی‌هایی دارد؟',
    answer:
      'این برنامه بر اساس **توانمندی فردی، نقاط ضعف در دروس فیزیک و شیمی، و آزمون‌های آزمایشی** دانش‌آموز نوشته می‌شود. همچنین گزارش‌کار روزانه توسط خود دکتر حسینی بررسی شده و بازخورد داده می‌شود.',
  },
  {
    question: 'آیا امکان رزرو جلسه مشاوره رایگان در قم وجود دارد؟',
    answer:
      'بله، اولین جلسه جهت **ارزیابی سطح و آشنایی با متد کاری** دکتر حسینی به صورت رایگان برگزار می‌شود. به دلیل محدودیت زمان، اولویت با دانش‌آموزانی است که زودتر ثبت‌نام خود را انجام دهند.',
  },
] as const;

const QOM_TEACHING_FAQS: readonly FAQItem[] = [
  {
    question: 'دکتر حسینی فیزیک و شیمی را با چه روشی تدریس می‌کند؟',
    answer:
      'دکتر حسینی با متد **مفهومی-تستی**، مطالب پیچیده فیزیک و شیمی را ساده‌سازی می‌کند. این آموزش‌ها شامل حل تست‌های کنکور ۱۰ سال اخیر و سوالات احتمالی نهایی است که باعث افزایش تراز در آزمون‌های آزمایشی و نمره ۲۰ در امتحانات مدرسه می‌شود.',
  },
  {
    question: 'قیمت کلاس خصوصی فیزیک و شیمی در قم چقدر است؟',
    answer:
      'هزینه تدریس خصوصی فیزیک و شیمی در قم متغیر است و به مقطع تحصیلی (دهم تا کنکور) و تعداد جلسات بستگی دارد. ما تلاش کردیم با حفظ بالاترین کیفیت آموزشی، قیمت‌ها را به گونه‌ای تنظیم کنیم که برای دانش‌آموزان قمی مناسب باشد. برای دریافت لیست دقیق قیمت‌ها، تماس بگیرید.',
  },
  {
    question: 'کلاس‌های فیزیک و شیمی دکتر حسینی در کجای قم برگزار می‌شود؟',
    answer:
      'این کلاس‌ها به صورت **حضوری در منزل دانش‌آموز یا در آموزشگاه‌های معتبر قم** (محدوده زنبیل‌آباد، سالاریه، عراقی و...) برگزار می‌گردد. همچنین امکان برگزاری کلاس‌های گروهی برای دانش‌آموزانی که به صورت جمعی ثبت‌نام می‌کنند، با هزینه مناسب‌تر وجود دارد.',
  },
  {
    question:
      'آیا برای کلاس‌های تدریس فیزیک و شیمی جزوه اختصاصی ارائه می‌شود؟',
    answer:
      'بله، تمام دانش‌آموزان **جزوات اختصاصی دکتر حسینی** را دریافت می‌کنند. این جزوات شامل خلاصه‌نویسی‌های مفهومی، تکنیک‌های محاسبات سریع شیمی و روش‌های تستی فیزیک است که نیاز دانش‌آموز به منابع متعدد را برطرف می‌کند.',
  },
  {
    question:
      'چطور می‌توانم برای کلاس فیزیک یا شیمی در قم رزرو انجام دهم؟',
    answer:
      'شما می‌توانید از طریق تماس تلفنی با شماره **09931434970** یا ارسال پیام در ایتا، یک جلسه مشاوره رایگان آموزشی دریافت کنید تا سطح درسی شما ارزیابی شده و زمان‌بندی کلاس‌ها انجام شود.',
  },
] as const;

const ENTEKHAB_RESHTE_FAQS: readonly FAQItem[] = [
  {
    question: 'انتخاب رشته کنکور چیست و چرا اینقدر مهم است؟',
    answer: 'انتخاب رشته کنکور، فرایند تعیین اولویت رشته‌ها و دانشگاه‌هایی است که پس از اعلام نتایج کنکور در دفترچه انتخاب رشته ثبت می‌کنید. این تصمیم، سرنوشت تحصیلی و شغلی شما را برای سال‌ها تعیین می‌کند. یک انتخاب رشته درست می‌تواند حتی با رتبه متوسط، شما را به رشته دلخواهتان برساند، در حالی که یک انتخاب اشتباه حتی با رتبه خوب، ممکن است باعث از دست رفتن فرصت‌ها شود. به همین دلیل مشاوره انتخاب رشته با یک فرد متخصص مثل دکتر حسینی، امری حیاتی است.',
  },
  {
    question: 'چه زمانی باید برای مشاوره انتخاب رشته اقدام کنم؟',
    answer: 'بهترین زمان برای شروع مشاوره انتخاب رشته، از ماه‌های پایانی سال تحصیلی و قبل از برگزاری کنکور است. اما حتی پس از اعلام نتایج کنکور هم، در بازه زمانی انتخاب رشته (معمولاً تیر ماه)، مشاوره تخصصی می‌تواند تفاوت بزرگی ایجاد کند. هرچه زودتر با دکتر حسینی تماس بگیرید، زمان بیشتری برای شناخت علایق، تحلیل گزینه‌ها و تنظیم چیدمان بهینه خواهید داشت. جلسه اول مشاوره کاملاً رایگان است.',
  },
  {
    question: 'مشاوره انتخاب رشته با دکتر حسینی حضوری است یا آنلاین؟',
    answer: 'دکتر حسینی هر دو نوع مشاوره انتخاب رشته را ارائه می‌دهد: مشاوره حضوری در دفتر قم (زنبیل‌آباد، بلوار عراقی) و مشاوره آنلاین و تلفنی برای دانش‌آموزان سراسر کشور. کیفیت مشاوره در هر دو حالت کاملاً یکسان است و تفاوت فقط در بستر ارتباطی است. دانش‌آموزان خارج از قم می‌توانند از طریق تماس تلفنی یا پیام در ایتا، جلسه مشاوره آنلاین دریافت کنند.',
  },
  {
    question: 'هزینه مشاوره انتخاب رشته چقدر است؟',
    answer: 'هزینه مشاوره انتخاب رشته بسته به نوع خدمات (تک جلسه، پکیج کامل، یا همراهت تا روز اعلام نتایج) متفاوت است. اما جلسه ارزیابی اولیه کاملاً رایگان است تا شما با متد کار دکتر حسینی آشنا شوید. برای اطلاع از تعرفه دقیق، با شماره ۰۹۹۳۱۴۳۴۹۷۰ تماس بگیرید یا در ایتا به آدرس @rah_sefid پیام دهید.',
  },
  {
    question: 'آیا انتخاب رشته آنلاین به اندازه حضوری کیفیت دارد؟',
    answer: 'بله، کاملاً. متد انتخاب رشته دکتر حسینی مبتنی بر تحلیل دقیق نمرات، ظرفیت‌ها، اولویت‌های شما و شرایط دفترچه است. این تحلیل در جلسه حضوری یا تلفنی یکسان انجام می‌شود. دکتر حسینی با استفاده از تماس‌های منظم و ارسال گزارش‌کار، همان خروجی و دقت جلسات حضوری را برای دانش‌آموزان سراسر کشور فراهم می‌کند.',
  },
  {
    question: 'چطور جلسه مشاوره انتخاب رشته رایگان رزرو کنم؟',
    answer: 'برای رزرو جلسه رایگان ارزیابی انتخاب رشته، کافی است با شماره ۰۹۹۳۱۴۳۴۹۷۰ تماس بگیرید یا در کانال ایتای «راه سفید» به آدرس @rah_sefid پیام دهید. در این جلسه، نمرات و علایق شما بررسی شده و مسیر انتخاب رشته بهینه برای شما ترسیم می‌شود. به دلیل محدودیت زمان در فصل انتخاب رشته، اولویت با دانش‌آموزانی است که زودتر ثبت‌نام کنند.',
  },
] as const;


// ============================================================================
// Mode Configurations
// ============================================================================

const MODE_CONTENT: Record<FAQMode, ModeContent> = {
  home: {
    title: 'پرسش و پاسخ‌های متداول (مشاور کنکور و برنامه ریزی کنکور)',
    subtitle: 'پاسخ به سوالات شما درباره مشاور کنکور و برنامه ریزی کنکور',
    backgroundClass: 'bg-gradient-to-br from-gray-50 to-gray-200',
    gradientLine: 'from-amber-500 to-emerald-500',
    chevronColor: 'text-amber-500',
    faqs: HOME_FAQS,
  },
  online: {
    title:
      'سوالات متداول مشاور کنکور و برنامه ریزی کنکور آنلاین و تلفنی',
    subtitle:
      'پاسخ به پرتکرارترین سوالات شما درباره نحوه ثبت‌نام، هزینه و متد برنامه‌ریزی غیرحضوری و مشاوره تلفنی دکتر حسینی.',
    backgroundClass: 'bg-gradient-to-br from-gray-50 to-gray-200',
    gradientLine: 'from-amber-500 to-emerald-500',
    chevronColor: 'text-amber-500',
    faqs: ONLINE_FAQS,
  },
  qom: {
    title:
      'پرسش و پاسخ‌های متداول (مشاور کنکور و برنامه ریزی کنکور در قم)',
    subtitle:
      'پاسخ به سوالات شما درباره مشاور کنکور و برنامه ریزی کنکور در قم',
    backgroundClass: 'bg-gradient-to-br from-gray-50 to-gray-200',
    gradientLine: 'from-amber-500 to-emerald-500',
    chevronColor: 'text-amber-500',
    faqs: QOM_FAQS,
  },
  qomTeaching: {
    title: 'سوالات متداول تدریس فیزیک و شیمی',
    subtitle: 'متداول‌ترین سوالات درباره تدریس خصوصی فیزیک و شیمی',
    backgroundClass: 'bg-gradient-to-br from-gray-50 to-blue-100',
    gradientLine: 'from-blue-500 to-amber-500',
    chevronColor: 'text-blue-500',
    faqs: QOM_TEACHING_FAQS,
  },
  entekhabReshte: {
    title: 'سوالات متداول انتخاب رشته کنکور',
    subtitle: 'پاسخ به پرتکرارترین سوالات شما درباره فرایند انتخاب رشته با دکتر حسینی',
    backgroundClass: 'bg-gradient-to-br from-gray-50 to-emerald-100',
    gradientLine: 'from-emerald-500 to-amber-500',
    chevronColor: 'text-emerald-500',
    faqs: ENTEKHAB_RESHTE_FAQS,
  },
};

// ============================================================================
// Sub-components
// ============================================================================

interface FAQItemProps {
  faq: FAQItem;
  chevronColor: string;
}

const FAQItemComponent = memo(function FAQItemComponent({
  faq,
  chevronColor,
}: FAQItemProps) {
  return (
    <Disclosure as="div" className="py-4">
      {({ open }) => (
        <>
          <dt>
            <Disclosure.Button
              className={[
                'flex w-full items-start justify-between gap-4 text-right',
                'rounded-xl px-4 py-3',
                'transition-all duration-200 ease-out',
                'hover:bg-white/60 hover:shadow-sm',
                open ? 'bg-white shadow-sm' : '',
              ].join(' ')}
            >
              <span className="text-base sm:text-lg md:text-xl font-semibold leading-7 text-gray-900">
                {faq.question}
              </span>
              <span className="ml-4 flex h-7 items-center">
                <ChevronDownIcon
                  className={[
                    'h-6 w-6 transform transition-transform duration-200',
                    open ? '-rotate-180' : 'rotate-0',
                    chevronColor,
                  ].join(' ')}
                  aria-hidden="true"
                />
                <span className="sr-only">
                  {open ? 'بستن پاسخ' : 'نمایش پاسخ'}
                </span>
              </span>
            </Disclosure.Button>
          </dt>
          <Disclosure.Panel
            as="dd"
            className="mt-2 pr-4 pl-4 md:pr-6 md:pl-6"
          >
            <p className="text-base leading-7 text-gray-700">
              {faq.answer}
            </p>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  );
});

FAQItemComponent.displayName = 'FAQItemComponent';

// ============================================================================
// JSON-LD Schema Component
// ============================================================================

interface FAQSchemaProps {
  faqs: readonly FAQItem[];
}

const FAQSchema = memo(function FAQSchema({ faqs }: FAQSchemaProps) {
  const schema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    }),
    [faqs],
  );

  return (
    <script
      type="application/ld+json"
      // NOTE: The schema object is stable via useMemo; JSON.stringify is safe here.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
});

FAQSchema.displayName = 'FAQSchema';

// ============================================================================
// Main Component
// ============================================================================

interface FAQProps {
  /** HTML id attribute for the container - defaults to "faq" */
  id?: string;
  /** Display mode - determines content and styling */
  mode?: FAQMode;
  /** Optional title override if you want mode-specific but custom text */
  titleOverride?: string;
  /** Optional subtitle override */
  subtitleOverride?: string;
}

export default function FAQ({
  id = 'faq',
  mode = 'home',
  titleOverride,
  subtitleOverride,
}: FAQProps) {
  const content = MODE_CONTENT[mode];
  const faqs = content.faqs;

  const title = titleOverride ?? content.title;
  const subtitle = subtitleOverride ?? content.subtitle;

  return (
    <ZoomIn>
      <section
        id={id}
        aria-labelledby={`${id}-heading`}
        className={[
          'relative py-16 md:py-24',
          content.backgroundClass,
          'shadow-2xl',
        ].join(' ')}
      >
        {/* subtle gradient overlay for depth */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/60 to-white/20" />

        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <FadeIn>
            <div className="text-center mb-10 md:mb-14">
              <h2
                id={`${id}-heading`}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight"
              >
                {title}
              </h2>

              <div className="mt-4 flex justify-center">
                <div
                  className={[
                    'w-24 h-1 rounded-full',
                    'bg-gradient-to-r',
                    content.gradientLine,
                    'shadow-sm',
                  ].join(' ')}
                />
              </div>

              {subtitle && (
                <p className="mt-4 max-w-2xl mx-auto text-gray-600 text-base sm:text-lg md:text-xl leading-relaxed">
                  {subtitle}
                </p>
              )}
            </div>
          </FadeIn>

          <FadeIn>
            <dl className="mt-4 max-w-3xl mx-auto divide-y divide-gray-200">
              {faqs.map((faq) => (
                <FAQItemComponent
                  key={faq.question}
                  faq={faq}
                  chevronColor={content.chevronColor}
                />
              ))}
            </dl>
          </FadeIn>
        </div>
      </section>

      {/* Render schema outside section but close in DOM for SEO clarity */}
      <FAQSchema faqs={faqs} />
    </ZoomIn>
  );
}
