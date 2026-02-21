'use client'
import { useState } from "react"
export default function RamadhanOffer(){
    const [color, setColor] = useState("text-red-500")
    
    setInterval(()=>{if (color == "text-red-500"){
        setColor("text-lime-600")
    }
    else {
        setColor("text-red-500")
    }}, 1000)

    return (<div className="text-center border-2 border-amber-500 rounded-sm bg-amber-100 fixed z-50 w-full shadow-md">
        <p className="text-xl text-funchsia">از شروع <span className="text-amber-500">ماه مبارک رمضان</span> تا <span className="text-emerald-500">عید نوروز</span> ثبت نام ها با <span className={"text-2xl " + color}>تخفیف ویژه</span> همراه می باشد</p>
    </div>)
}