import { PhoneIcon, AcademicCapIcon, TrophyIcon, StarIcon } from '@heroicons/react/24/solid';
import Image from 'next/image';
import eitaaIcon from '@/public/icons/eitaa.svg';
import profile from '@/public/img/profile.webp';
import divarIcon from '@/public/icons/divar.svg';
import { FadeIn, ZoomIn } from '../ui/scroll-effector';
import type { Metadata } from 'next';
import Link from 'next/link';
import QomSchema from '../ui/qom-schema';
import { JsonLd } from '../ui/json-ld';
import { webPageSchema } from '../lib/schema-data';

export const metadata: Metadata = {
  title: 'تماس با دکتر حسینی | رزرو مشاوره کنکور و کلاس فیزیک و شیمی در قم',
  description: 'راه‌های ارتباطی با دکتر محمدمهدی حسینی جهت رزرو وقت مشاوره حضوری در قم یا تلفنی سراسر کشور. تماس مستقیم: 09931434970. آدرس دفتر قم: زنبیل‌آباد (بلوار عراقی).',
  keywords: [
    'تماس با دکتر حسینی مشاور',
    'رزرو مشاوره کنکور قم',
    'آدرس دفتر دکتر حسینی قم',
    'شماره تلفن دکتر محمدمهدی حسینی',
    'مشاوره کنکور تجربی قم حضوری',
    'ثبت‌نام کلاس فیزیک و شیمی قم',
  ],
  openGraph: {
    title: 'تماس با دکتر حسینی | رزرو مشاوره و تدریس کنکور',
    description: 'جهت دریافت وقت مشاوره حضوری یا تلفنی و ثبت‌نام در کلاس‌های فیزیک و شیمی دکتر حسینی با شماره 09931434970 تماس بگیرید.',
    url: 'https://moshaverhosseini.ir/contactus',
  },
  alternates: {
    canonical: '/contactus',
  },
};

export default function ContactUs() {
    return (
        <ZoomIn>
            {/* G-04/V-11: /contactus gets LocalBusiness (same @id as /qom) + WebPage */}
            <JsonLd data={webPageSchema({
              path: '/contactus',
              name: 'تماس با دکتر حسینی - رزرو مشاوره کنکور در قم',
              description: 'راه‌های ارتباطی با دکتر محمدمهدی حسینی جهت رزرو وقت مشاوره حضوری در قم یا تلفنی سراسر کشور.',
              areaServed: { '@type': 'City', name: 'Qom' },
              about: { '@id': 'https://moshaverhosseini.ir/#organization' },
            })} />
            <QomSchema />
            <div className="min-h-screen pt-24 md:pt-28 pb-12 relative overflow-hidden">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-emerald-50 to-blue-50"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.1),transparent_70%)]"></div>

                <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8">
                    {/* Breadcrumbs */}
                    <div className="pt-4">
                        <nav aria-label="Breadcrumb" className="mb-4">
                            <ol className="flex items-center gap-2 text-sm text-gray-600">
                                <li>
                                    <Link href="/" className="hover:text-amber-600 transition-colors">صفحه اصلی</Link>
                                </li>
                                <li className="text-gray-500">/</li>
                                <li className="text-gray-800 font-semibold">تماس با ما</li>
                            </ol>
                        </nav>
                    </div>

                    {/* Header */}
                    <FadeIn>
                        <div className="text-center mb-12">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">تماس با دکتر حسینی - بهترین مشاور و مدرس کنکور در قم</h1>
                            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 mx-auto rounded-full"></div>
                            <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4">برای مشاوره کنکور، برنامه ریزی درسی و تدریس خصوصی فیزیک و شیمی با ما تماس بگیرید.</p>
                        </div>
                    </FadeIn>

                    {/* Profile Section */}
                    <FadeIn>
                        <div className="card-modern p-6 md:p-8 mb-12">
                            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-emerald-500 rounded-2xl blur-xl opacity-50"></div>
                                    <Image
                                        alt="دکتر محمدمهدی حسینی"
                                        className="relative z-10 rounded-2xl shadow-2xl w-64 md:w-80 h-auto object-cover border-4 border-white"
                                        src={profile}
                                        width={320}
                                        height={320}
                                        sizes="(max-width: 768px) 256px, 320px" priority={true}
                                        placeholder="blur"
                                    />
                                </div>
                                <div className="flex flex-col gap-4 flex-1 text-center md:text-right">
                                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-amber-600 to-emerald-600 bg-clip-text text-transparent">دکتر محمدمهدی حسینی</h2>
                                    <div className="space-y-2 text-base sm:text-lg md:text-xl text-gray-700">
                                        <p className="flex items-center gap-2 justify-center md:justify-end">
                                            <AcademicCapIcon className="size-6 text-amber-600"/>
                                            <span className="font-semibold">مشاور کنکور</span>
                                        </p>
                                        <p className="flex items-center gap-2 justify-center md:justify-end">
                                            <StarIcon className="size-6 text-emerald-600"/>
                                            <span className="font-semibold">مدرس فیزیک و شیمی</span>
                                        </p>
                                        <p className="flex items-center gap-2 justify-center md:justify-end">
                                            <TrophyIcon className="size-6 text-amber-500"/>
                                            <span className="font-semibold">دانشجوی پزشکی قم</span>
                                        </p>
                                    </div>
                                    <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 mt-4 leading-relaxed">
                                        سابقه تدریس و مشاوره موفق تعدادی از دانشجویان پزشکی و مهندسی
                                    </p>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Contact Methods */}
                    <FadeIn>
                        <div className="text-center mb-8">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">راه های ارتباطی</h2>
                            <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 mx-auto rounded-full"></div>
                        </div>
                    </FadeIn>

                    <div className="flex flex-col gap-8 items-center w-full">
                        {/* Phone */}
                        <FadeIn>
                            <div className="w-full flex justify-center">
                                <a
                                    href="tel:09931434970"
                                    className="group card-modern p-6 md:p-8 w-full max-w-md hover:scale-105 transition-transform block"
                                >
                                    <div className="flex flex-col md:flex-row items-center gap-4">
                                        <div className='rounded-full p-4 bg-gradient-to-br from-amber-400 to-amber-500 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all flex-shrink-0'>
                                            <PhoneIcon className='size-8 md:size-10 text-white'/>
                                        </div>
                                        <div className="text-center md:text-right flex-1">
                                            <p className="text-gray-600 text-sm mb-1">تماس مستقیم</p>
                                            <p className="text-2xl md:text-3xl font-bold text-gray-800 group-hover:text-amber-600 transition-colors">09931434970</p>
                                        </div>
                                    </div>
                                </a>
                            </div>
                        </FadeIn>

                        {/* Social Links */}
                        <FadeIn>
                            <div className="flex gap-6 justify-center">
                                <a
                                    rel="noopener"
                                    title="کانال ایتا"
                                    target="_blank"
                                    href="https://eitaa.com/rah_sefid"
                                    className="group card-modern p-6 hover:scale-110 transition-transform"
                                >
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="p-3 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-full shadow-lg group-hover:shadow-xl transition-all">
                                            <Image alt='کانال ایتای دکتر حسینی' src={eitaaIcon} className='size-8' width={32} height={32} sizes="32px"/>
                                        </div>
                                        <span className="text-sm font-semibold text-gray-700">کانال ایتا</span>
                                    </div>
                                </a>
                                <a
                                    rel="noopener"
                                    title="لینک دیوار"
                                    target="_blank"
                                    href="https://divar.ir/v/%D9%85%D8%B4%D8%A7%D9%88%D8%B1%D9%87-%DA%A9%D9%86%DA%A9%D9%88%D8%B1-%D8%AA%D8%AF%D8%B1%DB%8C%D8%B3-%D8%AE%D8%B5%D9%88%D8%B5%DB%8C-%D9%81%DB%8C%D8%B2%DB%8C%DA%A9-%D8%B4%DB%8C%D9%85%DB%8C-%D8%AF%D8%A7%D9%86%D8%B4%D8%AC%D9%88%DB%8C-%D9%BE%D8%B2%D8%B4%DA%A9%DB%8C/AayFbVEb"
                                      className="group card-modern p-6 hover:scale-110 transition-transform"
                                  >
                                      <div className="flex flex-col items-center gap-2">
                                          <div className="p-3 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full shadow-lg group-hover:shadow-xl transition-all">
                                              <Image src={divarIcon} alt="دیوار دکتر حسینی" className="size-8" width={32} height={32} sizes="32px"/>
                                          </div>
                                          <span className="text-sm font-semibold text-gray-700">دیوار</span>
                                      </div>
                                  </a>
                              </div>
                          </FadeIn>
                      </div>
                  </div>
              </div>
          </ZoomIn>
      );
  }
