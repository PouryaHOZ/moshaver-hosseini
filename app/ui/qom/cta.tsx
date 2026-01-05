'use client';
import Link from 'next/link';
import Image from 'next/image';
import { FadeIn, ZoomIn } from '@/app/ui/scroll-effector';
import eitaaImage from '@/public/icons/eitaa-colorful.svg';

export default function QomCTA({ id }: { id: string }) {
    const handleClick = () => {
        if (typeof window !== 'undefined' && (window as any).gtag) {
            (window as any).gtag('event', 'click_phone', {
                event_category: 'contact',
                event_label: 'تماس برای مشاوره حضوری قم - دکتر حسینی',
            });
        }
    };

    return (
        <ZoomIn>
            <FadeIn>
                <div className='relative overflow-hidden' id={id}>
                    {/* Animated gradient background - Qom/Consulting themed (Amber/Emerald) */}
                    <div className="absolute inset-0 bg-linear-to-br from-amber-100 via-emerald-50 to-amber-50"></div>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.15),transparent_70%)] animate-pulse"></div>

                    <div className='relative z-10 flex flex-col border-y-4 border-amber-400 py-16 md:py-24 gap-12 md:gap-16 px-4 md:px-8'>
                        {/* Eitaa Channel Section */}
                        <div className="flex flex-col justify-center items-center gap-6 max-w-2xl mx-auto">
                            <div className="text-center">
                                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">به جمع دانش‌آموزان موفق قم بپیوندید!</h3>
                                <p className="text-base sm:text-lg md:text-xl text-gray-700">برای مشاهده نتایج درخشان قبولی‌های قم و نکات مشاوره‌ای روزانه، در کانال ایتای ما عضو شوید.</p>
                            </div>
                            <Link
                                className="group relative size-20 md:size-24 rounded-full bg-white overflow-clip border-4 border-amber-400 shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 animate-[pulse-glow_3s_ease-in-out_infinite]"
                                title="لینک ایتا"
                                target="_blank"
                                href="https://web.eitaa.com/#@rah_sefid"
                            >
                                <div className="absolute inset-0 bg-linear-to-br from-amber-400 to-amber-500 opacity-0 group-hover:opacity-20 transition-opacity"></div>
                                <Image alt="لینک ایتای دکتر حسینی" src={eitaaImage} className="p-2" width={96} height={96} sizes="(max-width: 768px) 80px, 96px"/>
                            </Link>
                        </div>

                        {/* CTA Section */}
                        <div className="flex-col text-lg sm:text-xl md:text-2xl lg:text-3xl items-center flex gap-6 max-w-3xl mx-auto text-center">
                            <div className="space-y-4">
                                <p className="font-semibold text-gray-800 text-base sm:text-lg md:text-xl">تغییر سرنوشت کنکور شما از یک جلسه حضوری شروع می‌شود!</p>
                                <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed">
                                    بهترین <span className="text-amber-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold">مشاوره حضوری در قم</span> با برنامه‌ریزی شخصی‌سازی شده برای هر دانش‌آموز!
                                </p>
                                <p className="text-gray-700 text-base sm:text-lg md:text-xl bg-emerald-50/50 p-4 rounded-2xl border border-emerald-200">
                                    رزرو اولین جلسه <span className="text-emerald-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">رایگان</span> است! (ظرفیت محدود)
                                    </p>
                            </div>

                            <a
                                onClick={handleClick}
                                href="tel:09931434970"
                                className="inline-flex items-center gap-2 bg-amber-600 text-white font-bold text-base sm:text-lg md:text-xl lg:text-2xl px-8 sm:px-10 py-4 sm:py-5 rounded-full shadow-lg hover:bg-amber-700 hover:scale-105 transition-all duration-300 animate-[pulse-glow_2s_ease-in-out_infinite]"
                            >
                                📞 رزرو <span className="text-amber-100">مشاوره حضوری در قم</span>
                            </a>
                            <Link
                                href="https://web.eitaa.com/#@rah_sefid"
                                target="_blank"
                                className="text-amber-700 font-bold border-2 border-amber-600 rounded-full text-base sm:text-lg md:text-xl lg:text-2xl px-6 sm:px-8 py-3 sm:py-4 mt-2 hover:bg-amber-50 transition-colors"
                            >
                                ارتباط مستقیم در ایتا
                            </Link>
                        </div>

                        {/* Final Message */}
                        <div className="text-center max-w-4xl mx-auto">
                            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 leading-relaxed">
                                موفقیت در کنکور اتفاقی نیست، بلکه نتیجه یک انتخاب درست است.<br/>
                                <span className="text-amber-600">همین حالا با مشاور برتر قم تماس بگیرید و اولین قدم را محکم بردارید!</span>
                            </h2>
                        </div>
                    </div>
                </div>
            </FadeIn>
        </ZoomIn>
    );
}
