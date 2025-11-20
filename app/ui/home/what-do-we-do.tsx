import { FadeIn, ZoomIn } from "../scroll-effector";
import Image from 'next/image'
import classIcon from '@/public/icons/class.svg'
import supportingBussinessIcon from '@/public/icons/supporting-business-person.svg'
import stepUpMaleIcon from '@/public/icons/step-up-male.svg'
import bookGiftIcon from '@/public/icons/book-gift.svg'
import testExamIcon from '@/public/icons/test-exam.svg'
import fireRunIcon from '@/public/icons/fire-run.svg'
import maleStudentStudyingIcon from '@/public/icons/male-student-studying.svg'
import manToConsultIcon from '@/public/icons/man-to-consult.svg'
import teachingIcon from '@/public/icons/teacher-male-giving-a-lesson.svg'

function WhatDoWeDoElement({info}:{info: {title:string, alt:string, icon:string, descriptionA:string, descriptionB?:string}}) {
    return(<FadeIn><div className="flex flex-1 gap-5 flex-col items-center">
        <Image quality={85} className="size-64" src={info.icon} alt={info.alt}/>
        <h1 className="text-2xl font-bold text-center">{info.title}</h1>
        <h2 className="text-xl font-bold text-center text-slate-700">
        {info.descriptionA}
        </h2>
        {info.descriptionB &&
        <h2 className="text-2xl font-bold text-center text-emerald-700">
         {info.descriptionB}
        </h2>}
        </div></FadeIn>)
}
export default function WhatDoWeDo(){
    const whatDoWeDoList = [
        {
            alt:"عکس مشاوره به دانش آموز کنکوری در قم",
            icon: manToConsultIcon,
            title: "مشاوره کنکور و هدایت تحصیلی",
            descriptionA: "با تجربه فراوان و دقت بالا - توسط مشاور مجرب دکتر حسینی - به صورت کاملا حرفه ای شما را برای رسیدن به اهدافتان راهنمایی می کنیم.",
            descriptionB: "شما تنها نیستید، من در هر قدم همراهتون هستم!"
        },{
            alt:"عکس تدریس در آموزشگاه کنکور قم",
            icon: classIcon,
            title: "تدریس حرفه ای فیزیک و شیمی، چه در منزل، چه در آموزشگاه!",
            descriptionA:"تمامی مباحث فیزیک و شیمی را از پایه تا پیشرفته به شما تدریس می‌کنم تا در کنکور و امتحانات نهایی بهترین نتیجه را بگیرید. تدریس برای پسران و دختران به‌صورت خصوصی و در منزل یا آموزشگاه، متناسب با نیاز شما انجام میشه."
        },
        {
            alt:"عکس ارتقا تحصیلی با مشاوره تحصیلی در قم",
            icon: stepUpMaleIcon,
            title: "مشاوره تحصیلی!",
            descriptionA: "برای موفقیت و قبولی در مدارس تیزهوشان و دیگر مدارس برتر، برنامه ریزی دقیق و هدفمند به شما ارائه میدم",
            descriptionB: "شما با یک مسیر مشخص، به بهترین نتایج خواهید رسید."
        },{
            alt:"عکس تمرین و آماده‌سازی دانش‌آموز برای کنکور و امتحانات نهایی",
            icon: maleStudentStudyingIcon,
            title: "آمادگی برای امتحانات نهایی و کنکور!",
            descriptionA:"تکنیک های تست زنی، روش های دادن امتحانات نهایی و شیوه خوندن دروس برای کنکور و امتحانات نهایی، همه این ها رو به شما یاد میدم تا بالاترین درصد ممکن و نمره 20 بگیرید!",
            descriptionB:"با این آموزش‌ها، شما رو برای هر آزمونی آماده می کنم!"
        },{
            alt:"عکس پشتیبانی و همراهی در مسیر کنکور و امتحانات نهایی",
            icon: supportingBussinessIcon,
            title: "پشتیبانی و پیگیری!",
            descriptionA:"در تمام طول مسیر همراه شما هستم تا هر سوالی یا چالشی براتون پیش اومد، حل کنم و در اینکه با برنامه پیش برید، کمک میکنم. با انگیزه و انرژی مثبت همیشه کنار شما هستم!",
            descriptionB:"یک جلسه کافیست تا تفاوت را حس کنید!"
        },
    ]
    return(<ZoomIn><div className="flex border-t-4 border-amber-200 px-2 flex-col leading-loose gap-16 bg-gradient-to-b from-white to-gray-50 py-16 md:py-24">
        <FadeIn>
            <div className="text-center mb-12">
                <h2 className="font-bold text-gray-800 text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4">خدمات ما</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 mx-auto rounded-full"></div>
                <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4">با کیفیت ترین خدمات مشاوره و تدریس برای موفقیت شما</p>
            </div>
        </FadeIn>
        <div className="flex gap-6 flex-wrap items-center justify-center max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-1 gap-12 flex-wrap justify-evenly">
            <FadeIn>
                <div className="card-modern p-6 md:p-8 group">
                    <div className="flex gap-5 flex-col items-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-amber-200 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                            <Image quality={75} className="size-32 md:size-36 relative z-10 group-hover:scale-110 transition-transform duration-300" src={manToConsultIcon} alt="عکس مشاوره"/>
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 group-hover:text-amber-600 transition-colors">مشاوره کنکور و هدایت تحصیلی در قم</h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                        با <span className="text-emerald-600 font-semibold">تجربه فراوان و دقت بالا</span> - توسط مشاور <span className="bg-amber-400 px-2 py-0.5 rounded text-white font-semibold">مجرب</span> دکتر حسینی - به صورت <span className="border-b-2 border-emerald-500 font-semibold">کاملا حرفه ای</span> شما را برای رسیدن به اهدافتان راهنمایی می کنیم.
                        </p>
                    </div>
                </div>
            </FadeIn>
        </div>
        <div className="flex flex-col md:flex-1 gap-12 flex-wrap justify-evenly">
            <FadeIn>
                <div className="card-modern p-6 md:p-8 group">
                    <div className="flex gap-5 flex-col items-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-emerald-200 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                            <Image quality={75} className="size-32 md:size-36 relative z-10 group-hover:scale-110 transition-transform duration-300" src={stepUpMaleIcon} alt="نماد ترقی"/>
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 group-hover:text-emerald-600 transition-colors">برنامه ریزی هفتگی و گزارش کار</h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                        برای شما <span className="text-amber-600 font-semibold">برنامه ریزی هفتگی</span> انجام می دهیم و <span className="text-emerald-600 font-semibold">گزارش کار</span> به صورت <span className="border-b-2 border-dashed border-amber-500 font-semibold">منظم</span> میگیریم تا به طور <span className="bg-amber-400 px-2 py-0.5 rounded text-white font-semibold">دقیق</span> روندتان را بررسی کنیم. اینگونه با <span className="text-sky-600 font-semibold">اطمینان خاطر</span> و با <span className="text-emerald-600 font-semibold">روندی منظم</span> به سوی <span className="text-xl text-red-500 font-bold">موفقیت</span> قدم بر میدارید!
                        </p>
                    </div>
                </div>
            </FadeIn>
        </div>
        </div>
        <div className="flex flex-col gap-12 flex-wrap justify-evenly w-full">
            <FadeIn>
                <div className="card-modern p-6 md:p-8 group max-w-2xl mx-auto">
                    <div className="flex gap-5 flex-col items-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-red-200 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                            <Image quality={75} className="size-32 md:size-36 relative z-10 group-hover:scale-110 transition-transform duration-300" src={testExamIcon} alt="آموزش روش های تستی"/>
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 group-hover:text-red-600 transition-colors">آموزش روش های تستی - تشریحی</h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                        به شما راه و روش <span className="text-amber-600 text-lg sm:text-xl md:text-2xl font-bold">20 نهایی</span> و <span className="text-red-500 text-lg sm:text-xl md:text-2xl font-bold">100 کنکور</span> را می آموزیم تا موفقیتتان را تضمین کنیم!
                        </p>
                    </div>
                </div>
            </FadeIn>
        </div>
        <div className="flex gap-6 flex-wrap items-center justify-center w-full">
        <div className="flex flex-col md:flex-1 gap-12 flex-wrap justify-evenly">
            <FadeIn>
                <div className="card-modern p-6 md:p-8 group h-full">
                    <div className="flex gap-5 flex-col items-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-yellow-200 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                            <Image quality={75} className="size-32 md:size-36 relative z-10 group-hover:scale-110 transition-transform duration-300" src={bookGiftIcon} alt="معرفی منابع"/>
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 group-hover:text-yellow-600 transition-colors">معرفی منابع تستی - تشریحی</h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                        <span className="text-yellow-600 font-semibold">بهترین و مناسب ترین</span> منابع تستی - تشریحی را به شما معرفی می کنیم تا بتوانید متناسب با سطحتان <span className="text-emerald-600 font-semibold">بهترین عملکرد</span> را در سال کنکورتان داشته باشید!
                        </p>
                    </div>
                </div>
            </FadeIn>
        </div>
        <div className="flex flex-col md:flex-1 gap-12 flex-wrap justify-evenly">
            <FadeIn>
                <div className="card-modern p-6 md:p-8 group h-full">
                    <div className="flex gap-5 flex-col items-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-blue-200 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                            <Image quality={75} className="size-32 md:size-36 relative z-10 group-hover:scale-110 transition-transform duration-300" src={teachingIcon} alt="تدریس فیزیک و شیمی"/>
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 group-hover:text-blue-600 transition-colors">تدریس فیزیک و شیمی در قم - حضوری و خصوصی</h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                            آموزش های <span className="text-emerald-600 text-base sm:text-lg md:text-xl font-semibold">حضوری</span> دروس <span className="px-2 py-1 bg-amber-400 rounded text-white font-semibold text-sm sm:text-base">فیزیک و شیمی</span> در <span className="text-red-500 text-lg sm:text-xl md:text-2xl font-bold">قم</span> برگزار میکنیم - دخترانه و پسرانه - در موسسات کنکوری، یا حتی در خانه!
                            <br/>
                            <span className="text-sky-600 text-base sm:text-lg md:text-xl font-semibold">هم به صورت تستی و هم تشریحی</span>
                        </p>
                    </div>
                </div>
            </FadeIn>
        </div>
        </div>
        <div className="flex flex-col gap-12 flex-wrap justify-evenly w-full">
            <FadeIn>
                <div className="card-modern p-6 md:p-8 group max-w-2xl mx-auto">
                    <div className="flex gap-5 flex-col items-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-purple-200 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                            <Image quality={75} className="size-32 md:size-36 relative z-10 group-hover:scale-110 transition-transform duration-300" src={fireRunIcon} alt="آموزش تمرکز و انگیزه"/>
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800 group-hover:text-purple-600 transition-colors">آموزش روش های تمرکز و ایجاد انگیزه</h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-600 leading-relaxed">
                        تکنیک های مقابله با <span className="text-red-500 text-base sm:text-lg md:text-xl font-semibold">استرس و اضطراب</span> و <span className="text-emerald-600 text-base sm:text-lg md:text-xl font-semibold">افزایش تمرکز</span> به شما می آموزیم و مشاوره های <span className="text-sky-600 text-base sm:text-lg md:text-xl font-semibold">انگیزشی</span> میدهیم تا بازده را به <span className="text-emerald-600 text-lg sm:text-xl md:text-2xl font-bold">حداکثر</span> برسانیم!
                        </p>
                    </div>
                </div>
            </FadeIn>
        </div>
    </div></ZoomIn>)
}