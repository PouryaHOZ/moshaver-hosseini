import { FadeIn, ZoomIn } from "../scroll-effector";
import Image from 'next/image'
import doctorIcon from '@/public/icons/doctor.svg'
import teacherIcon from '@/public/icons/teacher.svg'
import miladTower from '@/public/img/milad-tower.png'
import savingsIcon from '@/public/icons/savings.svg'

export default function WhyUs(){
    return(<ZoomIn><div className="flex flex-col bg-indigo-50 items-center text-md text-center py-16 px-2 leading-loose gap-24">
        <h1 className="text-4xl font-bold text-indigo-500 text-center">
            چرا من؟
        </h1>
        <FadeIn><div className="flex items-center">
        <Image src={doctorIcon} className="size-32 w-fit" alt=""/>
        <div className="flex-1 flex-col items-center">
            <h1 className="text-2xl text-indigo-700 font-bold">
                دانشجوی پزشکی قم هستم
            </h1>
            <h2 className="text-justify ">
                پس من تمام این مسیر رو گذروندم و کامل با مسیر رتبه برتری آشنایی دارم
            </h2>
        </div>
        </div></FadeIn>
        <FadeIn><div className="flex items-center flex-row-reverse">
        <Image src={teacherIcon} className="size-32 scale-x-[-1] w-fit" alt=""/>
        <div className="flex-1 flex-col items-center">
            <h1 className="text-2xl text-indigo-700 font-bold">
                مدرس رسمی آموزش و پرورش هستم
            </h1>
            <h2 className="text-justify ">
                پس به بهترین شیوه میتونم تدریس کنم
            </h2>
        </div>
        </div></FadeIn>
        <FadeIn><div className="flex items-center">
        <div className="w-32"><Image src={miladTower} className="h-32 mx-auto w-fit object-contain" alt=""/></div>
        <div className="flex-col flex-3 w-fit">
            <h1 className="text-2xl text-indigo-700 font-bold">
                سابقه تدریس و مشاوره مدارس تیزهوشان و موسسات تهران و مدرسه ماندگار امام صادق قم دارم
            </h1>
            <h2 className="text-justify ">
                پس هم تجربه خیلی خوبی در تدریس دارم
                و هم به بهترین ها مشاوره دادم
            </h2>
        </div>
        </div></FadeIn>
        <FadeIn><div className="flex items-center flex-row-reverse">
        <Image src={savingsIcon} className="size-32 w-fit" alt=""/>
        <div className="flex-1 flex-col items-center">
            <h1 className="text-2xl text-indigo-700 font-bold">
                کیفیت بالا و قیمت مناسب!
            </h1>
            <h2 className="text-justify ">
                با هر شرایط مالی که دارید، به شما خدمات مشاوره ارائه میدم!
                <br/>
                با همون کیفیت بالا
            </h2>
        </div>
        </div></FadeIn>
    </div></ZoomIn>)
}