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

export function BlogListSkeleton({ id }: { id?: string }) {
    return (
        <div id={id} className="flex flex-col pb-12 md:pb-16 items-center gap-12 md:gap-16 bg-gradient-to-r from-sky-50 to-indigo-100 py-16 md:py-20 shadow-2xl animated-gradient border-b-4 border-purple-200">
            <div className="text-center">
                <div className="h-20 sm:h-24 md:h-28 lg:h-32 bg-gray-800 w-11/12 md:w-5/6 mx-auto mb-4 animate-pulse"></div> {/* Title Placeholder */}
                <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 mx-auto rounded-full"></div> {/* Gradient line */}
                <div className="h-16 sm:h-20 md:h-24 bg-gray-600 w-10/12 md:w-4/5 mx-auto mt-4 animate-pulse"></div> {/* Description Placeholder */}
            </div>
            <div className="flex flex-wrap gap-6 md:gap-8 items-center justify-center max-w-6xl mx-auto px-4">
                {[...Array(3)].map((_, index) => (
                    <BlogCardSkeleton key={index} />
                ))}
            </div>
        </div>
    );
}
