import { BeakerIcon, CalculatorIcon, UsersIcon } from '@heroicons/react/24/outline';
import { FadeIn, ZoomIn } from '@/app/ui/scroll-effector';

const services = [
  {
    icon: BeakerIcon,
    title: 'تدریس فیزیک کنکور',
    description: 'آموزش مفهومی و تستی فیزیک ویژه کنکور سراسری، همراه با ارائه جزوه و حل تمرینات متنوع برای تمام سطوح.'
  },
  {
    icon: CalculatorIcon,
    title: 'تدریس شیمی کنکور',
    description: 'آموزش کامل شیمی کنکور با جدیدترین متدهای آموزشی، بررسی سوالات پرتکرار و رفع اشکال تشریحی و تستی.'
  },
  {
    icon: UsersIcon,
    title: 'کلاس خصوصی یا گروهی در آموزشگاه',
    description: 'امکان برگزاری کلاس به صورت خصوصی (تک نفره) یا گروهی در موسسات معتبر آموزشی قم و همچنین آموزش در منزل.'
  },
];

export default function WhatDoWeDo({ id }: { id: string }) {
  return (
    <ZoomIn>
      <div id={id} className="relative flex px-2 flex-col leading-loose gap-16 bg-gradient-to-br from-blue-100 via-emerald-50 to-amber-100 py-16 md:py-24 shadow-2xl overflow-hidden border-b-4 border-amber-200">
        <FadeIn>
          <div className="text-center mb-12 relative z-10">
            <h2 className="font-bold text-gray-800 text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4">خدمات تدریس فیزیک و شیمی در قم (خصوصی و گروهی)</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-amber-500 mx-auto rounded-full"></div>
            <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4">آموزش حرفه‌ای و مفهومی <strong>دروس اختصاصی برای امتحانات نهایی و کنکور</strong> در شهر قم</p>
          </div>
        </FadeIn>
        <div className="flex gap-8 flex-wrap items-center justify-center max-w-6xl mx-auto px-4">
          {services.map(({ icon: Icon, title, description }) => (
            <FadeIn key={title}>
              <div className="card-modern p-8 flex flex-col items-center gap-5 group bg-white/80 hover:bg-white transition-all rounded-xl shadow-lg max-w-md w-full border border-emerald-100">
                <div className="mb-2"><Icon className="w-16 h-16 text-blue-500 group-hover:text-amber-500 transition-colors" /></div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 group-hover:text-blue-600 mb-2">{title}</h3>
                <p className="text-base md:text-lg text-gray-700 text-center leading-relaxed">{description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </ZoomIn>
  );
}
