import Image from "next/image"
import Link from "next/link"
import { PhotoIcon, CalendarIcon } from "@heroicons/react/24/outline";
import { getWeblogs, Weblog } from "@/app/lib/strapi";
import { formatPersianDate } from "@/app/lib/dateUtils";

export default async function Blogs({ id }: { id: string }){
    const weblogs = await getWeblogs();
    const lastThreeBlogs = weblogs.slice(0, 3);

    return(<div id={id} className="flex flex-col pb-12 md:pb-16 items-center gap-12 md:gap-16 bg-gradient-to-r from-sky-50 to-indigo-100 py-16 md:py-20 shadow-2xl animated-gradient border-b-4 border-purple-200">
        <div className="text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">جدیدترین مقالات مشاوره کنکور در قم، برنامه ریزی درسی و تدریس خصوصی فیزیک و شیمی</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 mx-auto rounded-full"></div>
            <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4">جامع ترین مطالب آموزشی و نکات کلیدی برای موفقیت در کنکور | مشاور کنکور تجربی و ریاضی در قم</p>
        </div>
        <div className="flex flex-wrap gap-6 md:gap-8 items-center justify-center max-w-6xl mx-auto px-4">
            {lastThreeBlogs.map((e)=>{
                return (<BlogElement key={`blog-element-${e.id}`} data={e}/>)
            })}
        </div>
    </div>)
}
function BlogElement({ data }: { data: Weblog }) {
  const thumbnailUrl = data.thumbnail?.url || null;
  const summary = data.content.substring(0, 150) + "...";
  const dateToFormat = data.publishedAt || data.createdAt;
  const persianDate = dateToFormat ? formatPersianDate(dateToFormat) : "تاریخ نامشخص";

  return (
    <div className="group w-full md:w-80">
      <Link href={`/blog/${data.slug}`} className="card-modern flex flex-col items-start p-0 overflow-hidden h-full">
        {/* Thumbnail Container */}
        <div className="relative w-full aspect-[16/9] bg-gradient-to-br from-amber-100 to-emerald-100 overflow-hidden">
          {thumbnailUrl ? (
            <Image
              src={thumbnailUrl}
              alt={data.title}
              fill
              className="object-cover group-hover:scale-110 active:scale-110 transition-transform duration-500"
            />
          ) : (
            <PhotoIcon className="w-full h-full object-cover text-gray-400 group-hover:scale-110 active:scale-110 transition-transform duration-500 p-8" />
          )}
          
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 active:opacity-100 transition-opacity duration-300 z-10"></div>
          
          {/* Bottom shadow effect on hover */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/60 via-black/30 to-transparent opacity-0 group-hover:opacity-100 active:opacity-100 transition-opacity duration-300 pointer-events-none z-20"></div>
        </div>
        
        {/* Date badge below thumbnail */}
        <div className="px-4 pt-3 pb-2">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <CalendarIcon className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span className="font-medium">{persianDate}</span>
          </div>
        </div>
        
        {/* Content */}
        <div className="flex flex-col gap-3 p-6 w-full">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-center text-gray-800 group-hover:text-amber-600 active:text-amber-600 transition-colors duration-300 line-clamp-2">
            {data.title}
          </h3>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed line-clamp-3">
            {summary}
          </p>
          <div className="flex items-center gap-2 mt-2 text-amber-600 font-semibold group-hover:gap-4 active:gap-4 transition-all duration-200">
            <span>مطالعه بیشتر</span>
            <span className="text-xl">→</span>
          </div>
        </div>
      </Link>
    </div>
  );
}