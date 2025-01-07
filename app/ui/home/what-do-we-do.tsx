import { FadeIn, ZoomIn } from "../scroll-effector";
import Image from 'next/image'
import classIcon from '@/public/icons/class.svg'
import supportingBussinessIcon from '@/public/icons/supporting-business-person.svg'
import stepUpMaleIcon from '@/public/icons/step-up-male.svg'
import maleStudentStudyingIcon from '@/public/icons/male-student-studying.svg'
import manToConsultIcon from '@/public/icons/man-to-consult.svg'

export default function WhatDoWeDo(){
    return(<ZoomIn><div className="flex px-2 flex-col leading-loose gap-10 bg-emerald-50 py-16">
        <FadeIn><h1 className="font-bold text-emerald-500 text-4xl text-center">چه خدماتی به شما ارائه می دهیم؟</h1></FadeIn>
        <div className="flex flex-col gap-20 flex-wrap jusitify-evenly">
            <FadeIn><div className="flex flex-1 gap-5 flex-col items-center">
            <Image quality={10} className="size-64" src={manToConsultIcon} alt="مشاوره کنکور قم"/>
            <h1 className="text-2xl font-bold text-center">مشاوره و برنامه ریزی کنکور</h1>
            <h2 className="text-xl font-bold text-center text-slate-700">
            با تجربه و دانش عمیق، به شما کمک می‌کنم تا یک برنامه‌ریزی شخصی و دقیق برای موفقیت در کنکور، به‌ویژه در رشته‌های پزشکی و مهندسی طراحی کنید، و در این مسیر، موفق بشید
            </h2>
            <h2 className="text-2xl font-bold text-center text-emerald-700">
            شما تنها نیستید، من در هر قدم همراهتون هستم!
            </h2>
            </div></FadeIn>
            <FadeIn><div className="flex flex-1 gap-5 flex-col items-center">
            <Image quality={10} className="size-64" src={classIcon} alt="مشاوره کنکور قم"/>
            <h1 className="text-2xl font-bold text-center">تدریس حرفه ای فیزیک و شیمی، چه در منزل، چه در آموزشگاه!</h1>
            <h2 className="text-xl font-bold text-center text-slate-700">
            تمامی مباحث فیزیک و شیمی را از پایه تا پیشرفته به شما تدریس می‌کنم تا در کنکور و امتحانات نهایی بهترین نتیجه را بگیرید. تدریس برای پسران و دختران به‌صورت خصوصی و در منزل یا آموزشگاه، متناسب با نیاز شما انجام میشه.
            </h2>
            </div></FadeIn>
            <FadeIn><div className="flex flex-1 gap-5 flex-col items-center">
            <Image quality={10} className="size-64" src={maleStudentStudyingIcon} alt="مشاوره کنکور قم"/>
            <h1 className="text-2xl font-bold text-center">آمادگی برای امتحانات نهایی و کنکور!</h1>
            <h2 className="text-xl font-bold text-center text-slate-700">
            تکنیک های تست زنی، روش های دادن امتحانات نهایی و شیوه خوندن دروس برای کنکور و امتحانات نهایی، همه این ها رو به شما یاد میدم تا بالاترین درصد ممکن و نمره 20 بگیرید!
            </h2>
            <h2 className="text-2xl font-bold text-center text-emerald-700">
                با این آموزش‌ها، شما رو برای هر آزمونی آماده می کنم!
            </h2>
            </div></FadeIn>
            <FadeIn><div className="flex flex-1 gap-5 flex-col items-center">
            <Image quality={10} className="size-64" src={stepUpMaleIcon} alt="مشاوره کنکور قم"/>
            <h1 className="text-2xl font-bold text-center">مشاوره تحصیلی!</h1>
            <h2 className="text-xl font-bold text-center text-slate-700">
                برای موفقیت و قبولی در مدارس تیزهوشان و دیگر مدارس برتر، برنامه ریزی دقیق و هدفمند به شما ارائه میدم
            </h2>
            <h2 className="text-2xl font-bold text-center text-emerald-700">
                شما با یک مسیر مشخص، به بهترین نتایج خواهید رسید.
            </h2>
            </div></FadeIn>
            <FadeIn><div className="flex flex-1 gap-5 flex-col items-center">
            <Image quality={10} className="size-64" src={supportingBussinessIcon} alt="آموزشگاه کنکور قم"/>
            <h1 className="text-2xl font-bold text-center">پشتیبانی و پیگیری!</h1>
            <h2 className="text-xl font-bold text-center text-slate-700">
                در تمام طول مسیر همراه شما هستم تا هر سوالی یا چالشی براتون پیش اومد، حل کنم و در اینکه با برنامه پیش برید، کمک میکنم.
                <br/>
                با انگیزه و انرژی مثبت همیشه کنار شما هستم!
            </h2>
            <h2 className="text-2xl font-bold text-center text-emerald-700">
                یک جلسه کافیست تا تفاوت را حس کنید!
            </h2>
            </div></FadeIn>
        </div>
    </div></ZoomIn>)
}