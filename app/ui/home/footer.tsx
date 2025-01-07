import Image from 'next/image'
import pouryaHOZ from '@/public/img/pourya-hoz.jpg'
export default function Footer(){
    return(<footer className="text-slate-700 text-sm text-center border-t-2 border-indigo-600 bg-indigo-200 rounded-[1rem_1rem_0_0]">
        <h1 className="bottom-4 relative py-1 border-2 border-indigo-600 px-2 bg-indigo-200 rounded-2xl w-fit mx-auto">حقوق این سایت برای <span className="font-bold text-black">دکتر محمدمهدی حسینی</span> محفوظ است</h1>
        <div className="flex gap-2 w-full justify-center items-center"><h1>
            طراحی و توسعه و بهینه سازی <span className="font-bold text-black">پوریا حبیب اله زاده</span>
        </h1><Image quality={1} src={pouryaHOZ} className="size-12 rounded-full" alt="پوریا حبیب اله زاده"/></div>
    </footer>)
}