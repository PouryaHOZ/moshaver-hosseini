'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  CalendarIcon,
  ClockIcon,
  FireIcon,
  BookOpenIcon,
  PhotoIcon,
  ArrowLeftIcon,
  StarIcon,
} from '@heroicons/react/24/outline';
import { Weblog } from '@/app/lib/strapi';
import { FadeIn } from '@/app/ui/scroll-effector';

interface BlogCardProps {
  blog: Weblog & { plainTextContent: string; summary: string; readingTime: number; persianDate: string; tags: string[] };
  _index: number; // Add _index to the interface
  featured?: boolean;
}

export default function BlogCard({ blog, _index, featured = false }: BlogCardProps) {
  const thumbnailUrl = blog.thumbnail?.url || null;

  if (featured) {
    // پست ویژه - نمایش بزرگ
    return (
      <FadeIn>
        <div className="group col-span-full lg:col-span-2 relative overflow-hidden rounded-3xl shadow-2xl card-modern h-full min-h-[400px]">
          <Link href={`/blog/${blog.slug}`} className="block h-full">
            <div className="relative h-full flex flex-col">
              {/* تصویر پس‌زمینه */}
              <div className="relative h-48 md:h-64 lg:h-72 overflow-hidden">
                {thumbnailUrl ? (
                  <Image
                    src={thumbnailUrl.startsWith('http') ? thumbnailUrl : `${process.env.NEXT_PUBLIC_STRAPI_API_URL?.replace('/api', '')}${thumbnailUrl}`}
                    alt={blog.title}
                    fill
                    sizes="100vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-amber-400 via-emerald-400 to-sky-400 flex items-center justify-center">
                    <PhotoIcon className="w-24 h-24 text-white/50" />
                  </div>
                )}
                {/* گرادیان روی تصویر */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                {/* بج ویژه */}
                <div className="absolute top-4 right-4 z-10">
                  <div className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-full shadow-lg">
                    <StarIcon className="w-5 h-5 fill-white" />
                    <span className="font-bold text-sm">پست ویژه</span>
                  </div>
                </div>

                {/* محتوای روی تصویر */}
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 z-10">
                  <div className="flex items-center gap-3 text-white/90 mb-2 text-xs">
                    <div className="flex items-center gap-1">
                      <CalendarIcon className="w-3.5 h-3.5" />
                      <span>{blog.persianDate}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ClockIcon className="w-3.5 h-3.5" />
                      <span>{blog.readingTime} دقیقه مطالعه</span>
                    </div>
                  </div>
                  <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-2 line-clamp-2 group-hover:text-amber-300 transition-colors">
                    {blog.title}
                  </h2>
                </div>
              </div>

              {/* محتوای پایین */}
              <div className="flex-1 p-4 md:p-6 bg-white flex flex-col justify-between">
                <p className="text-gray-600 text-sm md:text-base leading-relaxed line-clamp-3 mb-3">
                  {blog.summary}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-amber-600 font-semibold group-hover:gap-3 transition-all text-sm">
                    <span>مطالعه کامل مقاله</span>
                    <ArrowLeftIcon className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-1 text-emerald-600">
                    <FireIcon className="w-5 h-5" />
                    <span className="text-sm font-medium">پربازدید</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </FadeIn>
    );
  }

  // کارت عادی
  return (
    <FadeIn>
      <div className="group relative overflow-hidden rounded-2xl shadow-lg card-modern h-full">
        <Link href={`/blog/${blog.slug}`} className="block h-full">
          <div className="flex flex-col h-full">
            {/* تصویر */}
            <div className="relative w-full aspect-[16/9] overflow-hidden">
              {thumbnailUrl ? (
                <Image
                  src={thumbnailUrl.startsWith('http') ? thumbnailUrl : `${process.env.NEXT_PUBLIC_STRAPI_API_URL?.replace('/api', '')}${thumbnailUrl}`}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-amber-100 via-emerald-100 to-sky-100 flex items-center justify-center">
                  <PhotoIcon className="w-16 h-16 text-gray-500" />
                </div>
              )}
              {/* افکت hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* بج تاریخ */}
              <div className="absolute top-3 right-3 z-10">
                <div className="bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md">
                  <div className="flex items-center gap-1.5 text-xs text-gray-700">
                    <CalendarIcon className="w-3.5 h-3.5 text-amber-600" />
                    <span className="font-medium">{blog.persianDate.split(' - ')[0]}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* محتوا */}
            <div className="flex-1 flex flex-col p-4 bg-white">
              <h3 className="text-base md:text-lg font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-amber-600 transition-colors">
                {blog.title}
              </h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed line-clamp-3 mb-3 flex-1">
                {blog.summary}
              </p>

              {/* فوتر کارت */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <ClockIcon className="w-3.5 h-3.5" />
                    <span>{blog.readingTime} دقیقه</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpenIcon className="w-3.5 h-3.5" />
                    <span>{blog.readingTime > 10 ? 'مقاله کامل' : 'مقاله کوتاه'}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-amber-600 font-semibold text-xs group-hover:gap-3 transition-all">
                  <span>بیشتر</span>
                  <ArrowLeftIcon className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </FadeIn>
  );
}
