import { getWeblogs } from '@/app/lib/strapi';
import Blogs from './blogs';

export default async function HomeBlogsSection({ id }: { id: string }) {
  const lastThreeBlogs = await getWeblogs();
  return <Blogs id={id} lastThreeBlogs={lastThreeBlogs} />;
}
