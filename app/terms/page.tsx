import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '../ui/json-ld';
import { webPageSchema } from '../lib/schema-data';

export const metadata: Metadata = {
  title: 'شرایط و قوانین استفاده | مشاور کنکور دکتر حسینی',
  description:
    'شرایط و قوانین استفاده از خدمات مشاوره کنکور دکتر محمدمهدی حسینی. نحوه ارائه خدمات، پرداخت و انصراف.',
  alternates: { canonical: '/terms' },
};

// AUD-072 (P3): Terms of Service page. YMYL trust signal alongside the
// privacy policy. Required for E-E-A-T compliance, especially for sites
// offering paid consultation services.
export default function TermsPage() {
  return (
    <>
    <JsonLd data={webPageSchema({
      path: '/terms',
      name: 'شرایط و قوانین استفاده | مشاور کنکور دکتر حسینی',
      description: 'شرایط و قوانین استفاده از خدمات مشاوره کنکور دکتر محمدمهدی حسینی.',
    })} />
    <div className="min-h-screen pt-24 md:pt-28 pb-12 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          شرایط و قوانین استفاده
        </h1>
        <p className="text-sm text-gray-500 mb-8">آخرین به‌روزرسانی: سپتامبر ۲۰۲۶</p>

        <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۱. پذیرش شرایط</h2>
            <p>
              با استفاده از وب‌سایت moshaverhosseini.ir و خدمات مشاوره دکتر محمدمهدی
              حسینی، شما این شرایط و قوانین را می‌پذیرید. اگر با هر بخش از این شرایط
              موافق نیستید، لطفاً از خدمات استفاده نکنید.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۲. خدمات ارائه‌شده</h2>
            <p className="mb-3">خدمات شامل موارد زیر است:</p>
            <ul className="list-disc pr-6 space-y-2">
              <li>مشاوره کنکور حضوری در قم</li>
              <li>مشاوره آنلاین و تلفنی در سراسر کشور</li>
              <li>تدریس خصوصی فیزیک و شیمی</li>
              <li>برنامه‌ریزی شخصی درسی</li>
              <li>مشاوره انتخاب رشته</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۳. رزرو و پرداخت</h2>
            <p>
              رزرو جلسات مشاوره از طریق تماس تلفنی یا پیام ایتا انجام می‌شود.
              جزئیات پرداخت (تعرفه، روش پرداخت، شرایط بازگشت وجه) در زمان رزرو
              به شما اعلام خواهد شد. جلسه اول ارزیابی رایگان است.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۴. تعهدات مشاور</h2>
            <p className="mb-3">دکتر حسینی متعهد می‌شود:</p>
            <ul className="list-disc pr-6 space-y-2">
              <li>برنامه‌ریزی شخصی‌سازی شده برای هر دانش‌آموز ارائه دهد</li>
              <li>گزارش‌کار روزانه را بررسی و به آن بازخورد دهد</li>
              <li>در دسترس بودن برای سوالات درسی و انگیزشی</li>
              <li>رازداری کامل اطلاعات دانش‌آموز</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۵. تعهدات دانش‌آموز</h2>
            <p className="mb-3">دانش‌آموز متعهد می‌شود:</p>
            <ul className="list-disc pr-6 space-y-2">
              <li>گزارش‌کار روزانه را به‌موقع ارسال کند</li>
              <li>به برنامه‌ریزی ارائه‌شده پایبند باشد</li>
              <li>در جلسات مشاوره حاضر باشد (یا حداقل ۲۴ ساعت قبل تلفنی هماهنگ کند)</li>
              <li>احترام به زمان مشاور و سایر دانش‌آموزان</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۶. ضمانت نتایج</h2>
            <p>
              مشاوره کنکور به‌عنوان ابزار کمکی برای بهبود شانس قبولی ارائه می‌شود.
              نتیجه نهایی کنکور تابع عوامل متعددی است (تلاش شخصی دانش‌آموز، شرایط
              روز کنکور، میزان رقابت). هیچ مشاور کنکوری نمی‌تواند قبولی در رشته
              خاص را تضمین کند. شعار "موفقیت تضمینی" به معنای تعهد کامل مشاور به
              تلاش حداکثری است، نه نتیجه قطعی.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۷. انصراف و بازگشت وجه</h2>
            <p>
              دانش‌آموز می‌تواند تا قبل از شروع سومین جلسه مشاوره، انصراف خود را
              اعلام کند و مبلغ متناسب با جلسات برگزار نشده بازگردانده خواهد شد.
              پس از سومین جلسه، مبلغ پرداختی قابل بازگشت نیست.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۸. مالکیت معنوی</h2>
            <p>
              تمام محتوای وب‌سایت (مقالات، جزوات، ویدیوها، طرح درس‌ها) متعلق به دکتر
              محمدمهدی حسینی است. کپی‌برداری، نشر مجدد یا استفاده تجاری بدون اجازه
              کتبی ممنوع است.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۹. تغییرات شرایط</h2>
            <p>
              ما ممکن است این شرایط را به‌روزرسانی کنیم. تغییرات در همین صفحه منتشر
              خواهد شد. ادامه استفاده از خدمات پس از تغییرات به منزله پذیرش شرایط
              جدید است.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۱۰. تماس</h2>
            <p>
              برای سوالات در مورد این شرایط:
            </p>
            <ul className="list-none pr-0 space-y-2 mt-3">
              <li>تلفن: <a href="tel:09931434970" className="text-amber-600 hover:underline">09931434970</a></li>
              <li>کانال ایتا: <a href="https://eitaa.com/rah_sefid" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">@rah_sefid</a></li>
            </ul>
          </section>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/"
            className="inline-block px-6 py-2 bg-amber-500 text-white rounded-lg shadow-md hover:bg-amber-600 transition-colors font-semibold"
          >
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    </div>
    </>
  );
}
