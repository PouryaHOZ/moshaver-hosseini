'use client';

import wavingHandIcon from '@/public/icons/waving-hand.svg';
import { FadeIn, ZoomIn } from '../scroll-effector';
import Image from 'next/image';
import { AcademicCapIcon, TrophyIcon, StarIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';
import VideoIntroductionPlayer from '../video-introduction-player';

export default function Introduction({ id }: { id: string }) {
    const experienceYears = new Date().getFullYear() - 2018;

    const handleCallClick = () => {
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', 'click_phone', {
            event_category: 'contact',
            event_label: 'تماس با دکتر حسینی',
            event_url: window.location.href,
            event_pos: 'inline',
          });
        }
    };
    const handleSmsClick = () => {
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', 'click_sms', {
            event_category: 'contact',
            event_label: 'ارسال پیامک با دکتر حسینی',
            event_url: window.location.href,
            event_pos: 'inline',
          });
        }
    };

    return (
        <ZoomIn>
            <FadeIn>
                <div id={id} className="pt-8 md:pt-12 relative overflow-hidden border-b-4 border-emerald-200">
                    {/* Gradient Background */}
                    <div className="absolute inset-0 bg-linear-to-br from-amber-50 via-emerald-50 to-blue-50 opacity-80"></div>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(245,158,11,0.1),transparent_50%)]"></div>

                    <div className="relative z-10 md:flex md:flex-row-reverse items-center gap-8 px-4 md:px-8 py-12 md:py-16 max-w-7xl mx-auto">
                        {/* Video Container */}
                        <div className="flex-1 relative">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                                {/* Gradient overlay - pointer-events-none allows clicks to pass through */}
                                <VideoIntroductionPlayer ariaLabel="ویدیو معرفی دکتر حسینی - مشاور کنکور در سراسر کشور" />
                                {/* Badge - also needs pointer-events-none except for the badge itself */}
                                <div className="absolute top-4 right-4 z-20 pointer-events-none">
                                    <div className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-gray-800 pointer-events-auto">
                                        معرفی دکتر حسینی
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className='flex flex-col gap-6 justify-center flex-1 mt-8 md:mt-0 text-center'>
                            <div className="flex items-center gap-3 mb-2">
                                <Image src={wavingHandIcon} alt="دکتر حسینی - مشاور کنکور کشوری" className="size-10 md:size-12 animate-[float_3s_ease-in-out_infinite]" width={48} height={48} sizes="(max-width: 768px) 40px, 48px" />
                                <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight'>
                                    سلام! من <span className="text-gradient">دکتر حسینی</span> هستم
                                    <span className="block text-xl sm:text-2xl md:text-3xl mt-2 text-gray-700 font-extrabold">بهترین مشاور کنکور در سراسر کشور (تلفنی و آنلاین)</span>
                                </h1>
                            </div>

                            <div className="space-y-4 md:space-y-5">
                                <div className='text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed flex flex-wrap items-center gap-2 md:gap-3 justify-center'>
                                    <span className='inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-full font-semibold text-sm sm:text-base md:text-lg'>مشاوره تلفنی کنکور از تمام ایران</span>
                                    <span className="text-gray-500 text-sm sm:text-base">|</span>
                                    <span className='inline-flex items-center gap-2 px-3 py-1.5 bg-amber-100 text-amber-700 rounded-full font-semibold text-sm sm:text-base md:text-lg'>برنامه‌ریزی شخصی آنلاین در ایتا و تلگرام</span>
                                    <span className="text-gray-500 text-sm sm:text-base">|</span>
                                    <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full font-semibold text-sm sm:text-base md:text-lg">دسترسی به رتبه برترها بدون محدودیت مکان</span>
                                </div>

                                <div className='flex flex-col gap-2 mx-2'>
                                    <div className='bg-amber-50 p-4 rounded-2xl border border-amber-200'>
                                        <span className='text-xl md:text-2xl font-bold text-gray-700'>برای تماس و دریافت مشاوره بر شماره <a onClick={handleCallClick} href="tel:09931434970" dir='ltr' className="text-3xl md:text-5xl inline-block text-transparent bg-clip-text bg-linear-to-br from-amber-500 to-amber-700 font-bold">0993 143 4970</a> کلیک کنید!</span>
                                    </div>
                                    <div className='bg-emerald-100 p-4 rounded-2xl border border-emerald-200'>
                                        <a onClick={handleSmsClick} href="sms:09931434970?body=نام%20و%20نام%20خانوادگی:%0A%20رشته%20تحصیلی:%0A%20پایه:%0A%20پیام%20را%20پر%20کنید%20و%20بفرستید.%20به%20زودی%20با%20شما%20تماس%20میگیریم!"
                                            className='text-xl md:text-2xl font-bold text-gray-700 block'>یا برای <span className='text-transparent bg-clip-text bg-linear-to-br from-emerald-400 to-emerald-600'>ارسال پیامک</span> برای تماس مشاور کلیک کنید.</a>
                                    </div>
                                </div>

                                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 leading-relaxed flex flex-wrap items-center gap-2 md:gap-3">
                                    <span>با بیش از</span>
                                    <span className="inline-flex items-center justify-center size-12 sm:size-14 md:size-16 lg:size-20 bg-linear-to-br from-emerald-500 to-emerald-600 text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold rounded-2xl shadow-lg">
                                        {experienceYears}
                                    </span>
                                    <span>سال تجربه تدریس و مشاوره کنکور در:</span>
                                    <span className='inline-block px-3 py-1.5 bg-amber-500 text-white rounded-full font-semibold text-sm sm:text-base md:text-lg'>تیزهوشان و نمونه دولتی <b>تهران</b> و قم</span>
                                    <span className='inline-block px-3 py-1.5 bg-green-500 text-white rounded-full font-semibold shadow-md text-sm sm:text-base md:text-lg'>موسسات معتبر کنکوری <b>تهران</b></span>
                                    <span className='inline-block px-3 py-1.5 bg-blue-500 text-white rounded-full font-semibold shadow-md text-sm sm:text-base md:text-lg'>مدرسه ماندگار امام صادق قم و موسسات کنکوری قم</span>
                                    <span className='inline-block px-3 py-1.5 bg-purple-500 text-white rounded-full font-semibold shadow-md text-sm sm:text-base md:text-lg'>موسسه مشاوره کنکور راه سفید</span>
                                    <span className='text-gray-500 text-sm sm:text-base'>و</span>
                                    <span className='text-amber-600 font-bold text-sm sm:text-base md:text-lg'>ارائه بهترین مشاوره تخصصی کنکور با سوابق درخشان</span>
                                </p>
                            </div>

                            {/* Trust Badges */}
                            <div className="flex flex-wrap gap-2 md:gap-3 mt-6">
                                <div className="trust-badge">
                                    <AcademicCapIcon className="size-4 md:size-5 text-amber-600" />
                                    <span className="text-xs sm:text-sm md:text-base font-semibold text-gray-700">دبیر رسمی آموزش و پرورش</span>
                                </div>
                                <div className="trust-badge">
                                    <TrophyIcon className="size-4 md:size-5 text-emerald-600" />
                                    <span className="text-xs sm:text-sm md:text-base font-semibold text-gray-700">مشاور موفق</span>
                                </div>
                                <div className="trust-badge">
                                    <StarIcon className="size-4 md:size-5 text-amber-500" />
                                    <span className="text-xs sm:text-sm md:text-base font-semibold text-gray-700">مدرس تیزهوشان</span>
                                </div>
                            </div>
                            <Link href="#services" className="mt-8 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-amber-600 hover:bg-amber-700 shadow-lg transition-all duration-300">
                                خدمات مشاوره و تدریس دکتر حسینی را مشاهده کنید
                            </Link>
                        </div>
                    </div>
                </div>
            </FadeIn>
        </ZoomIn>
    );
}
