import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '../ui/json-ld';
import { webPageSchema } from '../lib/schema-data';

export const metadata: Metadata = {
  title: 'سیاست حفظ حریم خصوصی | مشاور کنکور دکتر حسینی',
  description:
    'سیاست حریم خصوصی وب‌سایت مشاور کنکور دکتر حسینی. نحوه جمع‌آوری، استفاده و حفاظت از اطلاعات کاربران و کوکی‌ها.',
  alternates: { canonical: '/privacy-policy' },
};

// AUD-072 (P3): Privacy policy page. YMYL trust signal - having a
// privacy policy and terms of service is a documented E-E-A-T signal,
// especially for sites that collect contact information (form submissions,
// phone numbers, etc.).
export default function PrivacyPolicyPage() {
  return (
    <>
    <JsonLd data={webPageSchema({
      path: '/privacy-policy',
      name: 'سیاست حفظ حریم خصوصی | مشاور کنکور دکتر حسینی',
      description: 'سیاست حریم خصوصی وب‌سایت مشاور کنکور دکتر حسینی.',
    })} />
    <div className="min-h-screen pt-24 md:pt-28 pb-12 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          سیاست حفظ حریم خصوصی
        </h1>
        <p className="text-sm text-gray-500 mb-8">آخرین به‌روزرسانی: سپتامبر ۲۰۲۶</p>

        <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۱. مقدمه</h2>
            <p>
              وب‌سایت moshaverhosseini.ir متعلق به دکتر محمدمهدی حسینی است. این سیاست
              نحوه جمع‌آوری، استفاده و محافظت از اطلاعات شخصی شما را در هنگام استفاده
              از وب‌سایت و خدمات مشاوره شرح می‌دهد.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۲. اطلاعات جمع‌آوری شده</h2>
            <p className="mb-3">ما ممکن است اطلاعات زیر را جمع‌آوری کنیم:</p>
            <ul className="list-disc pr-6 space-y-2">
              <li>
                <strong>اطلاعات تماس:</strong> شماره تلفن، نام، و مواردی که در هنگام
                رزرو مشاوره ارائه می‌دهید.
              </li>
              <li>
                <strong>اطلاعات مرور:</strong> آدرس IP، نوع مرورگر، صفحات مشاهده شده،
                زمان بازدید، و صفحات ارجاعی.
              </li>
              <li>
                <strong>کوکی‌ها و فناوری‌های مشابه:</strong> برای بهبود تجربه کاربری،
                تحلیل ترافیک، و شخصی‌سازی محتوا.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۳. استفاده از اطلاعات</h2>
            <p className="mb-3">ما از اطلاعات شما برای اهداف زیر استفاده می‌کنیم:</p>
            <ul className="list-disc pr-6 space-y-2">
              <li>ارائه خدمات مشاوره و ارتباط با شما</li>
              <li>بهبود محتوا و خدمات وب‌سایت</li>
              <li>تحلیل رفتار کاربران برای بهبود UX</li>
              <li>ارسال اطلاعیه‌ها و اخبار مرتبط (با رضایت شما)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۴. اشتراک‌گذاری اطلاعات</h2>
            <p>
              ما اطلاعات شخصی شما را به اشتراک‌گذاری نمی‌کنیم، مگر در موارد زیر:
            </p>
            <ul className="list-disc pr-6 space-y-2 mt-3">
              <li>هنگامی که قانوناً ملزم باشیم</li>
              <li>برای پاسخ به درخواست‌های قانونی از مراجع ذی‌صلاح</li>
              <li>با ارائه‌دهندگان خدمات مورد اعتماد (مانند ارائه‌دهنده هاست یا CDN) که برای راه‌اندازی وب‌سایت ضروری هستند</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۵. کوکی‌ها</h2>
            <p>
              وب‌سایت ما از کوکی‌ها برای ذخیره ترجیحات کاربر و تحلیل ترافیک استفاده
              می‌کند. شما می‌توانید کوکی‌ها را در تنظیمات مرورگر خود غیرفعال کنید.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۶. ابزارهای تحلیلی</h2>
            <p>
              ما از Google Analytics، Vercel Analytics، Microsoft Clarity و Speed Insights
              برای تحلیل ترافیک وب‌سایت استفاده می‌کنیم. این ابزارها ممکن است کوکی
              خود را تنظیم کنند و اطلاعات ناشناس (مانند نوع مرورگر و آدرس IP) را جمع‌آوری
              کنند. اطلاعات IP قبل از استفاده برای گزارش‌دهی، ناشناس می‌شود.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۷. امنیت داده‌ها</h2>
            <p>
              ما اقدامات امنیتی معقولی را برای محافظت از اطلاعات شخصی شما انجام می‌دهیم،
              شامل استفاده از پروتکل HTTPS، هدرهای CSP، و رمزنگاری در حالت استراحت.
              با این حال، هیچ روش انتقال یا ذخیره‌سازی الکترونیکی ۱۰۰٪ امن نیست.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۸. حقوق کاربر</h2>
            <p>
              شما این حقوق را دارید:
            </p>
            <ul className="list-disc pr-6 space-y-2 mt-3">
              <li>دسترسی به اطلاعات شخصی که ما درباره شما داریم</li>
              <li>درخواست اصلاح یا حذف اطلاعات</li>
              <li>انصراف از دریافت اطلاعیه‌های ایمیل یا پیامکی</li>
              <li>غیرفعال کردن کوکی‌ها در مرورگر</li>
            </ul>
            <p className="mt-3">
              برای اعمال این حقوق، با شماره <a href="tel:09931434970" className="text-amber-600 hover:underline">09931434970</a> تماس بگیرید.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۹. تغییرات</h2>
            <p>
              ما ممکن است این سیاست را به‌روزرسانی کنیم. تغییرات در همین صفحه منتشر
              خواهد شد. ادامه استفاده از وب‌سایت پس از تغییرات به منزله پذیرش سیاست
              جدید است.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">۱۰. تماس</h2>
            <p>
              برای سوالات در مورد این سیاست، با ما تماس بگیرید:
            </p>
            <ul className="list-none pr-0 space-y-2 mt-3">
              <li>تلفن: <a href="tel:09931434970" className="text-amber-600 hover:underline">09931434970</a></li>
              <li>کانال ایتا: <a href="https://eitaa.com/rah_sefid" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">@rah_sefid</a></li>
              <li>آدرس: قم، زنبیل‌آباد، بلوار عراقی، شهر پزشکان، طبقه 3</li>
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
