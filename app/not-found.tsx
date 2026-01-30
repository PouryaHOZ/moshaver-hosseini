import profile from '@/public/img/profile.webp';
import eitaaIcon from '@/public/icons/eitaa.svg';
import { PhoneIcon } from '@heroicons/react/24/solid';
import Image from 'next/image';
import Link from 'next/link';
export default function NotFound() {
	return (
    <div className="flex items-center h-screen justify-center bg-slate-50 flex-col gap-2">
        <Image className="size-32 border-4 border-slate-400 rounded-full" alt="عکس پروفایل دکتر حسینی" src={profile} width={128} height={128} sizes="128px" placeholder="blur"/>
        <p className="text-xl font-bold text-slate-700">این صفحه وجود ندارد!</p>
        <Link className="text-sm text-slate-500" href="/">بازگشت به صفحه اصلی</Link>
        <div className="flex gap-10">
            <a title="تلفن" href="tel:09931434970"><PhoneIcon className="size-10 border-2 border-slate-600 text-slate-600 rounded-full p-2"/></a>
            <a rel="noopener" title="آدرس ایتا" target="_blank" href="https://web.eitaa.com/#@rah_sefid"><Image src={eitaaIcon} alt="ایتا دکتر حسینی" className="size-10 outline-solid outline-2 outline-slate-600 -outline-offset-2 rounded-full" width={40} height={40} sizes="40px"/></a>
        </div>
    </div>
    );
}
