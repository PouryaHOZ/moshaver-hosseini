'use client';
import { FadeIn, ZoomIn } from '../scroll-effector';
import { Disclosure } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

const faqs = [
    {
        question: 'چرا دکتر حسینی بهترین مشاور کنکور در قم شناخته می‌شود؟',
        answer: 'دکتر حسینی به دلیل **دانشجوی پزشکی بودن**، تجربه تدریس در مدارس تیزهوشان و ارائه **برنامه‌ریزی کاملاً شخصی‌سازی شده** (نه پکیج‌های آماده)، به عنوان بهترین مشاور کنکور در قم شناخته می‌شود. ایشان تسلط کاملی بر چالش‌های بومی دانش‌آموزان قمی دارند.'
    },
    {
        question: 'هزینه مشاوره خصوصی کنکور در قم چقدر است؟',
        answer: 'هزینه جلسات مشاوره به نوع خدمات (هفتگی، ماهانه یا تک جلسه) بستگی دارد. ما در قم پکیج‌های متنوعی برای تمام سطوح مالی در نظر گرفته‌ایم. برای اطلاع از تعرفه دقیق سال ۱۴۰۴، با شماره **09931434970** تماس بگیرید.'
    },
    {
        question: 'آیا جلسات مشاوره دکتر حسینی در قم حضوری است؟',
        answer: 'بله، جلسات اصلی به صورت **حضوری در دفتر قم (منطقه زنبیل‌آباد/بلوار عراقی)** برگزار می‌شود. این جلسات شامل بررسی دفترچه برنامه‌ریزی، گزارش کار و جلسات انگیزشی رو در رو است که تاثیر بسیار بالاتری نسبت به مشاوره غیرحضوری دارد.'
    },
    {
        question: 'برنامه‌ریزی کنکور دکتر حسینی برای دانش‌آموزان قمی چه ویژگی‌هایی دارد؟',
        answer: 'این برنامه بر اساس **توانمندی فردی، نقاط ضعف در دروس فیزیک و شیمی، و آزمون‌های آزمایشی** دانش‌آموز نوشته می‌شود. همچنین گزارش‌کار روزانه توسط خود دکتر حسینی بررسی شده و بازخورد داده می‌شود.'
    },
    {
        question: 'آیا امکان رزرو جلسه مشاوره رایگان در قم وجود دارد؟',
        answer: 'بله، اولین جلسه جهت **ارزیابی سطح و آشنایی با متد کاری** دکتر حسینی به صورت رایگان برگزار می‌شود. به دلیل محدودیت زمان، اولویت با دانش‌آموزانی است که زودتر ثبت‌نام خود را انجام دهند.'
    }
];

export default function QomFAQ({ id }: { id: string }) {
    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': faqs.map(faq => ({
            '@type': 'Question',
            'name': faq.question,
            'acceptedAnswer': {
                '@type': 'Answer',
                'text': faq.answer
            }
        }))
    };

    return (
        <ZoomIn>
            <section id={id} className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-gray-200 shadow-2xl">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <FadeIn>
                        <div className="text-center mb-12">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">پرسش و پاسخ‌های متداول (مشاور کنکور و برنامه ریزی کنکور در قم)</h2>
                            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 mx-auto rounded-full"></div>
                            <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4">پاسخ به سوالات شما درباره مشاور کنکور و برنامه ریزی کنکور در قم</p>
                        </div>
                    </FadeIn>

                    <dl className="mt-10 max-w-3xl mx-auto divide-y divide-gray-200">
                        {faqs.map((faq, index) => (
                            <Disclosure as="div" key={index} className="py-6">
                                {({ open }) => (
                                    <>
                                        <dt>
                                            <Disclosure.Button className="flex w-full items-start justify-between text-left text-gray-900">
                                                <span className="text-base sm:text-lg md:text-xl font-semibold leading-7">{faq.question}</span>
                                                <span className="ml-6 flex h-7 items-center">
                                                    <ChevronDownIcon
                                                        className={`${open ? '-rotate-180' : 'rotate-0'
                                                            } h-6 w-6 transform transition-transform duration-200 text-amber-500`}
                                                        aria-hidden="true"
                                                    />
                                                </span>
                                            </Disclosure.Button>
                                        </dt>
                                        <Disclosure.Panel as="dd" className="mt-2 pr-12">
                                            <p className="text-base leading-7 text-gray-600">{faq.answer}</p>
                                        </Disclosure.Panel>
                                    </>
                                )}
                            </Disclosure>
                        ))}
                    </dl>
                </div>
            </section>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
        </ZoomIn>
    );
}
