import { FadeIn, ZoomIn } from '../scroll-effector';
import Image from 'next/image';
import stepUpMaleIcon from '@/public/icons/step-up-male.svg';
import bookGiftIcon from '@/public/icons/book-gift.svg';
import testExamIcon from '@/public/icons/test-exam.svg';
import fireRunIcon from '@/public/icons/fire-run.svg';
import manToConsultIcon from '@/public/icons/man-to-consult.svg';
import teachingIcon from '@/public/icons/teacher-male-giving-a-lesson.svg';
import Link from 'next/link';

export default function WhatDoWeDo({ id }: { id: string }) {
    return (<ZoomIn><div id={id} className="relative flex px-2 flex-col leading-loose gap-16 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-indigo-200 via-red-200 to-yellow-100 py-16 md:py-24 shadow-2xl overflow-hidden border-b-4 border-amber-200">
        {/* Abstract shapes for visual interest */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-sky-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        <FadeIn>
            <div className="text-center mb-12 relative z-10">
                <h2 className="font-bold text-gray-800 text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4">خدمات مشاوره کنکور و تدریس در قم</h2>
                <div className="w-24 h-1 bg-linear-to-r from-amber-500 to-emerald-500 mx-auto rounded-full"></div>
                <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4">با کیفیت ترین خدمات مشاوره تحصیلی و آموزش دروس اختصاصی در شهر قم</p>
            </div>
        </FadeIn>
        <div className="flex gap-6 flex-wrap items-center justify-center max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-1 gap-12 flex-wrap justify-evenly">
            <FadeIn>
                <div className="card-modern p-6 md:p-8 group">
                    <div className="flex gap-5 flex-col items-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-amber-200 rounded-full blur-xl opacity-50 group-hover:opacity-75 active:opacity-75 transition-opacity"></div>
                            <Image quality={75} className="size-32 md:size-36 relative z-10 group-hover:scale-110 active:scale-110 transition-transform duration-300" src={manToConsultIcon} alt="عکس مشاوره" width={144} height={144} sizes="(max-width: 768px) 128px, 144px"/>
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 group-hover:text-amber-600 active:text-amber-600 transition-colors">مشاوره جامع کنکور و هدایت تحصیلی در قم (تجربی و ریاضی)</h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                        با <span className="text-emerald-600 font-semibold">تجربه و دقت بالا</span>، دکتر حسینی شما را به صورت <span className="border-b-2 border-emerald-500 font-semibold">کاملا حرفه ای و تخصصی</span> و همچنین <span className="bg-amber-400 px-2 py-0.5 rounded text-white font-semibold">حضوری در قم</span> مشاوره و راهنمایی می‌کند تا <span className="font-bold text-sky-600">بهترین عملکرد را داشته و به بهترین رتبه ممکن در کنکور</span> برسید.
                        </p>
                    </div>
                </div>
            </FadeIn>
        </div>
        <div className="flex flex-col md:flex-1 gap-12 flex-wrap justify-evenly">
            <FadeIn>
                <div className="card-modern p-6 md:p-8 group">
                    <div className="flex gap-5 flex-col items-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-emerald-200 rounded-full blur-xl opacity-50 group-hover:opacity-75 active:opacity-75 transition-opacity"></div>
                            <Image quality={75} className="size-32 md:size-36 relative z-10 group-hover:scale-110 active:scale-110 transition-transform duration-300" src={stepUpMaleIcon} alt="نماد ترقی" width={144} height={144} sizes="(max-width: 768px) 128px, 144px"/>
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 group-hover:text-emerald-600 active:text-emerald-600 transition-colors">برنامه ریزی کنکور و گزارش کار مستمر در قم</h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                        برای <span className="text-amber-600 font-semibold">برنامه ریزی هفتگی</span> و <span className="text-emerald-600 font-semibold">گزارش کار منظم</span> در قم، روندتان را <span className="bg-amber-400 px-2 py-0.5 rounded text-white font-semibold">دقیق</span> بررسی می‌کنیم تا با <span className="text-sky-600 font-semibold">اطمینان</span> به سوی <span className="text-xl text-red-500 font-bold">موفقیت</span> گام بردارید!
                        </p>
                    </div>
                </div>
            </FadeIn>
        </div>
        </div>
        <div className="flex flex-col gap-12 flex-wrap justify-evenly w-full">
            <FadeIn>
                <div className="card-modern p-6 md:p-8 group max-w-2xl mx-auto">
                    <div className="flex gap-5 flex-col items-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-red-200 rounded-full blur-xl opacity-50 group-hover:opacity-75 active:opacity-75 transition-opacity"></div>
                            <Image quality={75} className="size-32 md:size-36 relative z-10 group-hover:scale-110 active:scale-110 transition-transform duration-300" src={testExamIcon} alt="آموزش روش های تستی" width={144} height={144} sizes="(max-width: 768px) 128px, 144px"/>
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 group-hover:text-red-600 active:text-red-600 transition-colors">آموزش جامع روش های تستی و تشریحی کنکور</h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                        راه رسیدن به <span className="text-amber-600 text-lg sm:text-xl md:text-2xl font-bold">نمره 20 نهایی</span> و <span className="text-red-500 text-lg sm:text-xl md:text-2xl font-bold">درصد 100 کنکور</span> را می‌آموزیم تا موفقیتتان تضمین شود!
                        </p>
                    </div>
                </div>
            </FadeIn>
        </div>
        <div className="flex gap-6 flex-wrap items-center justify-center w-full">
        <div className="flex flex-col md:flex-1 gap-12 flex-wrap justify-evenly">
            <FadeIn>
                <div className="card-modern p-6 md:p-8 group h-full">
                    <div className="flex gap-5 flex-col items-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-yellow-200 rounded-full blur-xl opacity-50 group-hover:opacity-75 active:opacity-75 transition-opacity"></div>
                            <Image quality={75} className="size-32 md:size-36 relative z-10 group-hover:scale-110 active:scale-110 transition-transform duration-300" src={bookGiftIcon} alt="معرفی منابع" width={144} height={144} sizes="(max-width: 768px) 128px, 144px"/>
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 group-hover:text-yellow-600 active:text-yellow-600 transition-colors">معرفی بهترین منابع تستی و تشریحی کنکور</h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                        <span className="text-yellow-600 font-semibold">بهترین و مناسب ترین</span> منابع را معرفی می‌کنیم تا متناسب با سطحتان <span className="text-emerald-600 font-semibold">بهترین عملکرد</span> را در کنکور داشته باشید!
                        </p>
                    </div>
                </div>
            </FadeIn>
        </div>
        <div className="flex flex-col md:flex-1 gap-12 flex-wrap justify-evenly">
            <FadeIn>
                <div className="card-modern p-6 md:p-8 group h-full border-2 border-blue-200 bg-blue-50/30 hover:bg-blue-50 transition-colors shadow-lg hover:shadow-2xl">
                    <div className="flex gap-5 flex-col items-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-blue-200 rounded-full blur-xl opacity-50 group-hover:opacity-75 active:opacity-75 transition-opacity"></div>
                            <Image quality={75} className="size-32 md:size-36 relative z-10 group-hover:scale-110 active:scale-110 transition-transform duration-300" src={teachingIcon} alt="تدریس فیزیک و شیمی" width={144} height={144} sizes="(max-width: 768px) 128px, 144px"/>
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 group-hover:text-blue-600 active:text-blue-600 transition-colors">تدریس تخصصی فیزیک و شیمی در قم</h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                            آموزش دروس <span className="px-2 py-1 bg-blue-600 rounded text-white font-semibold text-sm sm:text-base">فیزیک و شیمی</span> به صورت <span className="text-blue-700 text-base sm:text-lg md:text-xl font-bold">حضوری در قم</span> برای مقاطع دهم، یازدهم، دوازدهم و کنکوری‌ها. با متد نوین <span className="text-sky-600 text-base sm:text-lg md:text-xl font-semibold">تستی و تشریحی</span>
                        </p>
                        <Link href="/qom/teaching" className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-full font-bold shadow-md hover:bg-blue-700 hover:scale-105 transition-all">
                            جزئیات بیشتر و رزرو کلاس
                        </Link>
                    </div>
                </div>
            </FadeIn>
        </div>
        </div>
        <div className="flex flex-col gap-12 flex-wrap justify-evenly w-full">
            <FadeIn>
                <div className="card-modern p-6 md:p-8 group max-w-2xl mx-auto">
                    <div className="flex gap-5 flex-col items-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-purple-200 rounded-full blur-xl opacity-50 group-hover:opacity-75 active:opacity-75 transition-opacity"></div>
                            <Image quality={75} className="size-32 md:size-36 relative z-10 group-hover:scale-110 active:scale-110 transition-transform duration-300" src={fireRunIcon} alt="آموزش تمرکز و انگیزه" width={144} height={144} sizes="(max-width: 768px) 128px, 144px"/>
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 group-hover:text-purple-600 active:text-purple-600 transition-colors">آموزش روش های تمرکز، افزایش انگیزه و مدیریت استرس کنکور</h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                        تکنیک های مقابله با <span className="text-red-500 text-base sm:text-lg md:text-xl font-semibold">استرس و اضطراب</span> و <span className="text-emerald-600 text-base sm:text-lg md:text-xl font-semibold">افزایش تمرکز</span> را می‌آموزیم و با مشاوره‌های <span className="text-sky-600 text-base sm:text-lg md:text-xl font-semibold">انگیزشی</span>، بازدهی شما را <span className="text-emerald-600 text-lg sm:text-xl md:text-2xl font-bold">حداکثر</span> می‌کنیم!
                        </p>
                    </div>
                </div>
            </FadeIn>
        </div>
    </div></ZoomIn>);
}
