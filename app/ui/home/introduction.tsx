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
                <div id={id} className="pt-24 md:pt-28 relative overflow-hidden border-b-4 border-emerald-200">
                    {/* Gradient Background */}
                    <div className="absolute inset-0 bg-linear-to-br from-amber-50 via-emerald-50 to-blue-50 opacity-80"></div>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(245,158,11,0.1),transparent_50%)]"></div>

                    <div className="relative z-10 md:flex items-center gap-8 px-4 md:px-8 py-12 md:py-16 max-w-7xl mx-auto">
                        {/* Text Content */}
                        <div className='flex flex-col gap-6 justify-center flex-1 mb-8 md:mb-0 text-center'>
                            <div className="flex items-center gap-3 mb-2">
                                <Image src={wavingHandIcon} alt="دکتر حسینی - مشاور کنکور" className="size-10 md:size-12 animate-[float_3s_ease-in-out_infinite]" width={48} height={48} sizes="(max-width: 768px) 40px, 48px"/>
                                <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight'>
                                    سلام! من <span className="text-gradient">حسینی</span> هستم
                                    <span className="block text-xl sm:text-2xl md:text-3xl mt-2 text-gray-900">بهترین مشاور کنکور تجربی و ریاضی (حضوری در قم و تلفنی در سراسر کشور)</span>
                                </h1>
                            </div>

                            <div className="space-y-4 md:space-y-5">
                                <div className='text-base sm:text-lg md:text-xl lg:text-2xl text-gray-900 leading-relaxed flex flex-wrap items-center gap-2 md:gap-3'>
                                    <span className='inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-100 text-emerald-900 rounded-full font-semibold text-sm sm:text-base md:text-lg'>دانشجوی پزشکی</span>
                                    <span className="text-gray-500 text-sm sm:text-base">و</span>
                                    <span className='inline-flex items-center gap-2 px-3 py-1.5 bg-amber-100 text-amber-900 rounded-full font-semibold text-sm sm:text-base md:text-lg'>بهترین مشاور کنکور با برنامه ریزی شخصی (حضوری و تلفنی)</span>
                                    <span className="text-gray-500 text-sm sm:text-base">و</span>
                                    <Link href="/qom/teaching" className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-900 rounded-full font-semibold text-sm sm:text-base md:text-lg hover:bg-blue-200 hover:scale-105 transition-all duration-300 border border-blue-200 shadow-sm">
                                        مدرس فیزیک و شیمی
                                    </Link>
                                </div>

                                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-900 leading-relaxed flex flex-wrap items-center gap-2 md:gap-3">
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
                                    <AcademicCapIcon className="size-4 md:size-5 text-amber-600"/>
                                    <span className="text-xs sm:text-sm md:text-base font-semibold text-gray-900">دبیر رسمی آموزش و پرورش</span>
                                </div>
                                <div className="trust-badge">
                                    <TrophyIcon className="size-4 md:size-5 text-emerald-600"/>
                                    <span className="text-xs sm:text-sm md:text-base font-semibold text-gray-900">مشاور موفق</span>
                                </div>
                                <div className="trust-badge">
                                    <StarIcon className="size-4 md:size-5 text-amber-500"/>
                                    <span className="text-xs sm:text-sm md:text-base font-semibold text-gray-900">مدرس تیزهوشان</span>
                                </div>
                            </div>
                            <Link href="#contact-cta" className="mt-8 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-amber-700 hover:bg-amber-800 shadow-lg transition-all duration-300">
                                همین حالا برای مشاوره رایگان تماس بگیرید!
                            </Link>
                        </div>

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
                    </div>
                </div>
            </FadeIn>
        </ZoomIn>
    );
}
