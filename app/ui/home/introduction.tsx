import wavingHandIcon from '@/public/icons/waving-hand.svg';
import { FadeIn, ZoomIn } from '../scroll-effector';
import Image from 'next/image';
import { AcademicCapIcon, TrophyIcon, StarIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

export default function Introduction({ id }: { id: string }) {
    const experienceYears = new Date().getFullYear() - 2018;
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
                                <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent z-10 pointer-events-none"></div>
                                <video
                                    controls
                                    className="w-full h-[400px] md:h-[500px] object-cover relative z-0"
                                    src="/videos/introduction-video.mp4"
                                    poster="/img/introduction-image.webp"
                                    aria-label="ویدیو معرفی دکتر حسینی - مشاور کنکور"
                                    preload="none"
                                >
                                    {/* <track
                                        kind="captions"
                                        src="/videos/introduction-video-fa.vtt"
                                        srcLang="fa"
                                        label="فارسی"
                                        default
                                    /> */}
                                </video>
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
