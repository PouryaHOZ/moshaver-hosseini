import { getWeblogs } from '@/app/lib/strapi';
import Blogs from '@/app/ui/home/blogs';
export const dynamic = 'force-dynamic';

export default async function TeachingBlogsSection({ id }: { id: string }) {
  // در نسخه واقعی، می‌توانید مطالب مرتبط‌تر را فیلتر کنید
  const lastThreeBlogs = await getWeblogs();
  // اولویت: اگر امکان فیلتر وجود داشت، مقالات فیزیک و شیمی اول باشند
  return <Blogs id={id} lastThreeBlogs={lastThreeBlogs} />;
}
