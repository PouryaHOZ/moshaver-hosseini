import eitaaIcon from '@/public/icons/eitaa.svg';
import Image from "next/image";

export default function EitaaClick(){
    return(
        <a rel="noopener" title="آدرس ایتا" target="_blank" href="https://web.eitaa.com/#@rah_sefid"><Image src={eitaaIcon} alt="ایتا دکتر حسینی" className="size-10 outline-solid outline-2 outline-slate-600 -outline-offset-2 rounded-full" width={40} height={40} sizes="40px"/></a>
    )
}