'use client';
import { FadeIn, ZoomIn } from '../scroll-effector';
import { Disclosure } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

const faqs = [
    {
        question: 'مشاوره تلفنی دکتر حسینی برای دانش‌آموزان خارج از قم چگونه برگزار می‌شود؟',
        answer: 'مشاوره برای سراسر کشور به صورت **تلفنی و آنلاین** (در پلتفرم‌های ایتا و تلگرام) برگزار می‌شود. دانش‌آموزان در هر کجای ایران که باشند، می‌توانند برنامه شخصی دریافت کرده و گزارش‌کار روزانه خود را برای دکتر حسینی ارسال کنند.'
    },
    {
        question: 'آیا کیفیت مشاوره تلفنی با مشاوره حضوری متفاوت است؟',
        answer: 'خیر، متد برنامه‌ریزی و محتوای جلسات کاملاً یکسان است. تنها تفاوت در بستر ارتباطی است. ما با استفاده از **تماس‌های منظم هفتگی و بررسی دقیق گزارش‌کارها**، همان خروجی و انگیزه جلسات حضوری را برای دانش‌آموزان ملی ایجاد می‌کنیم.'
    },
    {
        question: 'هزینه مشاوره کنکور غیرحضوری دکتر حسینی چقدر است؟',
        answer: 'هزینه مشاوره ملی به صرفه‌تر از جلسات حضوری است تا دانش‌آموزان سراسر کشور به راحتی بتوانند از تخصص رتبه‌های برتر استفاده کنند. برای اطلاع از تعرفه ماهانه و سالانه، شماره **09931434970** را شماره‌گیری کنید.'
    },
    {
        question: 'چگونه می‌توانم اولین جلسه مشاوره رایگان تلفنی را رزرو کنم؟',
        answer: 'شما می‌توانید با شماره **09931434970** تماس بگیرید یا در ایتا به آدرس **@rah_sefid** پیام دهید. یک جلسه ارزیابی اولیه به صورت کاملاً رایگان برای شما هماهنگ خواهد شد.'
    },
    {
        question: 'آیا دکتر حسینی برای تمام رشته‌ها مشاوره تلفنی می‌دهد؟',
        answer: 'تمرکز اصلی دکتر حسینی بر روی **رشته‌های تجربی و ریاضی** است. به دلیل تسلط ایشان بر دروس فیزیک و شیمی و تجربه پزشکی، بهترین استراتژی‌های قبولی را برای این دو رشته ارائه می‌دهند.'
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
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">سوالات متداول مشاور کنکور و برنامه ریزی کنکور آنلاین و تلفنی</h2>
                            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 mx-auto rounded-full"></div>
                            <p className="text-gray-700 font-medium text-base sm:text-lg md:text-xl mt-4 leading-relaxed">
                                پاسخ به پرتکرارترین سوالات شما درباره نحوه ثبت‌نام، هزینه و متد برنامه‌ریزی غیرحضوری و مشاوره تلفنی دکتر حسینی.
                            </p>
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
