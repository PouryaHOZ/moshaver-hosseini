import { FadeIn, ZoomIn } from "../scroll-effector";
import Image from 'next/image'
import classIcon from '@/public/icons/class.svg'
import supportingBussinessIcon from '@/public/icons/supporting-business-person.svg'
import stepUpMaleIcon from '@/public/icons/step-up-male.svg'
import maleStudentStudyingIcon from '@/public/icons/male-student-studying.svg'
import manToConsultIcon from '@/public/icons/man-to-consult.svg'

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
            title: "مشاوره و برنامه ریزی کنکور",
            descriptionA: "با تجربه و دانش عمیق، به شما کمک می‌کنم تا یک برنامه‌ریزی شخصی و دقیق برای موفقیت در کنکور، به‌ویژه در رشته‌های پزشکی و مهندسی طراحی کنید، و در این مسیر، موفق بشید",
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
    return(<ZoomIn><div className="flex px-2 flex-col leading-loose gap-10 bg-emerald-50 py-16">
        <FadeIn><h1 className="font-bold text-emerald-500 text-4xl text-center">چه خدماتی به شما ارائه می دهیم؟</h1></FadeIn>
        <div className="flex flex-col gap-20 flex-wrap jusitify-evenly">
            {whatDoWeDoList.map((info, index) => <WhatDoWeDoElement key={index} info={info}/>)}
        </div>
    </div></ZoomIn>)
}