import wavingHandIcon from '@/public/icons/waving-hand.svg'
import { FadeIn, ZoomIn } from '../scroll-effector'

export default function Introduction(){
    return(<ZoomIn><FadeIn><div className="pt-16 md:flex bg-gray-100 px-4">
        <div className='flex flex-col gap-4 justify-center'><p className='text-4xl text-center'>سلام! من حسینی هستم</p>
        <p className='text-xl'><span className='text-emerald-600'>دانشجوی پزشکی قم</span> و <span className="text-amber-500">مشاور موفق کنکور</span>!</p>
        <p className="text-xl">با بیش از <span className="text-emerald-600 text-3xl">{new Date().getFullYear()-2018}</span> سال تجربه تدریس و مشاوره در <span className='bg-amber-500'>تیزهوشان - نمونه دولتی و موسسات معتبر</span> <span className='text-emerald-600'>تهران و قم</span>!</p>
        </div>
        <video  controls className="w-full h-[500px] mt-4 md:mt-0 object-cover mx-auto" src="/videos/introduction-video.mp4"/>
    </div></FadeIn></ZoomIn>)
}