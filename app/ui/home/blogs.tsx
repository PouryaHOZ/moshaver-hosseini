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
    return(<div className="flex flex-col pb-6 items-center gap-10 border-t-4">
        <h2 className="text-4xl font-bold text-gray-800 w-fit border-gray-400 bg-gray-50 shadow-lg border-4 border-t-0 py-4 px-6 rounded-[0_0_32px_32px]">مطالب اخیر!</h2>
        <div className="flex flex-wrap gap-10 items-center justify-center">
            {lastThreeBlogs.map((e,i)=>{
                return (<BlogElement key={`blog-element-${i}`} data={e}/>)
            })}
        </div>
    </div>)
}
function BlogElement({data}:{data:{thumbnail:ForwardRefExoticComponent<Omit<SVGProps<SVGSVGElement>, "ref"> & { title?: string; titleId?: string; } & RefAttributes<SVGSVGElement>>;title:string,starter:string,link:string}}){
    return(<div className="flex flex-col  items-center px-4 py-2 flex-col w-92 border-6 shadow-xl rounded-3xl">
        {/*<Image alt={`تصویر مطلب ${data.title}`} src={data.thumbnail}/>*/}
        <data.thumbnail className="mx-8 aspect-[16/9] border-4 mt-4 rounded-2xl bg-gray-100 text-gray-700"/>
        <h3 className="text-2xl w-full">{data.title}</h3>
        <p className="text-gray-500">{data.starter}</p>
        <Link className="text-lg w-full text-left" href={data.link}>مطالعه بیشتر</Link>
    </div>)

}