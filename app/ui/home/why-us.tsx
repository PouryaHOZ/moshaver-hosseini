import { FadeIn, ZoomIn } from "../scroll-effector";
import Image from 'next/image'
import doctorIcon from '@/public/icons/doctor.svg'
import teacherIcon from '@/public/icons/teacher.svg'
import miladTower from '@/public/img/milad-tower.png'
import savingsIcon from '@/public/icons/savings.svg'

function WhyUsElement({info, className, classNameImage}:{info:{icon:string, title:string, description:string}, className?:string, classNameImage?:string}) {
    return(<FadeIn><div className={"flex items-center "+className}>
        <div className="w-32"><Image quality={1} src={info.icon} className={"size-32 w-fit mx-auto "+classNameImage} alt=""/></div>
        <div className="flex-1 flex-col items-center">
            <h1 className="text-2xl text-indigo-700 font-bold">
                {info.title}
            </h1>
            <h2 className="text-justify ">
                {info.description}
            </h2>
        </div>
        </div>
        </FadeIn>)
}
export default function WhyUs(){
    const whyUsList = [
        {
            icon:doctorIcon,
            title:"دانشجوی پزشکی قم هستم",
            description:"پس من تمام این مسیر رو گذروندم و کامل با مسیر رتبه برتری آشنایی دارم",
        },
        {
            icon:teacherIcon,
            title:"مدرس رسمی آموزش و پرورش هستم",
            description:"پس به بهترین شیوه میتونم تدریس کنم",
        },
        {
            icon:miladTower,
            title:"سابقه تدریس و مشاوره مدارس تیزهوشان و موسسات تهران و مدرسه ماندگار امام صادق قم دارم",
            description:"پس هم تجربه خیلی خوبی در تدریس دارم و هم به بهترین ها مشاوره دادم",
        },
        {
            icon:savingsIcon,
            title:"کیفیت بالا و قیمت مناسب!",
            description:"با هر شرایط مالی که دارید، به شما خدمات مشاوره ارائه میدم! با همون کیفیت بالا!",
        }
    ]
    return(<ZoomIn><div className="flex flex-col bg-indigo-50 items-center text-md text-center py-16 px-2 leading-loose gap-24">
        <h1 className="text-4xl font-bold text-indigo-500 text-center">
            چرا من؟
        </h1>
        <WhyUsElement info={whyUsList[0]}/>
        <WhyUsElement className="flex-row-reverse" classNameImage=' scale-x-[-1]' info={whyUsList[1]}/>
        <WhyUsElement info={whyUsList[2]}/>
        <WhyUsElement className="flex-row-reverse" info={whyUsList[3]}/>
    </div></ZoomIn>)
}