import { getWeblogs } from '@/app/lib/strapi';
import { formatPersianDate } from '@/app/lib/dateUtils';
import { BlogCardSkeleton } from '@/app/ui/skeletons';
import Blogs from '@/app/ui/home/blogs';
import { Suspense, cache } from 'react';

// ============================================================================
// Types
// ============================================================================

export type BlogsMode = 'home' | 'online' | 'qom' | 'qomTeaching';

interface BlogsSectionProps {
  id?: string;
  mode?: BlogsMode;
}

// ============================================================================
// Cached Data Fetching (prevents duplicate requests)
// ============================================================================

// const getCachedWeblogs = cache(async () => {
//   return getWeblogs();
// });

// ============================================================================
// Mode Configuration
// ============================================================================

interface ModeConfig {
  usePersianDate: boolean;
  showSkeleton: boolean;
  filterCategory?: string; // For future filtering by category
}

const MODE_CONFIG: Record<BlogsMode, ModeConfig> = {
  home: {
    usePersianDate: true,
    showSkeleton: true,
  },
  online: {
    usePersianDate: true,
    showSkeleton: true,
  },
  qom: {
    usePersianDate: true,
    showSkeleton: true,
  },
  qomTeaching: {
    usePersianDate: true,
    showSkeleton: true,
    filterCategory: 'فیزیک', // Priority for physics/chemistry articles
  },
};

// ============================================================================
// Skeleton Loader Component
// ============================================================================

function BlogsSkeleton() {
  return (
    <div className="flex flex-wrap gap-6 md:gap-8 items-center justify-center max-w-6xl mx-auto px-4">
      {[...Array(3)].map((_, index) => (
        <BlogCardSkeleton key={index} />
      ))}
    </div>
  );
}

// ============================================================================
// Main Component
// ============================================================================

export const dynamic = 'force-dynamic';

// export default async function BlogsSection({ id = 'blog-posts', mode = 'home' }: BlogsSectionProps) {
//   const config = MODE_CONFIG[mode];

//   // Fetch blogs with caching
//   const blogs = await getCachedWeblogs();

//   // Process blogs based on mode
//   let processedBlogs = blogs;

//   // Apply category filter if specified (for qomTeaching mode)
//   if (config.filterCategory && blogs.length > 0) {
//     const filtered = blogs;
//     // Use filtered if results exist, otherwise use all
//     if (filtered.length > 0) {
//       processedBlogs = filtered;
//     }
//   }

//   // Apply Persian date formatting if needed (for home mode)
//   if (config.usePersianDate) {
//     processedBlogs = processedBlogs.map((blog) => ({
//       ...blog,
//       persianDate: formatPersianDate(blog.publishedAt || blog.createdAt),
//     }));
//   }

//   // Wrap with Suspense if skeleton is enabled
//   if (config.showSkeleton) {
//     return (
//       <Suspense fallback={<BlogsSkeleton />}>
//         <Blogs id={id} lastThreeBlogs={processedBlogs} />
//       </Suspense>
//     );
//   }

//   return <Blogs id={id} lastThreeBlogs={processedBlogs} />;
// }
