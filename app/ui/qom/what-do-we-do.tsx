import { FadeIn, ZoomIn } from '../scroll-effector';
import Image from 'next/image';
import stepUpMaleIcon from '@/public/icons/step-up-male.svg';
import bookGiftIcon from '@/public/icons/book-gift.svg';
import testExamIcon from '@/public/icons/test-exam.svg';
import fireRunIcon from '@/public/icons/fire-run.svg';
import manToConsultIcon from '@/public/icons/man-to-consult.svg';
import teachingIcon from '@/public/icons/teacher-male-giving-a-lesson.svg';

export default function WhatDoWeDo({ id }: { id: string }) {
    return (<ZoomIn><div id={id} className="relative flex px-2 flex-col leading-loose gap-16 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-200 via-red-200 to-yellow-100 py-16 md:py-24 shadow-2xl overflow-hidden border-b-4 border-amber-200">
        {/* Abstract shapes for visual interest */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-sky-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        <FadeIn>
            <div className="text-center mb-12 relative z-10">
                <h2 className="font-bold text-gray-800 text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4">خدمات ما</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 mx-auto rounded-full"></div>
                <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4">با کیفیت ترین خدمات مشاوره و تدریس برای موفقیت شما</p>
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
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 group-hover:text-amber-600 active:text-amber-600 transition-colors">مشاوره جامع کنکور و هدایت تحصیلی حضوری در قم (ریاضی و تجربی)</h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                        با <span className="text-emerald-600 font-semibold">تجربه فراوان و دقت بالا</span> - توسط مشاور <span className="bg-amber-400 px-2 py-0.5 rounded text-white font-semibold">مجرب</span> دکتر حسینی - به صورت <span className="border-b-2 border-emerald-500 font-semibold">کاملا حرفه ای و حضوری در قم</span> شما را برای رسیدن به اهدافتان راهنمایی می کنیم و بهترین <span className="font-bold text-sky-600">مسیر شغلی</span> را نشان میدهیم.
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
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 group-hover:text-emerald-600 active:text-emerald-600 transition-colors">برنامه ریزی هفتگی شخصی سازی شده و گزارش کار مستمر</h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                        برای شما <span className="text-amber-600 font-semibold">برنامه ریزی هفتگی</span> انجام می دهیم و <span className="text-emerald-600 font-semibold">گزارش کار</span> به صورت <span className="border-b-2 border-dashed border-amber-500 font-semibold">منظم</span> میگیریم تا به طور <span className="bg-amber-400 px-2 py-0.5 rounded text-white font-semibold">دقیق</span> روندتان را بررسی کنیم. اینگونه با <span className="text-sky-600 font-semibold">اطمینان خاطر</span> و با <span className="text-emerald-600 font-semibold">روندی منظم</span> به سوی <span className="text-xl text-red-500 font-bold">موفقیت</span> قدم بر میدارید!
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
                        به شما راه و روش <span className="text-amber-600 text-lg sm:text-xl md:text-2xl font-bold">20 نهایی</span> و <span className="text-red-500 text-lg sm:text-xl md:text-2xl font-bold">100 کنکور</span> را می آموزیم تا موفقیتتان را تضمین کنیم!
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
                        <span className="text-yellow-600 font-semibold">بهترین و مناسب ترین</span> منابع تستی - تشریحی را به شما معرفی می کنیم تا بتوانید متناسب با سطحتان <span className="text-emerald-600 font-semibold">بهترین عملکرد</span> را در سال کنکورتان داشته باشید!
                        </p>
                    </div>
                </div>
            </FadeIn>
        </div>
        <div className="flex flex-col md:flex-1 gap-12 flex-wrap justify-evenly">
            <FadeIn>
                <div className="card-modern p-6 md:p-8 group h-full">
                    <div className="flex gap-5 flex-col items-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-blue-200 rounded-full blur-xl opacity-50 group-hover:opacity-75 active:opacity-75 transition-opacity"></div>
                            <Image quality={75} className="size-32 md:size-36 relative z-10 group-hover:scale-110 active:scale-110 transition-transform duration-300" src={teachingIcon} alt="تدریس فیزیک و شیمی" width={144} height={144} sizes="(max-width: 768px) 128px, 144px"/>
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 group-hover:text-blue-600 active:text-blue-600 transition-colors">تدریس خصوصی فیزیک و شیمی حضوری در قم</h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                            آموزش های <span className="text-emerald-600 text-base sm:text-lg md:text-xl font-semibold">حضوری</span> دروس <span className="px-2 py-1 bg-amber-400 rounded text-white font-semibold text-sm sm:text-base">فیزیک و شیمی</span> در <span className="text-red-500 text-lg sm:text-xl md:text-2xl font-bold">قم</span> برگزار میکنیم - دخترانه و پسرانه - در موسسات کنکوری، یا حتی در خانه! هم به صورت تستی و هم تشریحی.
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
                            <div className="absolute inset-0 bg-purple-200 rounded-full blur-xl opacity-50 group-hover:opacity-75 active:opacity-75 transition-opacity"></div>
                            <Image quality={75} className="size-32 md:size-36 relative z-10 group-hover:scale-110 active:scale-110 transition-transform duration-300" src={fireRunIcon} alt="آموزش تمرکز و انگیزه" width={144} height={144} sizes="(max-width: 768px) 128px, 144px"/>
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 group-hover:text-purple-600 active:text-purple-600 transition-colors">آموزش روش های تمرکز، افزایش انگیزه و مدیریت استرس کنکور</h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                        تکنیک های مقابله با <span className="text-red-500 text-base sm:text-lg md:text-xl font-semibold">استرس و اضطراب</span> و <span className="text-emerald-600 text-base sm:text-lg md:text-xl font-semibold">افزایش تمرکز</span> به شما می آموزیم و مشاوره های <span className="text-sky-600 text-base sm:text-lg md:text-xl font-semibold">انگیزشی</span> میدهیم تا بازده را به <span className="text-emerald-600 text-lg sm:text-xl md:text-2xl font-bold">حداکثر</span> برسانیم!
                        </p>
                    </div>
                </div>
            </FadeIn>
        </div>
    </div></ZoomIn>);
}
