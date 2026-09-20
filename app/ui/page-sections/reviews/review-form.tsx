'use client';

import { useState } from 'react';

type Props = {
  onClose: () => void
  onSubmitted?: () => void
}

export default function ReviewFormModal({ onClose, onSubmitted }: Props) {
  const [fullName, setFullName] = useState('');
  const [grade, setGrade] = useState('');
  const [major, setMajor] = useState('');
  const [admissionResult, setAdmissionResult] = useState('');
  const [city, setCity] = useState('');
  const [serviceType, setServiceType] = useState('مشاوره هفتگی');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !grade || !major || !city || !serviceType || !message) {
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        fullName,
        grade,
        major,
        admissionResult: admissionResult || null,
        city,
        serviceType,
        rating,
        message,
      };
      // console.log('review payload:', payload);

      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (res.status === 500) {
        throw new Error('خطا در ثبت نظر. لطفاً دوباره تلاش کنید.');
      }
      alert('نظر شما ثبت شد و بعد از تأیید در سایت نمایش داده می‌شود ✅');
      onSubmitted?.();
      onClose();
    } catch (error) {
      console.error(error);
      alert(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // FIX AUD-080 (P1): all form labels now linked to inputs via htmlFor/id
  // so screen readers can announce the pairing. Also added autoComplete
  // hints for better UX on mobile.
  // FIX AUD-075 (P1): replaced backdrop-blur-sm with solid bg-slate-900/60
  // (Playwright-incompatible; falls back to semi-transparent if unsupported).

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-form-title"
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 mx-4">
        <div className="flex items-center justify-between mb-4">
          <h3 id="review-form-title" className="text-lg font-semibold text-slate-800">
            ثبت تجربه شما
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن فرم"
            className="text-slate-500 hover:text-slate-600 text-sm"
          >
            بستن
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-sm">
          {/* نام کامل */}
          <div>
            <label htmlFor="review-fullName" className="block mb-1 text-xs text-slate-600">
              نام کامل *
            </label>
            <input
              id="review-fullName"
              name="fullName"
              autoComplete="name"
              className="w-full border border-slate-200 rounded-lg px-3 py-2"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          {/* پایه + رشته */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="review-grade" className="block mb-1 text-xs text-slate-600">
                پایه *
              </label>
              <input
                id="review-grade"
                name="grade"
                className="w-full border border-slate-200 rounded-lg px-3 py-2"
                placeholder="مثلاً: دوازدهم"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="review-major" className="block mb-1 text-xs text-slate-600">
                رشته *
              </label>
              <input
                id="review-major"
                name="major"
                className="w-full border border-slate-200 rounded-lg px-3 py-2"
                placeholder="مثلاً: تجربی"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                required
              />
            </div>
          </div>

          {/* شهر + نوع خدمت */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label htmlFor="review-city" className="block mb-1 text-xs text-slate-600">
                شهر *
              </label>
              <input
                id="review-city"
                name="city"
                autoComplete="address-level2"
                className="w-full border border-slate-200 rounded-lg px-3 py-2"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="review-serviceType" className="block mb-1 text-xs text-slate-600">
                نوع خدمت *
              </label>
              <select
                id="review-serviceType"
                name="serviceType"
                className="w-full border border-slate-200 rounded-lg px-3 py-2"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                required
              >
                <option>مشاوره هفتگی</option>
                <option>جلسه برنامه‌ریزی</option>
                <option>تدریس در آموزشگاه فیزیک و شیمی</option>
                <option>تدریس خصوصی فیزیک و شیمی</option>
                <option>سایر</option>
              </select>
            </div>
          </div>

          {/* قبولی (اگر شده) */}
          <div>
            <label htmlFor="review-admissionResult" className="block mb-1 text-xs text-slate-600">
              قبولی (اگر شده‌اید)
            </label>
            <input
              id="review-admissionResult"
              name="admissionResult"
              className="w-full border border-slate-200 rounded-lg px-3 py-2"
              placeholder="مثلاً: پزشکی دانشگاه شیراز، کنکور ۱۴۰۳"
              value={admissionResult}
              onChange={(e) => setAdmissionResult(e.target.value)}
            />
            <p className="mt-1 text-[11px] text-slate-500">
              اگر هنوز کنکور نداده‌اید، این بخش را خالی بگذارید.
            </p>
          </div>

          {/* امتیاز - fieldset/legend for grouped radio-style buttons */}
          <fieldset>
            <legend className="block mb-1 text-xs text-slate-600">
              امتیاز شما *
            </legend>
            <div
              className="flex items-center gap-2"
              role="radiogroup"
              aria-label="امتیاز شما"
            >
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={rating === value}
                  aria-label={`${value} ستاره`}
                  onClick={() => setRating(value)}
                  className={`px-2 py-1 rounded-lg border text-sm ${rating === value
                      ? 'bg-yellow-400/90 border-yellow-500 text-slate-800'
                      : 'bg-white border-slate-200 text-slate-600'
                    }`}
                >
                  {'★'.repeat(value)}
                </button>
              ))}
            </div>
          </fieldset>

          {/* نظر */}
          <div>
            <label htmlFor="review-message" className="block mb-1 text-xs text-slate-600">
              نظر / تجربه شما *
            </label>
            <textarea
              id="review-message"
              name="message"
              className="w-full border border-slate-200 rounded-lg px-3 py-2 h-28 resize-none"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          {/* دکمه‌ها */}
          <div className="flex items-center justify-between pt-2">
            <p className="text-[11px] text-slate-500">
              نظر شما بعد از بررسی و تأیید، در سایت نمایش داده می‌شود.
            </p>
            <button
              type="submit"
              disabled={true}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg disabled:opacity-60"
            >
              {isSubmitting ? 'در حال ارسال...' : 'ثبت نظر'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
