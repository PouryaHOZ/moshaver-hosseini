import { getWeblogs } from '@/app/lib/strapi';
import Blogs from './blogs';

export default async function BlogsDataFetcher({ id }: { id: string }) {
    const weblogs = await getWeblogs();
    const lastThreeBlogs = weblogs.slice(0, 3);

    return <Blogs id={id} lastThreeBlogs={lastThreeBlogs} />;
}
