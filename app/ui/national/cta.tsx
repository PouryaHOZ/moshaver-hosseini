'use client';
import Link from 'next/link';
import Image from 'next/image';
import { FadeIn, ZoomIn } from '../scroll-effector';
import eitaaImage from '@/public/icons/eitaa-colorful.svg';
export default function CTA({ id }: { id: string }) {
    const handleClick = () => {
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', 'click_phone', {
            event_category: 'contact',
            event_label: 'تماس با دکتر حسینی',
          });
        }
    };
    return (
        <ZoomIn>
            <FadeIn>
                <div className='relative overflow-hidden' id={id}>
                    {/* Animated gradient background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-amber-50 to-emerald-100"></div>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.2),transparent_70%)] animate-pulse"></div>

                    <div className='relative z-10 flex flex-col border-y-4 border-amber-300 py-16 md:py-24 gap-12 md:gap-16 px-4 md:px-8'>
                        {/* Eitaa Channel Section */}
                        <div className="flex flex-col justify-center items-center gap-6 max-w-2xl mx-auto">
                            <div className="text-center">
                                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">بهترین مشاوره کنکور را تجربه کنید!</h3>
                                <p className="text-base sm:text-lg md:text-xl text-gray-700">برای مشاهده مشاوره‌های حرفه‌ای و آشنایی با رویکرد دکتر حسینی در برنامه ریزی کنکور، از کانال ایتای ما بازدید کنید!</p>
                            </div>
                            <Link
                                className="group relative size-20 md:size-24 rounded-full bg-white overflow-clip border-4 border-amber-400 shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 animate-[pulse-glow_3s_ease-in-out_infinite]"
                                title="لینک ایتا"
                                target="_blank"
                                href="https://web.eitaa.com/#@rah_sefid"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-amber-500 opacity-0 group-hover:opacity-20 transition-opacity"></div>
                                <Image alt="لینک ایتای دکتر حسینی" src={eitaaImage} className="p-2" width={96} height={96} sizes="(max-width: 768px) 80px, 96px"/>
                            </Link>
                        </div>

                        {/* CTA Section */}
                        <div className="flex-col text-lg sm:text-xl md:text-2xl lg:text-3xl items-center flex gap-6 max-w-3xl mx-auto text-center">
                            <div className="space-y-4">
                                <p className="font-semibold text-gray-800 text-base sm:text-lg md:text-xl">یک جلسه مشاوره خصوصی کنکور کافیست تا تفاوت را حس کنید!</p>
                                <p className="text-gray-700 text-base sm:text-lg md:text-xl">
                                    ما موفقیت شما را در کنکور با <span className="text-amber-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">بهترین برنامه ریزی کنکور</span> تضمین می‌کنیم!
                                </p>
                                <p className="text-gray-700 text-base sm:text-lg md:text-xl">
                                    اولین جلسه مشاوره تحصیلی شما <span className="text-emerald-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">رایگان</span> است!
                                </p>
                            </div>

                            <a
                                onClick={handleClick}
                                href="tel:09931434970"
                                className="btn-primary text-base sm:text-lg md:text-xl lg:text-2xl px-6 sm:px-8 py-3 sm:py-4 mt-4 animate-[pulse-glow_2s_ease-in-out_infinite]"
                            >
                                📞 درخواست <span className="text-emerald-100">مشاوره کنکور رایگان</span>
                            </a>
                            <Link
                                href="https://web.eitaa.com/#@rah_sefid"
                                target="_blank"
                                className="btn-secondary text-base sm:text-lg md:text-xl lg:text-2xl px-6 sm:px-8 py-3 sm:py-4 mt-2"
                            >
                                ارتباط با بهترین مشاور کنکور از طریق ایتا
                            </Link>
                        </div>

                        {/* Final Message */}
                        <div className="text-center max-w-4xl mx-auto">
                            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-amber-700 leading-relaxed">
                                آینده درخشان شما در کنکور همینجاست! همین حالا با بهترین مشاور کنکور برای رزرو <span className="text-amber-600">مشاوره خصوصی کنکور</span> و <span className="text-amber-600">برنامه ریزی کنکور</span> خود تماس بگیرید و گام اول را قاطعانه بردارید!
                            </h2>
                        </div>
                    </div>
                </div>
            </FadeIn>
        </ZoomIn>
    );
}
