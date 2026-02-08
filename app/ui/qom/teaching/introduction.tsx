'use client';

import { AcademicCapIcon } from '@heroicons/react/24/solid';
import { FadeIn, ZoomIn } from '@/app/ui/scroll-effector';
import Image from 'next/image';

export default function Introduction({ id }: { id: string }) {
  const experienceYears = new Date().getFullYear() - 2018;
  const handleCallClick = () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'click_phone', {
        event_category: 'contact',
        event_label: 'تماس با دکتر حسینی',
        event_url: window.location.href,
        event_pos: 'inline',
      });
    }
  };
  const handleSmsClick = () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'click_sms', {
        event_category: 'contact',
        event_label: 'ارسال پیامک با دکتر حسینی',
        event_url: window.location.href,
        event_pos: 'inline',
      });
    }
  };
  return (
    <ZoomIn>
      <FadeIn>
        <div id={id} className="pt-8 md:pt-12 relative overflow-hidden border-b-4 border-emerald-200">
          {/* Backgrounds */}
          <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-emerald-50 to-amber-50 opacity-80"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.08),transparent_50%)]"></div>

          <div className="relative z-10 md:flex md:flex-row-reverse items-center gap-8 px-4 md:px-8 py-12 md:py-16 max-w-7xl mx-auto">
            {/* You can add a related image here (optional) */}
            <div className="flex-1 relative flex items-center justify-center">
              <Image src="/img/teaching-physics-c.png" alt="مدرس فیزیک و شیمی در قم" width={400} height={400} className="rounded-2xl shadow-2xl border-4 border-white object-cover" />
            </div>

            {/* Text Content */}
            <div className='flex flex-col gap-6 justify-center flex-1 mt-8 md:mt-0 text-center'>
              <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight'>
                تدریس حرفه ای <strong>فیزیک و شیمی در قم</strong>
                <span className="block text-xl sm:text-2xl md:text-3xl mt-2 text-gray-700">با <strong>دکتر حسینی</strong>، مدرس رسمی آموزش و پرورش</span>
              </h1>
              
              <div className='flex flex-col gap-2 mx-2'>
                <div className='bg-amber-50 p-4 rounded-2xl border border-amber-200'>
                  <span className='text-xl md:text-2xl font-bold text-gray-700'>برای تماس و دریافت مشاوره بر شماره <a onClick={handleCallClick} href="tel:09931434970" dir='ltr' className="text-3xl md:text-5xl inline-block text-transparent bg-clip-text bg-linear-to-br from-amber-500 to-amber-700 font-bold">0993 143 4970</a> کلیک کنید!</span>
                </div>
                <div className='bg-emerald-100 p-4 rounded-2xl border border-emerald-200'>
                  <a onClick={handleSmsClick} href="sms:09931434970?body=نام%20و%20نام%20خانوادگی:%0A%20رشته%20تحصیلی:%0A%20پایه:%0A%20پیام%20را%20پر%20کنید%20و%20بفرستید.%20به%20زودی%20با%20شما%20تماس%20میگیریم!"
                    className='text-xl md:text-2xl font-bold text-gray-700 block'>یا برای <span className='text-transparent bg-clip-text bg-linear-to-br from-emerald-400 to-emerald-600'>ارسال پیامک</span> برای تماس مشاور کلیک کنید.</a>
                </div>
              </div>

              <div className="space-y-4 md:space-y-5">
                <div className='text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed flex flex-wrap items-center gap-2 md:gap-3'>
                  <span className='inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full font-semibold text-sm sm:text-base md:text-lg'><strong>مدرس رسمی آموزش و پرورش</strong></span>
                  <span className="text-gray-500 text-sm sm:text-base">|</span>
                  <span className='inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded-full font-semibold text-sm sm:text-base md:text-lg'>تدریس در مدرسه ماندگار <strong>امام صادق قم</strong></span>
                  <span className="text-gray-500 text-sm sm:text-base">|</span>
                  <span className='inline-flex items-center gap-2 px-3 py-1.5 bg-amber-100 text-amber-700 rounded-full font-semibold text-sm sm:text-base md:text-lg'>تدریس در <strong>تیزهوشان تهران و قم</strong></span>
                  <span className="text-gray-500 text-sm sm:text-base">|</span>
                  <span className='inline-flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-full font-semibold text-sm sm:text-base md:text-lg'>تدریس در مدارس نمونه تهران و قم</span>
                </div>

                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 leading-relaxed flex flex-wrap items-center gap-2 md:gap-3">
                  <span>بیش از</span>
                  <span className="inline-flex items-center justify-center size-12 sm:size-14 md:size-16 lg:size-20 bg-linear-to-br from-blue-500 to-emerald-500 text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold rounded-2xl shadow-lg">
                    {experienceYears}
                  </span>
                  <span>سال سابقه موفق <strong>تدریس فیزیک و شیمی کنکور</strong></span>
                </p>
              </div>

              {/* Trust Badge */}
              <div className="flex flex-wrap gap-2 md:gap-3 mt-6 justify-center">
                <div className="trust-badge flex items-center gap-2 bg-white px-4 py-2 rounded-full text-gray-800 border border-emerald-600 shadow-md">
                  <AcademicCapIcon className="size-5 text-emerald-600" />
                  <span className="text-sm md:text-base font-semibold">مدرس رسمی آموزش و پرورش</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </ZoomIn>
  );
}
