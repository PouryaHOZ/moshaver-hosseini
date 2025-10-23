import wavingHandIcon from '@/public/icons/waving-hand.svg'
import { FadeIn, ZoomIn } from '../scroll-effector'

export default function Introduction(){
    return(<ZoomIn><FadeIn><div className="pt-24 bg-gray-100 px-4">
        <p className='text-4xl text-center'>سلام! من حسینی هستم</p>
        <p className='text-xl'><span className='text-emerald-600'>دانشجوی پزشکی قم</span> و <span className="text-amber-500">مشاور موفق کنکور</span>!</p>
        <p className="text-xl">با بیش از <span className="text-emerald-600 text-3xl">{new Date().getFullYear()-2018}</span> سال تجربه تدریس و مشاوره در <span className='bg-amber-500'>تیزهوشان - نمونه دولتی و موسسات معتبر</span> <span className='text-emerald-600'>تهران و قم</span>!</p>
        <video autoPlay controls className="w-full aspect-[calc(1080/1660)] mx-auto" src="/videos/introduction-video.mp4"/>
    </div></FadeIn></ZoomIn>)
}