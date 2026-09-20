'use client';

// FIX AUD-031 (P1): top-level error boundary. Catches unhandled runtime
// errors anywhere in the app and renders a graceful 500 page with retry
// guidance, instead of Next.js's default error UI.
//
// Must be a client component (per Next.js requirement) so it can use the
// `reset` function from React's error-boundary API.

import { useEffect } from 'react';
import Link from 'next/link';
import { PhoneIcon } from '@heroicons/react/24/solid';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to analytics / Sentry (currently console only).
    console.error('[app/error.tsx] Unhandled error:', error);
  }, [error]);

  return (
    <div className="flex items-center min-h-screen justify-center bg-slate-50 flex-col gap-6 py-12 px-4">
      <div className="text-5xl">⚠️</div>
      <h1 className="text-2xl font-bold text-slate-700">خطای سرور</h1>
      <p className="text-sm text-slate-500 max-w-md text-center">
        متاسفانه خطایی رخ داده است. لطفاً دوباره تلاش کنید یا با ما تماس بگیرید.
      </p>

      {error.digest && (
        <p className="text-xs text-slate-500 font-mono">
          شناسه خطا: {error.digest}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
        <button
          onClick={reset}
          className="px-6 py-2 bg-amber-500 text-white rounded-lg shadow-md hover:bg-amber-600 transition-colors font-semibold"
        >
          تلاش مجدد
        </button>
        <Link
          href="/"
          className="px-6 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg shadow-sm hover:border-amber-400 hover:text-amber-600 transition-colors font-semibold"
        >
          بازگشت به صفحه اصلی
        </Link>
        <a
          href="tel:09931434970"
          aria-label="تماس تلفنی"
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg shadow-sm hover:border-amber-400 transition-colors"
        >
          <PhoneIcon className="size-5" />
          <span className="text-sm font-medium">تماس با پشتیبانی</span>
        </a>
      </div>
    </div>
  );
}
