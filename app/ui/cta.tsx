'use client'
import {PhoneIcon} from '@heroicons/react/24/solid'
import eitaaIcon from "@/public/icons/eitaa.svg"
import Image from 'next/image'
export default function CTA(){
    const handleClick = () => {
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', 'click_phone', {
            event_category: 'contact',
            event_label: 'تماس با دکتر حسینی',
          });
        }
    };
    return(<div className='fixed bottom-12 z-50 gap-2 opacity-70 right-1/2 translate-x-1/2 text-nowrap flex w-fit'>
      <p className='bg-amber-100 text-gray-600 rounded-3xl text-xl w-fit shadow-md m-auto px-4 py-3 border-2 border-amber-200'>
        مشاوره نیاز دارید؟ همین الان تماس بگیرید!
        <br/>
        <a onClick={handleClick} href="tel:09931434970" className='text-center text-2xl text-black'>برای مشاوره روی تلفن کلیک کنید!</a>
      </p>
      <div className='flex flex-col gap-2'>
        <a onClick={handleClick} href="tel:09931434970" className='rounded-full p-4 border-2 border-gray-300 border-dashed shadow-lg bg-gray-50'><PhoneIcon className='size-8'/></a>
        <a rel="noopener" title="آدرس ایتا" target="_blank" href="https://web.eitaa.com/#@rah_sefid" className='rounded-full p-4 border-2 border-gray-300 border-dashed shadow-lg bg-gray-50'><Image alt='Eitaa Link Moshaver Hosseini' src={eitaaIcon} className='size-8'/></a>
      </div>
    </div>)
}