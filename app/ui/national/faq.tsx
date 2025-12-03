'use client';
import { FadeIn, ZoomIn } from '../scroll-effector';
import { Disclosure } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

const faqs = [
    {
        question: 'هزینه بهترین مشاور کنکور و مشاوره خصوصی کنکور چقدر است؟',
        answer: 'هزینه مشاوره کنکور و مشاوره خصوصی کنکور به نوع و تعداد جلسات بستگی دارد. برای اطلاعات دقیق‌تر و دریافت پکیج‌های مشاوره، لطفاً با بهترین مشاور کنکور تماس بگیرید. یک جلسه مشاوره اولیه رایگان نیز برای آشنایی بیشتر فراهم است.'
    },
    {
        question: 'نحوه برگزاری جلسات مشاوره کنکور و برنامه ریزی کنکور چگونه است؟',
        answer: 'پس از هماهنگی زمان، تماس از طریق شماره 09931434970 برقرار می‌شود. جلسات مشاوره کنکور به صورت فردی و متناسب با برنامه و نیازهای شما برگزار می‌گردد تا بهترین برنامه ریزی کنکور را داشته باشید.'
    },
    {
        question: 'مشاوره تحصیلی و مشاوره کنکور به چه صورت ارائه می‌شود؟',
        answer: 'مشاوره تحصیلی و مشاوره کنکور برای دانش‌آموزان سراسر کشور به صورت تلفنی و برای دانش‌آموزان قم به صورت حضوری ارائه می‌شود تا از هر مکانی به راحتی از خدمات برنامه ریزی کنکور، انتخاب رشته و مشاوره انگیزشی ما بهره‌مند شوید.'
    },
    {
        question: 'بهترین مشاور کنکور برای چه رشته‌هایی مشاوره ارائه می‌کند؟',
        answer: 'بهترین مشاور کنکور، مشاوره تخصصی برای کنکورهای سراسری رشته‌های تجربی و ریاضی را پوشش می‌دهد. خدمات ما شامل برنامه ریزی کنکور شخصی‌سازی شده، آموزش تکنیک‌های تست‌زنی و مشاوره تخصصی انتخاب رشته است.'
    },
    {
        question: 'چطور می‌توانم برای جلسه مشاوره خصوصی کنکور رزرو کنم؟',
        answer: 'برای رزرو جلسه مشاوره خصوصی کنکور رایگان اولیه، می‌توانید با شماره 09931434970 تماس بگیرید. همچنین می‌توانید از طریق کانال ایتای ما به آدرس @rah_sefid در ارتباط باشید و سوالات خود را مطرح کنید.'
    }
];

export default function NationalFAQ({ id }: { id: string }) {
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
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">پرسش و پاسخ‌های متداول (مشاور کنکور و برنامه ریزی کنکور)</h2>
                            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 mx-auto rounded-full"></div>
                            <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4">پاسخ به سوالات شما درباره مشاور کنکور و برنامه ریزی کنکور در سراسر کشور</p>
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
