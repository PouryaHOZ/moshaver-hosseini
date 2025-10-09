'use client'
import { FadeIn, ZoomIn } from "../scroll-effector";
export default function CTA(){
    const handleClick = () => {
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', 'click_phone', {
            event_category: 'contact',
            event_label: 'تماس با دکتر حسینی',
          });
        }
    };
    return (<ZoomIn><FadeIn><div className='flex flex-col py-16 gap-24 bg-amber-50'>
        <h1 className="text-2xl font-bold text-amber-600 text-center">
        برای شروع یک مسیر موفقیت‌آمیز در کنکور، همین حالا تماس بگیرید و اولین قدم رو به سوی آینده‌ای درخشان بردارید!
        </h1>
        <h2 className="text-xl font-bold text-amber-600 text-center">
            مطمئن باشید، یک جلسه کافیه تا تفاوت رو حس کنید!
            <br/>
            <span className="text-emerald-500 text-3xl">این جلسه رو مهمونم باشید!</span>
        </h2>
        <h2 className="text-2xl font-bold text-amber-600 text-center">
            برای تماس بر روی شماره زیر کلیک کنید!
        </h2>
        <a onClick={handleClick} href="tel:09931434970"><h2 className="text-5xl font-bold text-slate-700 font-morvarid text-center">09931434970</h2></a>
    </div>
    </FadeIn></ZoomIn>)
}