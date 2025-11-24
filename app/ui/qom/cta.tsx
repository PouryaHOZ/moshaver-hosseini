'use client'
import Link from "next/link";
import Image from "next/image";
import { FadeIn, ZoomIn } from "../scroll-effector";
import eitaaImage from '@/public/icons/eitaa-colorful.svg';
export default function CTA({ id }: { id: string }){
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

                        {/* CTA Section */}
                        <div className="flex-col text-lg sm:text-xl md:text-2xl lg:text-3xl items-center flex gap-6 max-w-3xl mx-auto text-center">
                            <div className="space-y-4">
                                <p className="font-semibold text-gray-800 text-base sm:text-lg md:text-xl">یک جلسه مشاوره حضوری در قم کافیست تا تفاوت را حس کنید!</p>
                                <p className="text-gray-700 text-base sm:text-lg md:text-xl">
                                    ما موفقیت شما در کنکور را <span className="text-amber-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">تضمین</span> می‌کنیم!
                                </p>
                                <p className="text-gray-700 text-base sm:text-lg md:text-xl">
                                    اولین جلسه مشاوره حضوری شما <span className="text-emerald-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">رایگان</span> است!
                                </p>
                            </div>
                            
                            <a 
                                onClick={handleClick} 
                                href="tel:09931434970"
                                className="btn-primary text-base sm:text-lg md:text-xl lg:text-2xl px-6 sm:px-8 py-3 sm:py-4 mt-4 animate-[pulse-glow_2s_ease-in-out_infinite]"
                            >
                                📞 رزرو مشاوره حضوری <span className="text-emerald-100">رایگان</span> در قم
                            </a>
                        </div>

                        {/* Final Message */}
                        <div className="text-center max-w-4xl mx-auto">
                            <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-amber-700 leading-relaxed">
                                برای شروع یک مسیر موفقیت‌آمیز در کنکور، همین حالا برای رزرو مشاوره حضوری در قم با ما تماس بگیرید و اولین قدم رو به سوی آینده‌ای درخشان بردارید!
                            </h1>
                        </div>
                    </div>
                </div>
            </FadeIn>
        </ZoomIn>
    )
}