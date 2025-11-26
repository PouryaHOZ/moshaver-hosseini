'use client';

export function BlogCardSkeleton() {
  return (
    <div className="group w-full md:w-80 animate-pulse">
      <div className="card-modern flex flex-col items-start p-0 overflow-hidden h-full rounded-lg shadow-xl">
        {/* Thumbnail Placeholder */}
        <div className="relative w-full aspect-[16/9] bg-gradient-to-br from-amber-100 to-emerald-100 overflow-hidden rounded-t-lg"></div>

        {/* Date Placeholder */}
        <div className="px-4 pt-3 pb-2 w-full">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <div className="w-4 h-4 rounded-full bg-amber-200"></div>
            <div className="h-3 w-20 bg-gray-400 rounded"></div>
          </div>
        </div>

        {/* Content Placeholders */}
        <div className="flex flex-col gap-3 p-6 w-full">
          <div className="h-6 bg-gray-400 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-400 rounded w-full"></div>
          <div className="h-4 bg-gray-400 rounded w-5/6"></div>
          <div className="h-4 bg-gray-400 rounded w-1/2"></div>
          <div className="flex items-center gap-2 mt-2">
            <div className="h-4 bg-amber-400 rounded w-24"></div>
            <div className="h-4 bg-amber-400 rounded w-8"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BlogListSkeleton() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-purple-50 animate-pulse">
            {/* Hero Section Skeleton */}
            <div className="relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 py-16 md:py-24 shadow-2xl">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="h-12 md:h-16 bg-white/30 rounded-xl w-3/4 mx-auto mb-6"></div>
                        <div className="w-24 h-1.5 bg-white/70 mx-auto rounded-full mb-6"></div>
                        <div className="h-6 bg-white/30 rounded-lg w-1/2 mx-auto mb-8"></div>
                        {/* Search Input Placeholder */}
                        <div className="max-w-2xl mx-auto">
                            <div className="relative">
                                <div className="w-full pr-12 pl-4 py-4 rounded-2xl shadow-xl border-2 border-white/30 bg-white/20"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content & Sidebar Skeleton */}
            <div className="container mx-auto px-4 py-12 md:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Articles List Skeleton */}
                    <div className="lg:col-span-9">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-10">
                            {[...Array(9)].map((_, index) => (
                                <BlogCardSkeleton key={index} />
                            ))}
                        </div>
                        {/* Pagination Placeholder */}
                        <div className="flex items-center justify-center gap-2 flex-wrap">
                            <div className="px-3 py-1.5 bg-gray-200 rounded-lg shadow-sm w-20 h-9"></div>
                            <div className="px-3 py-1.5 bg-gray-200 rounded-lg shadow-sm w-9 h-9"></div>
                            <div className="px-3 py-1.5 bg-gray-300 rounded-lg shadow-md w-9 h-9"></div>
                            <div className="px-3 py-1.5 bg-gray-200 rounded-lg shadow-sm w-9 h-9"></div>
                            <div className="px-3 py-1.5 bg-gray-200 rounded-lg shadow-sm w-20 h-9"></div>
                        </div>
                    </div>

                    {/* Sidebar Skeleton */}
                    <aside className="lg:col-span-3">
                        {/* Categories/Tags Placeholder */}
                        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-5 mb-6">
                            <div className="h-6 bg-gray-200 rounded w-2/3 mb-5"></div>
                            <div className="flex flex-wrap gap-1.5">
                                <div className="h-7 bg-gray-100 rounded-full w-20"></div>
                                <div className="h-7 bg-gray-100 rounded-full w-16"></div>
                                <div className="h-7 bg-gray-100 rounded-full w-24"></div>
                                <div className="h-7 bg-gray-100 rounded-full w-14"></div>
                            </div>
                        </div>

                        {/* Popular Posts Placeholder */}
                        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-5">
                            <div className="h-6 bg-gray-200 rounded w-2/3 mb-5"></div>
                            {[...Array(5)].map((_, index) => (
                                <div key={index} className="flex items-center gap-3 py-2.5 border-b border-gray-100 last:border-b-0">
                                    <div className="flex-shrink-0 w-14 h-14 bg-gray-200 rounded-md"></div>
                                    <div className="flex-1">
                                        <div className="h-4 bg-gray-200 rounded w-full mb-1"></div>
                                        <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}

export function WeblogPageSkeleton() {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen animate-pulse">
      {/* Breadcrumbs Placeholder */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 md:px-8 py-4">
          <div className="h-4 bg-gray-200 rounded w-1/3"></div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content Skeleton */}
          <article className="lg:col-span-8">
            {/* Back Button Placeholder */}
            <div className="h-6 bg-gray-200 rounded w-32 mb-6"></div>

            {/* Hero Image Placeholder */}
            <div className="relative w-full aspect-video md:aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl mb-8 bg-gray-200"></div>

            {/* Article Header Skeleton */}
            <header className="mb-8">
              <div className="h-10 bg-gray-300 rounded w-full mb-6"></div>
              <div className="flex flex-wrap items-center gap-4 md:gap-6 pb-6 border-b-2 border-gray-200">
                <div className="h-5 bg-gray-200 rounded w-24"></div>
                <div className="h-5 bg-gray-200 rounded w-28"></div>
                <div className="h-5 bg-gray-200 rounded w-32"></div>
              </div>
              <div className="flex items-center gap-3 mt-6">
                <div className="h-5 bg-gray-200 rounded w-20"></div>
                <div className="h-8 w-8 bg-blue-200 rounded-lg"></div>
                <div className="h-8 w-16 bg-emerald-200 rounded-lg"></div>
                <div className="h-8 w-16 bg-blue-300 rounded-lg"></div>
              </div>
            </header>

            {/* Main Content Sections Skeleton */}
            <section className="prose prose-lg max-w-none mb-12">
              <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-4/5 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3 mb-4"></div>
            </section>

            {/* Tags Section Skeleton */}
            <div className="flex items-center gap-3 mb-12 pb-8 border-b-2 border-gray-200">
              <div className="h-6 w-6 bg-gray-200 rounded"></div>
              <div className="flex flex-wrap gap-2">
                <div className="h-8 bg-amber-100 rounded-full w-24"></div>
                <div className="h-8 bg-emerald-100 rounded-full w-20"></div>
                <div className="h-8 bg-blue-100 rounded-full w-20"></div>
              </div>
            </div>

            {/* Related Articles Skeleton */}
            <section className="mb-12">
              <div className="h-8 bg-gray-300 rounded w-1/2 mb-6"></div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[...Array(3)].map((_, index) => (
                  <div key={index} className="group bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                    <div className="relative w-full aspect-video bg-gray-200 overflow-hidden"></div>
                    <div className="p-4">
                      <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </article>

          {/* Sidebar Skeleton */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Popular Posts Skeleton */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="h-8 bg-gray-300 rounded w-2/3 mb-6"></div>
              <div className="space-y-4">
                {[...Array(5)].map((_, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg">
                    <div className="flex-shrink-0 w-8 h-8 bg-gray-200 rounded-full"></div>
                    <div className="flex-1 min-w-0">
                      <div className="h-4 bg-gray-300 rounded w-full mb-1"></div>
                      <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Categories Skeleton */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="h-8 bg-gray-300 rounded w-2/3 mb-6"></div>
              <div className="space-y-2">
                {[...Array(5)].map((_, index) => (
                  <div key={index} className="h-10 bg-gray-200 rounded-lg"></div>
                ))}
              </div>
            </div>

            {/* CTA Card Skeleton */}
            <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl shadow-lg p-6 text-white">
              <div className="h-8 bg-amber-400 rounded w-2/3 mb-3"></div>
              <div className="h-4 bg-amber-300 rounded w-full mb-4"></div>
              <div className="h-12 bg-white rounded-lg w-full"></div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
