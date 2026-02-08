import { getWeblogs } from '@/app/lib/strapi';
import Blogs from './blogs';
import { formatPersianDate } from '@/app/lib/dateUtils';

export const dynamic = 'force-dynamic';

export default async function HomeBlogsSection({ id }: { id: string }) {
  const lastThreeBlogs = await getWeblogs();
  const formattedBlogs = lastThreeBlogs.map(blog => ({
    ...blog,
    persianDate: formatPersianDate(blog.publishedAt || blog.createdAt),
  }));
  return <Blogs id={id} lastThreeBlogs={formattedBlogs} />;
}
