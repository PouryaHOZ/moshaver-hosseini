import {PhoneIcon} from '@heroicons/react/24/solid'
export default function CTA(){
    return(<div className="bg-yellow-50 rounded-xl shadow-md opacity-80 fixed z-40 bottom-12 text-nowrap right-[50%] translate-x-[50%] flex flex-col">
        <p className="font-bold text-md p-4">همین الان برای مشاوره رایگان تماس بگیرید!</p>
        <a className="bg-yellow-300 p-4 font-bold text-center text-2xl m-2 rounded-2xl shadow-sm flex flex-row-reverse justify-center gap-3" href="tel:09931434970">کلیک کنید!<PhoneIcon className="size-6"/></a>
    </div>)
}