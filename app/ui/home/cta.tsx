'use client'
import Link from "next/link";
import Image from "next/image";
import { FadeIn, ZoomIn } from "../scroll-effector";
import eitaaImage from '@/public/icons/eitaa-colorful.svg';
export default function CTA(){
    const handleClick = () => {
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', 'click_phone', {
            event_category: 'contact',
            event_label: 'تماس با دکتر حسینی',
          });
        }
    };
    return (<ZoomIn><FadeIn><div className='flex flex-col border-2 border-dashed border-amber-200 py-16 gap-24 bg-amber-50 border-y-4'>
        <div className="flex flex-col justify-center items-center gap-4 px-4">
            <p className="text-2xl text-gray-700">برای دیدن و بررسی مشاوره های حرفه ای مان کافیست به کانال ایتای ما سر بزنید!</p>
            <Link className="size-16 rounded-full bg-white overflow-clip border-dashed border-2 border-amber-500" title="لینک ایتا" target="_blank" href="https://web.eitaa.com/#@rah_sefid"><Image alt="لینک ایتای دکتر حسینی" src={eitaaImage}/></Link>
        </div>
        <div className="flex-col text-2xl items-center flex gap-4">
            <p className="">یک جلسه کافیست تا تفاوت را حس کنید!</p>
            <p>موفقیتتان را <span className="text-amber-500 text-3xl">تضمین</span> می کنیم!</p>
            <p >این جلسه رو <span className="text-emerald-500 text-3xl">مهمونم</span> باشید!</p>
            <a onClick={handleClick} href="tel:09931434970"><h2 className="text-gray-500 border-dashed border-3 shadow-md text-3xl w-fit rounded-2xl border-amber-400 p-2">برای جلسه تلفنی <span className="text-emerald-500">رایگان</span> کلیک کنید!</h2></a>
        </div>
        <h1 className="text-2xl font-bold text-amber-600 text-center">
        برای شروع یک مسیر موفقیت‌آمیز در کنکور، همین حالا تماس بگیرید و اولین قدم رو به سوی آینده‌ای درخشان بردارید!
        </h1>
    </div>
    </FadeIn></ZoomIn>)
}