import Link from 'next/link';
import { FadeIn, ZoomIn } from '../scroll-effector';

export default function DecisionSection() {
    return (
        <ZoomIn>
            <FadeIn>
                <section id="decision-section" className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-indigo-100 shadow-xl border-b-4 border-blue-200">
                    <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-8">
                            خدمات مشاوره کنکور دکتر حسینی
                        </h2>
                        <p className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-12">
                            مسیر موفقیت خود را انتخاب کنید:
                        </p>
                        <div className="flex flex-col md:flex-row gap-6 lg:gap-8 justify-center items-stretch">
                            <Link href="/qom" className="decision-card group flex-1">
                                <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 group-hover:text-amber-600 transition-colors mb-4">
                                    مشاور کنکور در قم
                                </h3>
                                <p className="text-base text-gray-600 group-hover:text-gray-800 transition-colors">
                                    مشاوره حضوری و برنامه‌ریزی شخصی در شهر قم
                                </p>
                                <span className="mt-auto pt-6 inline-block px-6 py-3 bg-amber-500 text-white rounded-lg shadow-md group-hover:bg-amber-600 transition-colors">
                                    جزئیات بیشتر
                                </span>
                            </Link>

                            <Link href="/qom/teaching" className="decision-card group flex-1 border-2 border-blue-400 bg-blue-50/50 scale-105 shadow-2xl z-10">
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg animate-bounce">
                                    ویژه دانش‌آموزان قم
                                </div>
                                <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors mb-4">
                                    تدریس فیزیک و شیمی
                                </h3>
                                <p className="text-base text-gray-600 group-hover:text-gray-800 transition-colors">
                                    کلاس‌های تخصصی (تستی و تشریحی) برای نمره ۲۰ و درصد ۱۰۰
                                </p>
                                <span className="mt-auto pt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md group-hover:bg-blue-700 transition-colors font-bold">
                                    مشاهده ظرفیت و رزرو
                                </span>
                            </Link>

                            <Link href="/national" className="decision-card group flex-1">
                                <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 group-hover:text-emerald-600 transition-colors mb-4">
                                    مشاوره تلفنی و آنلاین
                                </h3>
                                <p className="text-base text-gray-600 group-hover:text-gray-800 transition-colors">
                                    برنامه‌ریزی شخصی و پیگیری مداوم برای تمام دانش‌آموزان ایران
                                </p>
                                <span className="mt-auto pt-6 inline-block px-6 py-3 bg-emerald-500 text-white rounded-lg shadow-md group-hover:bg-emerald-600 transition-colors">
                                    جزئیات بیشتر
                                </span>
                            </Link>
                        </div>
                    </div>
                </section>
            </FadeIn>
        </ZoomIn>
    );
}
