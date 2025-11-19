import Image from "next/image"
import Link from "next/link"
import { PhotoIcon } from "@heroicons/react/24/outline"
import { ForwardRefExoticComponent, RefAttributes, SVGProps } from "react"
export default function Blogs(){
    const lastThreeBlogs = [
        {
            thumbnail:PhotoIcon,
            title:"تیتر یک",
            starter:"راه و روش رتبه برتری اینگونه  آنگونه است. باید اینچنین و آنچنان نمود و این و آن کرد...",
            link:"/blogs/1",
        },{
            thumbnail:PhotoIcon,
            title:"تیتر دو",
            starter:"راه و روش رتبه برتری اینگونه  آنگونه است. باید اینچنین و آنچنان نمود و این و آن کرد...",
            link:"/blogs/2",
        },{
            thumbnail:PhotoIcon,
            title:"تیتر سه",
            starter:"راه و روش رتبه برتری اینگونه  آنگونه است. باید اینچنین و آنچنان نمود و این و آن کرد...",
            link:"/blogs/3",
        },
    ]
    return(<div className="flex flex-col pb-12 md:pb-16 items-center gap-12 md:gap-16 border-t-4 border-amber-200 bg-gradient-to-b from-white to-gray-50 py-16 md:py-20">
        <div className="text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">مقالات مشاوره کنکور و تدریس فیزیک و شیمی</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 mx-auto rounded-full"></div>
            <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4">مطالب آموزشی برای موفقیت در کنکور - مشاور کنکور در قم</p>
        </div>
        <div className="flex flex-wrap gap-6 md:gap-8 items-center justify-center max-w-6xl mx-auto px-4">
            {lastThreeBlogs.map((e,i)=>{
                return (<BlogElement key={`blog-element-${i}`} data={e}/>)
            })}
        </div>
    </div>)
}
function BlogElement({data}:{data:{thumbnail:ForwardRefExoticComponent<Omit<SVGProps<SVGSVGElement>, "ref"> & { title?: string; titleId?: string; } & RefAttributes<SVGSVGElement>>;title:string,starter:string,link:string}}){
    return(
        <Link href={data.link} className="group">
            <div className="card-modern flex flex-col items-start p-0 overflow-hidden w-full md:w-80 h-full hover:scale-105 transition-transform duration-300">
                {/* Thumbnail */}
                <div className="relative w-full aspect-[16/9] bg-gradient-to-br from-amber-100 to-emerald-100 overflow-hidden">
                    <data.thumbnail className="w-full h-full object-cover text-gray-400 group-hover:scale-110 transition-transform duration-500"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                
                {/* Content */}
                <div className="flex flex-col gap-3 p-6 w-full">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 group-hover:text-amber-600 transition-colors line-clamp-2">{data.title}</h3>
                    <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed line-clamp-3">{data.starter}</p>
                    <div className="flex items-center gap-2 mt-2 text-amber-600 font-semibold group-hover:gap-4 transition-all">
                        <span>مطالعه بیشتر</span>
                        <span className="text-xl">→</span>
                    </div>
                </div>
            </div>
        </Link>
    )
}