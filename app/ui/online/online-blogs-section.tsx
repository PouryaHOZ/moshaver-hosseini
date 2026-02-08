import { getWeblogs } from '@/app/lib/strapi';
import Blogs from '../home/blogs'; // Assuming Blogs component is reusable
export const dynamic = 'force-dynamic';

export default async function OnlineBlogsSection({ id }: { id: string }) {
  const lastThreeBlogs = await getWeblogs();
  return <Blogs id={id} lastThreeBlogs={lastThreeBlogs} />;
}
