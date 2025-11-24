'use client';
import { FadeIn, ZoomIn } from '../scroll-effector';
import { Disclosure } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

const faqs = [
    {
        question: 'هزینه مشاوره کنکور در قم چقدر است؟',
        answer: 'هزینه مشاوره کنکور بستگی به نوع و تعداد جلسات دارد. برای اطلاعات دقیق‌تر و دریافت پکیج‌های مشاوره، لطفاً با ما تماس بگیرید. یک جلسه مشاوره اولیه رایگان نیز برای آشنایی بیشتر در نظر گرفته شده است.'
    },
    {
        question: 'نحوه رزرو وقت مشاوره حضوری در قم چگونه است؟',
        answer: 'برای رزرو وقت مشاوره حضوری، کافیست با شماره 09931434970 تماس گرفته و زمان مورد نظر خود را هماهنگ کنید. توصیه می‌شود حداقل یک روز قبل تماس بگیرید.'
    },
    {
        question: 'آیا مشاوره کنکور تلفنی یا حضوری هم دارید؟',
        answer: 'بله، تمامی جلسات مشاوره کنکور در قم به صورت حضوری برگزار می‌شود تا تعامل و بازدهی به حداکثر برسد. شما می‌توانید از خدمات برنامه‌ریزی درسی، انتخاب رشته و مشاوره انگیزشی ما در دفتر قم بهره‌مند شوید.'
    },
    {
        question: 'مشاوره برای چه رشته‌هایی ارائه می‌شود؟',
        answer: 'ما مشاوره تخصصی برای کنکورهای سراسری رشته‌های تجربی و ریاضی را پوشش می‌دهیم. خدمات ما شامل برنامه‌ریزی درسی شخصی‌سازی شده، آموزش تکنیک‌های تست‌زنی و مشاوره تخصصی انتخاب رشته می‌باشد.'
    },
    {
        question: 'آیا تدریس خصوصی فیزیک و شیمی هم دارید؟',
        answer: 'بله، تدریس خصوصی فیزیک و شیمی برای دانش‌آموزان کنکوری و متقاضیان امتحانات نهایی، به صورت حضوری در بهترین آموزشگاه‌های قم و یا به صورت خصوصی در منزل شما برای هر دو مقطع دخترانه و پسرانه برگزار می‌شود.'
    },
    {
        question: 'چطور می‌توانم برای جلسه مشاوره یا کلاس خصوصی رزرو کنم؟',
        answer: 'برای رزرو جلسه مشاوره رایگان اولیه یا ثبت‌نام در کلاس‌های تدریس خصوصی حضوری در قم، لطفاً با شماره 09931434970 تماس بگیرید یا به صورت حضوری به دفتر ما مراجعه کنید.'
    }
];

export default function FAQ({ id }: { id: string }) {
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
            <section id={id} className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-gray-200 shadow-2xl bg-[url('https://www.transparenttextures.com/patterns/crosshatch.png')]">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <FadeIn>
                        <div className="text-center mb-12">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">پرسش و پاسخ‌های متداول (مشاوره حضوری در قم)</h2>
                            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 mx-auto rounded-full"></div>
                            <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4">پاسخ به سوالات شما درباره مشاوره کنکور حضوری در قم</p>
                        </div>
                    </FadeIn>

                    <div className="mt-10 max-w-3xl mx-auto divide-y divide-gray-200">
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
                    </div>
                </div>
            </section>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
        </ZoomIn>
    );
}
