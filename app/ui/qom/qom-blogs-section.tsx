import { getWeblogs } from '@/app/lib/strapi';
import Blogs from '../home/blogs'; // Assuming Blogs component is reusable
import { BlogCardSkeleton } from '../skeletons';
import { Suspense } from 'react';
export const dynamic = 'force-dynamic';

export default async function QomBlogsSection({ id }: { id: string }) {
  const lastThreeBlogs = await getWeblogs();
  return <Suspense fallback={
    <div className="flex flex-wrap gap-6 md:gap-8 items-center justify-center max-w-6xl mx-auto px-4">
      {[...Array(3)].map((_, index) => (
        <BlogCardSkeleton key={index} />
      ))}
    </div>
  }><Blogs id={id} lastThreeBlogs={lastThreeBlogs} />
  </Suspense>;
}
