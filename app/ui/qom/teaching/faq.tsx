'use client';
import { FadeIn, ZoomIn } from '@/app/ui/scroll-effector';
import { Disclosure } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

const faqs = [
  {
    question: 'تدریس فیزیک و شیمی چگونه است؟',
    answer: 'تدریس فیزیک و شیمی کاملاً مفهومی، با استفاده از جدیدترین جزوات، حل نمونه سوالات متعدد و تمرکز بر متدهای تستی و تشریحی ارائه می‌گردد.'
  },
  {
    question: 'هزینه معلم فیزیک و شیمی چقدر هست؟',
    answer: 'هزینه کلاس خصوصی یا گروهی بسته به تعداد جلسات و محل برگزاری کلاس (آموزشگاه یا منزل) متغیر است. جهت اطلاع دقیق‌تر تماس بگیرید.'
  },
  {
    question: 'چگونه می توانم در این مورد مشاوره بگیرم؟',
    answer: 'شما می‌توانید از طریق تماس تلفنی با شماره‌ اعلام شده یا پیام در شبکه‌های اجتماعی، مشاوره رایگان دریافت کنید.'
  },
  {
    question: 'کلاس ها چگونه برگزاری می‌شوند؟',
    answer: 'کلاس‌ها به صورت خصوصی یا گروهی، حضوری در آموزشگاه‌های معتبر یا منزل دانش‌آموزان و با هماهنگی قبلی قابل برگزاری هستند.'
  },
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
      <section id={id} className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-blue-100 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">سوالات متداول تدریس فیزیک و شیمی</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-amber-500 mx-auto rounded-full"></div>
              <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4">متداول‌ترین سوالات درباره تدریس خصوصی فیزیک و شیمی</p>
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
                            className={`${open ? '-rotate-180' : 'rotate-0'} h-6 w-6 transform transition-transform duration-200 text-blue-500`}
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

