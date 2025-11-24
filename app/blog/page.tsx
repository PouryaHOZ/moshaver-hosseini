import { getWeblogs } from '@/app/lib/strapi';
import BlogListClientComponent from './blog-list-client-component';

export const metadata = {
  title: 'مقالات مشاوره کنکور',
  description: 'جدیدترین مقالات و نکات مشاوره کنکور، برنامه ریزی درسی، تدریس خصوصی فیزیک و شیمی برای موفقیت در کنکور سراسری.',
};

export default async function BlogListPage() {
  const allBlogs = await getWeblogs();

  return (
    <BlogListClientComponent allBlogs={allBlogs} />
  );
}
