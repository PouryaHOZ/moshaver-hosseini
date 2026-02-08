import wavingHandIcon from '@/public/icons/waving-hand.svg';
import { FadeIn, ZoomIn } from '../scroll-effector';
import Image from 'next/image';
import { AcademicCapIcon, TrophyIcon } from '@heroicons/react/24/solid';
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
                                <VideoIntroductionPlayer ariaLabel="ویدیو معرفی دکتر حسینی - مشاور کنکور" />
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
                                <Image src={wavingHandIcon} alt="دکتر حسینی - مشاور کنکور" className="size-10 md:size-12 animate-[float_3s_ease-in-out_infinite]" width={48} height={48} sizes="(max-width: 768px) 40px, 48px"/>
                                <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight'>
                                    سلام! من <span className="text-gradient">دکتر حسینی</span> هستم
                                    <span className="block text-xl sm:text-2xl md:text-3xl mt-2">
                                        <strong className="text-emerald-600">دانشجوی رتبه برتر پزشکی</strong> <span className="text-gray-400 font-normal">و</span> <strong className="text-amber-600">مشاور تخصصی کنکور</strong>
                                    </span>
                                </h1>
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

                            <div className="space-y-4 md:space-y-5">
                                <p className="text-lg sm:text-xl md:text-2xl text-gray-800 leading-relaxed">
                                    با بیش از {experienceYears} سال سابقه درخشان در تربیت رتبه‌های برتر مدارس <strong className="text-blue-600">تیزهوشان</strong>، <strong className="text-purple-600">نمونه دولتی</strong> و <strong className="text-indigo-600">ماندگار</strong>،
                                    در کنار شما هستم تا <strong className="text-emerald-700 decoration-emerald-200 decoration-4 underline-offset-4">کاملاً اصولی</strong> مسیر موفقیت را با هم طی کنیم.
                                </p>
                                <div className='text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed flex flex-wrap items-center justify-center gap-2 md:gap-3'>
                                    <span className='inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-900 rounded-full font-semibold'><strong>دانشجوی پزشکی</strong></span>
                                    <span className="text-gray-400">•</span>
                                    <span className='inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-900 rounded-full font-semibold'><strong>دبیر رسمی آموزش و پرورش</strong></span>
                                    <span className="text-gray-400">•</span>
                                    <span className='inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-900 rounded-full font-semibold'><strong>مدرس فیزیک و شیمی</strong></span>
                                </div>
                            </div>

                            {/* Trust Badges */}
                            <div className="flex flex-wrap justify-center gap-4 mt-4">
                                <div className="flex items-center gap-2 text-gray-700">
                                    <TrophyIcon className="size-6 text-emerald-600"/>
                                    <span className="font-bold">صدها قبولی پزشکی و مهندسی</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-700">
                                    <AcademicCapIcon className="size-6 text-blue-600"/>
                                    <span className="font-bold">متد برنامه‌ریزی اختصاصی</span>
                                </div>
                            </div>

                            <div className="mt-8">
                                <Link href="#decision-section" className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-xl text-white bg-linear-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 shadow-xl transition-all duration-300 hover:scale-105">
                                    مشاهده خدمات و رزرو وقت
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </FadeIn>
        </ZoomIn>
    );
}
