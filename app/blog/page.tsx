import { getWeblogs } from '@/app/lib/strapi';
import { Suspense } from 'react';
import { BlogListSkeleton } from '@/app/ui/skeletons';
import { formatPersianDate } from '@/app/lib/dateUtils';
import BlogPageLayout from './blog-page-layout';
import Breadcrumbs from '@/app/ui/breadcrumbs'; // Import Breadcrumbs

export const metadata = {
  title: 'وبلاگ دکتر حسینی | مقالات تخصصی مشاوره کنکور و تدریس فیزیک و شیمی',
  description: 'جدیدترین مقالات آموزشی، بودجه‌بندی کنکور و روش‌های مطالعه دروس فیزیک و شیمی توسط دکتر محمدمهدی حسینی. راهنمای گام‌به‌گام برای قبولی در رشته‌های تاپ تجربی و ریاضی.',
  // FIX AUD-005 (P0): server-rendered canonical.
  alternates: { canonical: '/blog' },
};

// async function BlogListContent() {
//   const allBlogs = await getWeblogs();

//   const formattedBlogs = allBlogs.map(blog => ({
//     ...blog,
//     persianDate: formatPersianDate(blog.publishedAt || blog.createdAt),
//   }));
//   return <BlogPageLayout allBlogs={formattedBlogs} />;
// }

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
        {/* <BlogListContent /> */}
      </Suspense>
    </>
  );
}
