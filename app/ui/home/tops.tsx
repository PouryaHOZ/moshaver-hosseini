import { UserCircleIcon } from "@heroicons/react/24/outline"
import { TrophyIcon } from "@heroicons/react/24/solid"
import { ForwardRefExoticComponent, RefAttributes, SVGProps } from "react"
import Image from "next/image"
export default function Tops(){
    const topsList=[
        {
            name:"آرمان رفیعی",
            avatar:UserCircleIcon,
            acceptance:"پزشکی دانشگاه اراک"
        },{
            name:"دینا شیرازی",
            avatar:UserCircleIcon,
            acceptance:"هوشبری دانشگاه شهید بهشتی",
        },{
            name:"محمد جمشیدی",
            avatar:UserCircleIcon,
            acceptance:"پزشکی دانشگاه اراک",
        },{
            name:"ساجده ملاحسینی",
            avatar:UserCircleIcon,
            acceptance:"مهندسی شیمی دانشگاه قم",
        },{
            name:"محمدجواد بزرگیان",
            avatar:UserCircleIcon,
            acceptance:"مهندسی برق دانشگاه تهران",
        }
    ]
    return(<div className="flex flex-col pb-12 md:pb-16 items-center gap-12 md:gap-16 border-t-4 border-amber-300 bg-gradient-to-b from-gray-100 to-white py-16 md:py-20">
        <div className="text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">قبولی‌های موفق مشاور کنکور در قم - 1404</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 mx-auto rounded-full"></div>
            <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4">دانشجویان موفق ما در دانشگاه‌های برتر - مشاوره کنکور در قم</p>
        </div>
        <div className="flex flex-wrap items-center gap-6 md:gap-8 justify-center max-w-6xl mx-auto px-4">
            {topsList.map((e,i)=>{return <TopElement key={`tops-element-${i}`} data={e} index={i}/>})}
        </div>
    </div>)
}

function TopElement({data, index}:{data:{name:string,avatar:ForwardRefExoticComponent<Omit<SVGProps<SVGSVGElement>, "ref"> & { title?: string; titleId?: string; } & RefAttributes<SVGSVGElement>>,acceptance:string}, index:number}){
    return(
        <div className="card-modern flex w-full md:w-80 justify-between items-center p-6 group hover:scale-105 transition-transform duration-300 relative overflow-hidden">
            {/* Decorative gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Trophy badge for top 3 */}
            {index < 3 && (
                <div className="absolute -top-2 -right-2 z-10">
                    <div className="relative">
                        <TrophyIcon className="size-8 text-amber-500 drop-shadow-lg"/>
                        <span className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">
                            {index + 1}
                        </span>
                    </div>
                </div>
            )}
            
            <div className="flex flex-col flex-1 relative z-10">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 group-hover:text-amber-600 transition-colors">{data.name}</h3>
                <h4 className="text-sm sm:text-base md:text-lg text-gray-600 mt-1 font-medium">{data.acceptance}</h4>
            </div>
            <div className="relative z-10">
                <div className="size-16 md:size-20 bg-gradient-to-br from-amber-400 to-emerald-500 rounded-full p-1 group-hover:scale-110 transition-transform duration-300">
                    <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                        <data.avatar className="size-12 md:size-16 text-gray-400"/>
                    </div>
                </div>
            </div>
        </div>
    )
}