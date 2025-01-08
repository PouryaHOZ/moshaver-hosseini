import Image from 'next/image'
import introductionImage from '@/public/img/introduction-image.jpg'
import rocket from '@/public/img/rocket-320.png'
import trophyPrizeMedal from '@/public/icons/trophy-prize-medal.svg'
import wavingHandIcon from '@/public/icons/waving-hand.svg'
import { FadeIn } from '../scroll-effector'

export default function Introduction(){
    return(<>
        <Image quality={5} fetchPriority='high' loading='eager' className="object-cover mx-auto h-[50vh]" src={introductionImage} alt="دکتر محمدمهدی حسینی، مشاور و مدرس کنکور قم"/>
        <div className="flex px-2 flex-col gap-20 text-center bg-blue-50 text-xl py-16 leading-loose font-bold">
            <div className="flex flex-col-reverse gap-5"><Image quality={1} src={wavingHandIcon} alt="دست تکان دادن برای خوش آمدگویی به کنکوری های قم" className="size-16 mx-auto"/><h1 className="text-blue-500 justify-normal text-4xl">سلام به شما عزیزان!</h1></div>
            <h2 className="text-xl text-slate-700">من <span className="text-blue-500 text-2xl">دکتر محمد مهدی حسینی</span> هستم</h2>
            <h2>دانشجوی <span className="text-blue-500 font-morvarid text-3xl">پزشکی قم</span> و <span className="text-blue-500 font-morvarid text-3xl">دبیر رسمی</span> آموزش و پرورش</h2>
            <FadeIn><h2 className="flex flex-col-reverse items-center gap-2"><Image quality={1} className='size-16' src={trophyPrizeMedal} alt="مدال نشان‌دهنده سابقه تدریس فیزیک و شیمی کنکور در تهران و قم"/><span>با <span className="text-yellow-500 text-4xl font-khodkar">بیش از 5 سال</span> سابقه تدریس در تیزهوشان و آموزشگاه های معتبر تهران و قم!</span></h2></FadeIn>
            <FadeIn><h2>افتخار دارم تا شما رو در مسیر موفقیت همراهی کنم</h2></FadeIn>
            <FadeIn><Image className="size-80 mx-auto" src={rocket} alt="موشک، نمایانگر پیشرفت در آموزشگاه کنکوری قم"/></FadeIn>
        </div></>)
}