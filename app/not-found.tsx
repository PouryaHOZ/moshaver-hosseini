import profile from '@/public/img/profile.webp';
import eitaaIcon from '@/public/icons/eitaa.svg';
import divarIcon from '@/public/icons/divar.svg';
import { PhoneIcon } from '@heroicons/react/24/solid';
import Image from 'next/image';
import Link from 'next/link';

// FIX AUD-029 (P1): enhanced 404 page with popular-link suggestions
// and a search-friendly layout, instead of just bouncing to homepage.
export default function NotFound() {
  const popularLinks = [
    { href: '/', label: 'صفحه اصلی' },
    { href: '/qom', label: 'مشاوره کنکور در قم' },
    { href: '/qom/teaching', label: 'تدریس فیزیک و شیمی' },
    { href: '/online', label: 'مشاوره آنلاین سراسر کشور' },
    { href: '/contactus', label: 'تماس با ما' },
    { href: '/blog', label: 'وبلاگ' },
  ];

  return (
    <div className="flex items-center min-h-screen justify-center bg-slate-50 flex-col gap-6 py-12 px-4">
      <Image
        className="size-32 border-4 border-slate-400 rounded-full"
        alt="عکس پروفایل دکتر حسینی"
        src={profile}
        width={128}
        height={128}
        sizes="128px"
        placeholder="blur"
      />
      <p className="text-2xl font-bold text-slate-700">۴۰۴ - این صفحه پیدا نشد</p>
      <p className="text-sm text-slate-500 max-w-md text-center">
        صفحه‌ای که دنبال آن بودید پیدا نشد. ممکن است آدرس اشتباه باشد یا صفحه حذف شده باشد.
        می‌توانید به یکی از صفحات زیر بروید یا با ما تماس بگیرید.
      </p>

      {/* Popular links grid - helps users (and crawlers) discover content */}
      <nav aria-label="صفحات محبوب" className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl w-full mt-2">
        {popularLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="px-4 py-3 text-center text-sm font-medium text-slate-700 bg-white rounded-lg border border-slate-200 hover:border-amber-400 hover:text-amber-600 transition-colors shadow-sm"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <Link
        className="mt-4 px-6 py-2 bg-amber-500 text-white rounded-lg shadow-md hover:bg-amber-600 transition-colors font-semibold"
        href="/"
      >
        بازگشت به صفحه اصلی
      </Link>

      {/* Contact options */}
      <div className="flex gap-6 mt-6">
        <a
          title="تلفن"
          href="tel:09931434970"
          aria-label="تماس تلفنی"
          className="flex items-center justify-center size-12 border-2 border-slate-600 text-slate-600 rounded-full hover:bg-amber-50 hover:border-amber-400 hover:text-amber-600 transition-colors"
        >
          <PhoneIcon className="size-6" />
        </a>
        <a
          rel="noopener"
          title="کانال ایتا"
          target="_blank"
          href="https://eitaa.com/rah_sefid"
          aria-label="کانال ایتا"
          className="flex items-center justify-center size-12 border-2 border-slate-600 rounded-full hover:bg-amber-50 hover:border-amber-400 transition-colors"
        >
          <Image src={eitaaIcon} alt="ایتا" width={24} height={24} sizes="24px" className="size-6" />
        </a>
        <a
          rel="noopener"
          title="دیوار"
          target="_blank"
          href="https://divar.ir/v/AayFbVEb"
          aria-label="صفحه دیوار"
          className="flex items-center justify-center size-12 border-2 border-slate-600 rounded-full hover:bg-amber-50 hover:border-amber-400 transition-colors"
        >
          <Image src={divarIcon} alt="دیوار" width={24} height={24} sizes="24px" className="size-6" />
        </a>
      </div>
    </div>
  );
}
