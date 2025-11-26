import { FadeIn, ZoomIn } from '../scroll-effector';
import Image from 'next/image';
import doctorIcon from '@/public/icons/doctor.svg';
import teacherIcon from '@/public/icons/teacher.svg';
import miladTower from '@/public/img/milad-tower.png';
import savingsIcon from '@/public/icons/savings.svg';

function WhyUsElement({ info }:{info:{icon:string, alt:string, title:string, description:string, className?:string, classNameImage?:string}}) {
    return (<FadeIn><div className={'flex items-center ' + info.className}>
        <div className="w-32"><Image src={info.icon} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className={'size-32 w-fit mx-auto ' + info.classNameImage} alt={info.alt} width={128} height={128}/></div>
        <div className="flex-1 flex-col items-center">
            <h1 className="text-2xl text-indigo-700 font-bold">
                {info.title}
            </h1>
            <h2 className="">
                {info.description}
            </h2>
        </div>
        </div>
        </FadeIn>);
}

export default function WhyUs() {
    const whyUsList = [
        {
            icon: doctorIcon,
            alt: 'عکس دانشجو پزشکی در قم',
            title: 'دانشجوی پزشکی قم هستم',
            description: 'پس من تمام این مسیر رو گذروندم و کامل با مسیر رتبه برتری آشنایی دارم',
        },
        {
            icon: teacherIcon,
            alt: 'عکس تدریس فیزیک و شیمی در آموزشگاه قم',
            title: 'مدرس رسمی آموزش و پرورش هستم',
            description: 'پس به بهترین شیوه میتونم تدریس کنم',
            className: 'flex-row-reverse',
            classNameImage: 'scale-x-[-1]',
        },
        {
            icon: miladTower,
            alt: 'عکس برج میلاد بابت تدریس در آموزشگاه های تهران',
            title: 'سابقه تدریس و مشاوره مدارس تیزهوشان و موسسات تهران و مدرسه ماندگار امام صادق قم دارم',
            description: 'پس هم تجربه خیلی خوبی در تدریس دارم و هم به بهترین ها مشاوره دادم',
        },
        {
            icon: savingsIcon,
            alt: 'عکس قلک برای کیفیت بالا و قیمت به صرفه',
            title: 'کیفیت بالا و قیمت مناسب!',
            description: 'با هر شرایط مالی که دارید، به شما خدمات مشاوره ارائه میدم! با همون کیفیت بالا!',
            className: 'flex-row-reverse',
        }
    ];
    return (<ZoomIn><div className="flex flex-col bg-indigo-50 items-center text-md text-center py-16 px-2 leading-loose gap-24">
        <h1 className="text-4xl font-bold text-indigo-500 text-center">
            چرا من؟
        </h1>
        {whyUsList.map((info, index)=>(<WhyUsElement key={index} info={info}/>))}
    </div></ZoomIn>);
}
