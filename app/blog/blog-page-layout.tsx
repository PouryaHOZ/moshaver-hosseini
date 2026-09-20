'use client';

import { useState, useMemo, ReactNode } from 'react';
import { Weblog } from '@/app/lib/strapi';
import { formatPersianDate } from '@/app/lib/dateUtils';
import { calculateReadingTime } from '@/app/lib/blogUtils';
import Image from 'next/image';
import Link from 'next/link';
import {
  MagnifyingGlassIcon,
  CalendarIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  TagIcon,
  PhotoIcon
} from '@heroicons/react/24/outline';
import { FadeIn, ZoomIn } from '@/app/ui/scroll-effector';
import BlogCard from './blog-card';

interface BlogPageLayoutProps {
  allBlogs: Weblog[];
  children?: ReactNode;
}

export default function BlogPageLayout({ allBlogs }: BlogPageLayoutProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const blogsPerPage = 9;

  // فرمت کردن تاریخ‌ها و استخراج تگ‌ها
  const processedBlogs = useMemo(() => {
    const allTags = new Set<string>();
    const predefinedTags = ['مشاوره کنکور', 'فیزیک', 'شیمی']; // تگ‌های از پیش تعریف شده از صفحه [slug]
    predefinedTags.forEach(tag => allTags.add(tag)); // اضافه کردن تگ‌های از پیش تعریف شده

    const blogsWithProcessedContent = allBlogs.map(blog => {
      const plainText = blog.content
        .replace(/[#*`()[]]/g, '') // Removed unnecessary escapes for [ and ]
        .replace(/![(.*?)]((.*?))/g, '') // Corrected regex for markdown images
        .replace(/[(.*?)]((.*?))/g, '') // Corrected regex for markdown links
        .replace(/\n/g, ' ')
        .trim();

      // استخراج تگ‌ها از سراسر محتوا
      const contentTags = Array.from(blog.content.matchAll(/#([a-zA-Z0-9_-]+)/g))
        .map(match => match[1].trim());

      contentTags.forEach(tag => allTags.add(tag)); // اضافه کردن تگ‌های استخراج شده به لیست کلی

      return {
        ...blog,
        plainTextContent: plainText,
        summary: plainText.length > 150 ? plainText.substring(0, 150) + '...' : plainText,
        readingTime: calculateReadingTime(blog.content),
        persianDate: blog.persianDate || formatPersianDate(blog.publishedAt || blog.createdAt),
        tags: contentTags
      };
    });
    return { blogs: blogsWithProcessedContent, tags: Array.from(allTags) };
  }, [allBlogs]);

  const { blogs: formattedBlogs, tags: availableTags } = processedBlogs;

  // فیلتر کردن بر اساس جستجو و تگ
  const filteredBlogs = useMemo(() => {
    let tempBlogs = formattedBlogs;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      tempBlogs = tempBlogs.filter(blog =>
        blog.title.toLowerCase().includes(query) ||
        blog.plainTextContent.toLowerCase().includes(query)
      );
    }

    if (selectedTag) {
      tempBlogs = tempBlogs.filter(blog => blog.tags.includes(selectedTag));
    }

    return tempBlogs;
  }, [formattedBlogs, searchQuery, selectedTag]);

  // محاسبه صفحات
  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);
  const startIndex = (currentPage - 1) * blogsPerPage;
  const endIndex = startIndex + blogsPerPage;
  const currentBlogs = filteredBlogs.slice(startIndex, endIndex);

  // ریست کردن صفحه هنگام تغییر جستجو یا تگ
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleTagClick = (tag: string) => {
    setSelectedTag(prevTag => (prevTag === tag ? null : tag));
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-purple-50">
      {/* هیرو سکشن */}
      <ZoomIn>
        <div className="relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 py-16 md:py-24 shadow-2xl">
          {/* اشکال انتزاعی */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                مقالات مشاوره کنکور
              </h1>
              <div className="w-32 h-1.5 bg-white/90 mx-auto rounded-full mb-6"></div>
              <p className="text-white/95 text-lg md:text-xl mb-8 leading-relaxed">
                جامع‌ترین مطالب آموزشی، نکات کلیدی و راهنمایی‌های تخصصی برای موفقیت در کنکور سراسری
              </p>

              {/* جستجو */}
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <MagnifyingGlassIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-white/70" />
                  <input
                    type="text"
                    placeholder="جستجو در مقالات..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="w-full pr-12 pl-4 py-4 rounded-2xl shadow-xl border-2 border-white/30 bg-white/20 backdrop-blur-sm text-white placeholder-white/70 focus:outline-none focus:ring-4 focus:ring-white/50 focus:border-white transition-all text-lg"
                  />
                </div>
                {searchQuery && (
                  <div className="mt-4 text-white/90">
                    <span className="font-semibold">{filteredBlogs.length}</span> مقاله یافت شد
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </ZoomIn>

      {/* محتوای اصلی و سایدبار */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* لیست مقالات */}
          <div className="lg:col-span-9">
            {filteredBlogs.length === 0 ? (
              <div className="text-center py-20">
                <div className="inline-block p-4 bg-white rounded-full shadow-lg mb-4">
                  <MagnifyingGlassIcon className="w-12 h-12 text-gray-500" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">مقاله‌ای یافت نشد</h2>
                <p className="text-gray-600 text-base mb-4">لطفاً کلمه دیگری را امتحان کنید یا فیلترها را حذف کنید</p>
                <button
                  onClick={() => { handleSearchChange(''); setSelectedTag(null); }}
                  className="px-5 py-2 bg-amber-500 text-white rounded-xl font-semibold hover:bg-amber-600 transition-colors shadow-lg text-sm"
                >
                  پاک کردن جستجو و فیلترها
                </button>
              </div>
            ) : (
              <>
                {/* گرید مقالات */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-10">
                  {currentBlogs.map((blog, index) => (
                    <BlogCard
                      key={blog.id}
                      blog={blog}
                      _index={index} // Changed 'index' to '_index'
                      featured={index === 0 && currentPage === 1 && !searchQuery && !selectedTag}
                    />
                  ))}
                </div>

                {/* صفحه‌بندی */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1.5 bg-white rounded-lg shadow-sm border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-amber-50 hover:border-amber-300 transition-colors flex items-center gap-1 text-sm"
                    >
                      <ArrowRightIcon className="w-4 h-4" />
                      <span>قبلی</span>
                    </button>

                    {[...Array(totalPages)].map((_, i) => {
                      const page = i + 1;
                      if (
                        page === 1 ||
                        page === totalPages ||
                        (page >= currentPage - 1 && page <= currentPage + 1)
                      ) {
                        return (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`px-3 py-1.5 rounded-lg font-semibold transition-all text-sm ${
                              currentPage === page
                                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md scale-105'
                                : 'bg-white text-gray-700 shadow-sm border border-gray-200 hover:bg-amber-50 hover:border-amber-300'
                            }`}
                          >
                            {page}
                          </button>
                        );
                      } else if (page === currentPage - 2 || page === currentPage + 2) {
                        return <span key={page} className="px-1 text-gray-500 text-sm">...</span>;
                      }
                      return null;
                    })}

                    <button
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1.5 bg-white rounded-lg shadow-sm border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-amber-50 hover:border-amber-300 transition-colors flex items-center gap-1 text-sm"
                    >
                      <span>بعدی</span>
                      <ArrowLeftIcon className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* آمار */}
                <div className="mt-10 text-center mb-12">
                  <div className="inline-flex items-center gap-6 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-xl shadow-lg border border-gray-200">
                    <div>
                      <div className="text-2xl font-bold text-amber-600">{allBlogs.length}</div>
                      <div className="text-xs text-gray-600">مقاله منتشر شده</div>
                    </div>
                    <div className="w-px h-10 bg-gray-300"></div>
                    <div>
                      <div className="text-2xl font-bold text-emerald-600">{filteredBlogs.length}</div>
                      <div className="text-xs text-gray-600">مقاله نمایش داده شده</div>
                    </div>
                  </div>
                </div>

                {/* بخش‌های دسته‌بندی */}
                {availableTags.length > 0 && (
                  <div className="mt-12">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">مقالات بر اساس دسته‌بندی</h2>
                    {availableTags.map(tag => {
                      const blogsInTag = formattedBlogs.filter(blog => blog.tags.includes(tag));
                      if (blogsInTag.length === 0) return null;
                      return (
                        <FadeIn key={tag}>
                          <div className="mb-10 last:mb-0 bg-white rounded-xl shadow-lg border border-gray-200 p-5 md:p-6">
                            <div className="flex items-center justify-between mb-4 border-b pb-3 border-amber-100">
                              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                <TagIcon className="w-6 h-6 text-amber-500" />
                                <span>#{tag}</span>
                              </h3>
                              <button
                                onClick={() => handleTagClick(tag)}
                                className="flex items-center gap-1 text-amber-600 hover:text-amber-800 font-semibold transition-colors text-sm"
                              >
                                <span>مشاهده همه</span>
                                <ArrowLeftIcon className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                              {blogsInTag.slice(0, 3).map(blog => (
                                <BlogCard key={blog.id} blog={blog} _index={-1} />
                              ))}
                            </div>
                            {blogsInTag.length > 3 && (
                              <div className="text-center mt-6">
                                <button
                                  onClick={() => handleTagClick(tag)}
                                  className="btn-primary px-6 py-2 text-sm"
                                >
                                  نمایش تمامی {blogsInTag.length} مقاله در دسته‌بندی #{tag}
                                </button>
                              </div>
                            )}
                          </div>
                        </FadeIn>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>

          {/* سایدبار */}
          <aside className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-5 mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-5 border-b pb-2.5 border-amber-200">دسته‌بندی‌ها و تگ‌ها</h3>
              <div className="flex flex-wrap gap-1.5">
                {availableTags.length > 0 ? (availableTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => handleTagClick(tag)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      selectedTag === tag
                        ? 'bg-amber-500 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-700 hover:bg-amber-100 hover:text-amber-700'
                    }`}
                  >
                    <TagIcon className="w-3.5 h-3.5 text-gray-700" />
                    #{tag}
                  </button>
                ))) : (
                  <p className="text-gray-500 text-xs">تگی یافت نشد.</p>
                )}
              </div>
            </div>

            {/* بخش پست‌های محبوب */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-5">
              <h3 className="text-xl font-bold text-gray-800 mb-5 border-b pb-2.5 border-emerald-200">پست‌های محبوب</h3>
              {formattedBlogs.slice(0, 5).map(blog => (
                <Link
                  key={blog.id}
                  href={`/blog/${blog.slug}`}
                  className="flex items-center gap-3 py-2.5 border-b border-gray-100 last:border-b-0 group"
                >
                  <div className="flex-shrink-0 relative w-14 h-14 rounded-md overflow-hidden">
                    {blog.thumbnail?.url ? (
                      <Image
                        src={blog.thumbnail.url.startsWith('http') ? blog.thumbnail.url : `${process.env.NEXT_PUBLIC_STRAPI_API_URL?.replace('/api', '')}${blog.thumbnail.url}`}
                        alt={blog.title}
                        fill
                        sizes="56px"
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center rounded-md">
                        <PhotoIcon className="w-7 h-7 text-gray-500" />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-gray-800 font-semibold text-sm line-clamp-2 group-hover:text-amber-600 transition-colors">{blog.title}</p>
                    <p className="text-gray-500 text-xs flex items-center gap-1 mt-0.5">
                      <CalendarIcon className="w-3.5 h-3.5" />
                      <span>{blog.persianDate.split(' - ')[0]}</span>
                    </p>
                  </div>
                </Link>
              ))}
              {formattedBlogs.length === 0 && (
                <p className="text-gray-500 text-xs">هیچ پستی یافت نشد.</p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
