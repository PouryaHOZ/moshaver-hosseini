import Link from "next/link";
import { FadeIn, ZoomIn } from "../scroll-effector";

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
                        <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
                            <Link href="/qom" className="decision-card group">
                                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 group-hover:text-amber-600 transition-colors mb-4">
                                    مشاور کنکور در قم
                                </h3>
                                <p className="text-base sm:text-lg text-gray-600 group-hover:text-gray-800 transition-colors">
                                    مشاوره حضوری و تدریس خصوصی فیزیک و شیمی در قم
                                </p>
                                <span className="mt-6 inline-block px-6 py-3 bg-amber-500 text-white rounded-lg shadow-md group-hover:bg-amber-600 transition-colors">
                                    جزئیات بیشتر
                                </span>
                            </Link>
                            <Link href="/national" className="decision-card group">
                                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 group-hover:text-emerald-600 transition-colors mb-4">
                                    مشاور کنکور در سراسر کشور (تلفنی)
                                </h3>
                                <p className="text-base sm:text-lg text-gray-600 group-hover:text-gray-800 transition-colors">
                                    مشاوره تلفنی و برنامه‌ریزی شخصی برای دانش‌آموزان از سراسر ایران
                                </p>
                                <span className="mt-6 inline-block px-6 py-3 bg-emerald-500 text-white rounded-lg shadow-md group-hover:bg-emerald-600 transition-colors">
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
