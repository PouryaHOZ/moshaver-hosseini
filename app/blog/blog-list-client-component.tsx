'use client';

import { Weblog } from '@/app/lib/strapi';
import { BlogElement } from '@/app/ui/home/blogs'; // Assuming BlogElement is exported from there

export default function BlogListClientComponent({ allBlogs }: { allBlogs: Weblog[] }) {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-12">مقالات مشاوره کنکور</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {allBlogs.map((blog) => (
          <BlogElement key={blog.id} data={blog} />
        ))}
      </div>
    </div>
  );
}
