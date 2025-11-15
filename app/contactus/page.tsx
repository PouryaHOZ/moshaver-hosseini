import { PhoneIcon } from "@heroicons/react/24/outline";
import Image from 'next/image'
import eitaaIcon from '@/public/icons/eitaa.svg'
import profile from "@/public/img/profile.jpg"
import divarIcon from "@/public/icons/divar.svg"

export default function ContactUs(){
    return(<div className="px-2 pt-24 pb-8">
        <h1 className="text-4xl text-center font-bold">تماس با ما</h1>
        <div className="flex flex-col mt-4 sm:flex-row sm:w-fit sm:gap-5 sm:mx-auto text-md text-gray-600">
            <Image alt="Dr. Hosseini" className="rounded-2xl shadow-md w-96 h-64 object-cover mx-auto" src={profile}/>
            <div className="flex flex-col justify-evenly"><h2 className="text-black text-3xl">دکتر حسینی</h2>
            <p>مشاور کنکور</p>
            <p>مدرس فیزیک و شیمی</p>
            <p>دانشجوی پزشکی</p>
            <p>سابقه تدریس و مشاوره موفق تعدادی دانشجو پزشکی و مهندسی</p>
            </div>
        </div>
        <h2 className="text-2xl my-6 text-center bg-gray-200">راه های ارتباطی</h2>
        <div className="flex gap-6 pt-2 items-center flex-col">
        <a href="tel:09931434970" className="flex text-2xl items-center gap-2"><div className='rounded-full p-3 border-2 border-gray-300 border-dashed shadow-lg bg-gray-50'><PhoneIcon className='size-8'/></div>09931434970</a>
        <div className="flex w-full justify-evenly"><a rel="noopener" title="آدرس ایتا" target="_blank" href="https://web.eitaa.com/#@rah_sefid" className='rounded-full p-3 border-2 border-gray-300 border-dashed shadow-lg w-fit bg-gray-50'><Image alt='Eitaa Link Moshaver Hosseini' src={eitaaIcon} className='size-8'/></a>
        <a rel="noopener" title="لینک دیوار" target="_blank" href="https://divar.ir/v/%D9%85%D8%B4%D8%A7%D9%88%D8%B1%D9%87-%DA%A9%D9%86%DA%A9%D9%88%D8%B1-%D8%AA%D8%AF%D8%B1%DB%8C%D8%B3-%D8%AE%D8%B5%D9%88%D8%B5%DB%8C-%D9%81%DB%8C%D8%B2%DB%8C%DA%A9-%D8%B4%DB%8C%D9%85%DB%8C-%D8%AF%D8%A7%D9%86%D8%B4%D8%AC%D9%88%DB%8C-%D9%BE%D8%B2%D8%B4%DA%A9%DB%8C/AayFbVEb"  className='rounded-full p-3 border-2 border-gray-300 border-dashed shadow-lg w-fit bg-gray-50'><Image src={divarIcon} alt="دیوار دکتر حسینی" className="size-8 border-2 border-dashed rounded-full"/></a>
        </div></div>
    </div>)
}