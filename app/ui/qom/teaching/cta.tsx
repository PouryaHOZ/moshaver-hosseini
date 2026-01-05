'use client';
import Link from 'next/link';
import Image from 'next/image';
import { FadeIn, ZoomIn } from '@/app/ui/scroll-effector';
import eitaaImage from '@/public/icons/eitaa-colorful.svg';

export default function TeachingCTA({ id }: { id: string }) {
    const handleClick = () => {
        if (typeof window !== 'undefined' && (window as any).gtag) {
            (window as any).gtag('event', 'click_phone', {
                event_category: 'contact',
                event_label: 'تماس برای تدریس فیزیک و شیمی - دکتر حسینی',
            });
        }
    };

    return (
        <ZoomIn>
            <FadeIn>
                <div className='relative overflow-hidden' id={id}>
                    {/* Animated gradient background - Physics/Chemistry themed (Blue/Indigo) */}
                    <div className="absolute inset-0 bg-linear-to-br from-blue-100 via-indigo-50 to-emerald-100"></div>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.1),transparent_70%)] animate-pulse"></div>

                    <div className='relative z-10 flex flex-col border-y-4 border-blue-400 py-16 md:py-24 gap-12 md:gap-16 px-4 md:px-8'>
                        {/* Eitaa Channel Section */}
                        <div className="flex flex-col justify-center items-center gap-6 max-w-2xl mx-auto">
                            <div className="text-center">
                                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">یادگیری فیزیک و شیمی با دکتر حسینی</h3>
                                <p className="text-base sm:text-lg md:text-xl text-gray-700">برای مشاهده نمونه تدریس‌ها و نکات تستی و تشریحی فیزیک و شیمی، به کانال ایتای ما ملحق شوید!</p>
                            </div>
                            <Link
                                className="group relative size-20 md:size-24 rounded-full bg-white overflow-clip border-4 border-blue-400 shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 animate-[pulse-glow_3s_ease-in-out_infinite]"
                                title="لینک ایتا"
                                target="_blank"
                                href="https://web.eitaa.com/#@rah_sefid"
                            >
                                <div className="absolute inset-0 bg-linear-to-br from-blue-400 to-blue-500 opacity-0 group-hover:opacity-20 transition-opacity"></div>
                                <Image alt="لینک ایتای دکتر حسینی" src={eitaaImage} className="p-2" width={96} height={96} sizes="(max-width: 768px) 80px, 96px"/>
                            </Link>
                        </div>

                        {/* CTA Section */}
                        <div className="flex-col text-lg sm:text-xl md:text-2xl lg:text-3xl items-center flex gap-6 max-w-3xl mx-auto text-center">
                            <div className="space-y-4">
                                <p className="font-semibold text-gray-800 text-base sm:text-lg md:text-xl">تغییر در سطح درسی شما از همین جلسه اول شروع می‌شود!</p>
                                <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed">
                                    تدریس حرفه‌ای <span className="text-blue-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold">فیزیک و شیمی در قم</span> با متدی که مفاهیم را برایتان شیرین می‌کند!
                                </p>
                                <p className="text-gray-700 text-base sm:text-lg md:text-xl bg-blue-50/50 p-4 rounded-2xl border border-blue-200">
                                    جلسه اول برای ارزیابی سطح و شروع طوفانی <span className="text-emerald-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">تخفیف ویژه</span> دارد!
                                </p>
                            </div>

                            <a
                                onClick={handleClick}
                                href="tel:09931434970"
                                className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold text-base sm:text-lg md:text-xl lg:text-2xl px-8 sm:px-10 py-4 sm:py-5 rounded-full shadow-lg hover:bg-blue-700 hover:scale-105 transition-all duration-300 animate-[pulse-glow_2s_ease-in-out_infinite]"
                            >
                                📞 رزرو <span className="text-blue-100">جلسه تدریس در قم</span>
                            </a>
                            <Link
                                href="https://web.eitaa.com/#@rah_sefid"
                                target="_blank"
                                className="text-blue-700 font-bold border-2 border-blue-600 rounded-full text-base sm:text-lg md:text-xl lg:text-2xl px-6 sm:px-8 py-3 sm:py-4 mt-2 hover:bg-blue-50 transition-colors"
                            >
                                پیام در ایتا (دکتر حسینی)
                            </Link>
                        </div>

                        {/* Final Message */}
                        <div className="text-center max-w-4xl mx-auto">
                            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-blue-800 leading-relaxed">
                                نمره ۲۰ نهایی و بالاترین درصد کنکور دور از دسترس نیست.<br/>
                                <span className="text-blue-600">همین حالا با مدرس برتر فیزیک و شیمی قم تماس بگیرید و آینده درسی خود را بسازید!</span>
                            </h2>
                        </div>
                    </div>
                </div>
            </FadeIn>
        </ZoomIn>
    );
}

