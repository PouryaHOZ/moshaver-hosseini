import Image from "next/image"
import profile from "@/public/img/profile.jpg"
import eitaaIcon from "@/public/icons/eitaa.svg"
import divarIcon from "@/public/icons/divar.svg"
import { PhoneIcon } from "@heroicons/react/24/solid"
import Link from "next/link"
export function Header(){
    return(<div className="grid z-50 grid-cols-2 px-1 shadow-sm justify-evenly items-center fixed bg-gray-50 w-full">
        <div className="flex justify-evenly items-center">
            <h1 className="text-3xl">مشاور حسینی</h1>
            <Image src={profile} alt="عکس مشاور حسینی" className="size-16 rounded-full border-4"/>
        </div>
        <div className="flex justify-evenly">
            <Link className="header-btn" href="/blog">وبلاگ</Link>
            <Link className="header-btn" href="/contactus">تماس با ما</Link>
        </div>
    </div>)
}

export function Footer(){
    return(<div className="flex flex-col bg-gray-200 gap-8 px-4">
        <div>
            <h2 className="text-3xl">لینک های مفید</h2>
        </div>
        <div>
            <h2 className="text-3xl">راهنمای سایت</h2>
            <div className="flex flex-col gap-2 text-xl mt-4 text-gray-600">
                <Link href="/">صفحه اصلی</Link>
                <Link href="/blog">وبلاگ</Link>
                <Link href="/contactus">تماس با ما</Link>
            </div>
        </div>
        <div>
            <h2 className="text-3xl">راه های ارتباطی</h2>
            <div className="flex justify-evenly mt-4 flex-wrap">
                <Link title="تلفن" className="flex gap-2 text-2xl text-gray-600 items-center flex-row-reverse" href="tel:09931434970"><PhoneIcon className="size-10 border-2 border-slate-600 text-slate-600 rounded-full p-1"/>09931434970</Link>
                <Link rel="noopener" title="لینک ایتا" target="_blank" href="https://web.eitaa.com/#@rah_sefid"><Image src={eitaaIcon} alt="ایتا دکتر حسینی" className="size-10 outline-solid outline-2 outline-slate-600 -outline-offset-2 rounded-full"/></Link>
                <Link rel="noopener" title="لینک دیوار" target="_blank" href="https://divar.ir/v/%D9%85%D8%B4%D8%A7%D9%88%D8%B1%D9%87-%DA%A9%D9%86%DA%A9%D9%88%D8%B1-%D8%AA%D8%AF%D8%B1%DB%8C%D8%B3-%D8%AE%D8%B5%D9%88%D8%B5%DB%8C-%D9%81%DB%8C%D8%B2%DB%8C%DA%A9-%D8%B4%DB%8C%D9%85%DB%8C-%D8%AF%D8%A7%D9%86%D8%B4%D8%AC%D9%88%DB%8C-%D9%BE%D8%B2%D8%B4%DA%A9%DB%8C/AayFbVEb"><Image src={divarIcon} alt="دیوار دکتر حسینی" className="size-10 outline-solid p-1 outline-2 outline-slate-600 -outline-offset-2 rounded-full"/></Link>
            </div>
        </div>
        <div>
            <div className="flex justify-evenly items-center">
                <h2 className="text-3xl">مشاور حسینی</h2>
                <Image src={profile} alt="عکس مشاور حسینی" className="size-16 rounded-full border-4 border-gray-400"/>
            </div>
            <p className="text-md text-gray-600">مشاور کنکور و مدرس فیزیک و شیمی در قم<br/>دانشجوی پزشکی قم<br/>مشاور و مدرس تعدادی از دانشجو های پزشکی و مهندسی</p>
        </div>
    </div>)
}