import { getWeblogs } from '@/app/lib/strapi';
import { Suspense } from 'react';
import { BlogListSkeleton } from '@/app/ui/skeletons';
import { formatPersianDate } from '@/app/lib/dateUtils';
import BlogPageLayout from './blog-page-layout';
import Breadcrumbs from '@/app/ui/breadcrumbs'; // Import Breadcrumbs

export const metadata = {
  title: 'وبلاگ | بهترین مشاور کنکور سراسر کشور - دکتر حسینی',
  description: 'جدیدترین مقالات و نکات مشاوره کنکور، برنامه ریزی درسی، تدریس خصوصی فیزیک و شیمی برای موفقیت در کنکور سراسری.',
};

async function BlogListContent() {
  const allBlogs = await getWeblogs();

  const formattedBlogs = allBlogs.map(blog => ({
    ...blog,
    persianDate: formatPersianDate(blog.publishedAt || blog.createdAt),
  }));
  return <BlogPageLayout allBlogs={formattedBlogs} />;
}

export default function BlogListPage() {

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'خانه', href: '/' },
          { label: 'مقالات', href: '/blog' },
        ]}
      />
      <Suspense fallback={<BlogListSkeleton />}>
        <BlogListContent />
      </Suspense>
    </>
  );
}
