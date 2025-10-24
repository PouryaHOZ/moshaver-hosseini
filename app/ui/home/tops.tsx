import { UserCircleIcon } from "@heroicons/react/24/outline"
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
    return(<div className="flex flex-col pb-8 items-center gap-20 border-t-4 border-gray-300 bg-gray-200">
        <h2 className="text-4xl font-bold text-gray-800 w-fit border-gray-400 bg-gray-50 shadow-lg border-4 border-t-0 py-4 px-6 rounded-[0_0_32px_32px]">قبولی های 1404!</h2>
        <div className="flex flex-wrap items-center gap-10 justify-center">
            {topsList.map((e,i)=>{return <TopElement key={`tops-element-${i}`} data={e}/>})}
        </div>
    </div>)
}

function TopElement({data}:{data:{name:string,avatar:ForwardRefExoticComponent<Omit<SVGProps<SVGSVGElement>, "ref"> & { title?: string; titleId?: string; } & RefAttributes<SVGSVGElement>>,acceptance:string}}){
    return(<div className="flex w-72 justify-between items-center h-28 bg-gray-50 shadow-xl text-nowrap border-4 border-gray-700 px-6 rounded-2xl">
        <div className="flex flex-col">
            <h3 className="text-2xl">{data.name}</h3>
            <h4 className="text-md text-gray-500">{data.acceptance}</h4>
        </div>
        <data.avatar className="size-16"/>
    </div>)
}