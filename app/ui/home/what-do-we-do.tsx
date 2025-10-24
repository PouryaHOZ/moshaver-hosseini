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
        <Image quality={1} className="size-64" src={info.icon} alt={info.alt}/>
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
    return(<ZoomIn><div className="flex border-t-4 px-2 flex-col leading-loose gap-20 bg-gray-50 py-16">
        <FadeIn><h2 className="font-bold text-gray-800 text-5xl text-center">خدمات ما</h2></FadeIn>
        <div className="flex gap-4 flex-wrap items-center justify-center">
        <div className="flex flex-col md:flex-1 gap-20 flex-wrap jusitify-evenly">
            <FadeIn><div className="flex gap-5 flex-col items-center">
                <Image quality={1} className="size-36" src={manToConsultIcon} alt="عکس مشاوره"/>
                <h3 className="text-2xl font-bold text-center text-gray-800">مشاوره کنکور و هدایت تحصیلی</h3>
                <h4 className="text-md font-bold text-center text-gray-600">
                با <span className="text-emerald-500">تجربه فراوان و دقت بالا</span> - توسط مشاور <span className="bg-amber-400 px-1">مجرب</span> دکتر حسینی - به صورت <span className="border- border-b-2 border-emerald-500">کاملا حرفه ای</span> شما را برای رسیدن به اهدافتان راهنمایی می کنیم.
                </h4>
            </div></FadeIn>
        </div>
        <div className="flex flex-col md:flex-1 gap-20 flex-wrap jusitify-evenly">
            <FadeIn><div className="flex gap-5 flex-col items-center">
                <Image quality={1} className="size-36" src={stepUpMaleIcon} alt="نماد ترقی"/>
                <h3 className="text-2xl font-bold text-center text-gray-800">برنامه ریزی هفتگی و گزارش کار</h3>
                <h4 className="text-md font-bold text-center text-gray-600">
                برای شما <span className="text-amber-500">برنامه ریزی هفتگی</span> انجام می دهیم و <span className="text-emerald-500">گزارش کار</span> به صورت <span className="border-b-2 border-dashed border-amber-500">منظم</span> میگیریم تا به طور <span className="bg-amber-400 px-1">دقیق</span> روندتان را بررسی کنیم. اینگونه با <span className="text-sky-500">اطمینان خاطر</span> و با <span className="text-emerald-500">روندی منظم</span> به سوی <span className="text-xl text-red-500">موفقیت</span> قدم بر میدارید!
                </h4>
            </div></FadeIn>
        </div>
        </div>
        <div className="flex flex-col gap-20 flex-wrap jusitify-evenly">
            <FadeIn><div className="flex gap-5 flex-col items-center">
                <Image quality={1} className="size-36" src={testExamIcon} alt="نماد ترقی"/>
                <h3 className="text-2xl font-bold text-center text-gray-800">آموزش روش های تستی - تشریحی</h3>
                <h4 className="text-md font-bold text-center text-gray-600">
                به شما راه و روش <span className="text-amber-500 text-xl">20 نهایی</span> و <span className="text-red-500 text-xl">100 کنکور</span> را می آموزیم تا موفقیتتان را تضمین کنیم!
                </h4>
            </div></FadeIn>
        </div>
        <div className="flex gap-4 flex-wrap items-center justify-center">
        <div className="flex flex-col md:flex-1 gap-20 flex-wrap jusitify-evenly">
            <FadeIn><div className="flex gap-5 flex-col items-center">
                <Image quality={1} className="size-36" src={bookGiftIcon} alt="نماد ترقی"/>
                <h3 className="text-2xl font-bold text-center text-gray-800">معرفی منابع تستی  - تشریحی</h3>
                <h4 className="text-md font-bold text-center text-gray-600">
                <span className="text-yellow-500">بهترین و مناسب ترین</span> منابع تستی - تشریحی را به شما معرفی می کنیم تا بتوانید متناسب با سطحتان <span className="text-emerald-400">بهترین عملکرد</span> را در سال کنکورتان داشته باشید!
                </h4>
            </div></FadeIn>
        </div>
        <div className="flex flex-col md:flex-1 gap-20 flex-wrap jusitify-evenly">
            <FadeIn><div className="flex gap-5 flex-col items-center">
                <Image quality={1} className="size-36" src={teachingIcon} alt="نماد آموزش"/>
                <h3 className="text-2xl font-bold text-center text-gray-800">تدریس فیزیک و شیمی - حضوری در قم</h3>
                <h4 className="text-md font-bold text-center text-gray-600">
                    آموزش های <span className="text-emerald-500 text-lg">حضوری</span> دروس <span className="px-1 bg-amber-400">فیزیک و شیمی</span> در <span className="text-red-400 text-xl">قم</span> برگزار میکنیم - دخترانه و پسرانه - در موسسات کنکوری، یا حتی در خانه!
                    <br/>
                    <span className="text-sky-500 text-xl">هم به صورت تستی و هم تشریحی</span>
                </h4>
            </div></FadeIn>
        </div>
        </div>
        <div className="flex flex-col gap-20 flex-wrap jusitify-evenly">
            <FadeIn><div className="flex gap-5 flex-col items-center">
                <Image quality={1} className="size-36" src={fireRunIcon} alt="نماد ترقی"/>
                <h3 className="text-2xl font-bold text-center text-gray-800">آموزش روش های تمرکز و ایجاد انگیزه</h3>
                <h4 className="text-md font-bold text-center text-gray-600">
                تکنیک های مقابله با <span className="text-red-400 text-lg">استرس و اضطراب</span> و <span className="text-emerald-400 text-lg">افزایش تمرکز</span> به شما می آموزیم و مشاوره های <span className="text-sky-400 text-lg">انگیزشی</span> میدهیم تا بازده را به <span className="text-emerald-400 text-xl">حداکثر</span> برسانیم!
                </h4>
            </div></FadeIn>
        </div>
    </div></ZoomIn>)
}