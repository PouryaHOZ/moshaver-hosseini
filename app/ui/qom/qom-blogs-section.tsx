import { getWeblogs } from '@/app/lib/strapi';
import Blogs from '../home/blogs'; // Assuming Blogs component is reusable

export default async function QomBlogsSection({ id }: { id: string }) {
  const lastThreeBlogs = await getWeblogs();
  return <Blogs id={id} lastThreeBlogs={lastThreeBlogs} />;
}
