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

      if (res.status == 500) {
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-800">
            ثبت تجربه شما
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-sm"
          >
            بستن
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-sm">
          {/* نام کامل */}
          <div>
            <label className="block mb-1 text-xs text-slate-600">
              نام کامل *
            </label>
            <input
              className="w-full border border-slate-200 rounded-lg px-3 py-2"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          {/* پایه + رشته */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block mb-1 text-xs text-slate-600">
                پایه *
              </label>
              <input
                className="w-full border border-slate-200 rounded-lg px-3 py-2"
                placeholder="مثلاً: دوازدهم"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-xs text-slate-600">
                رشته *
              </label>
              <input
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
              <label className="block mb-1 text-xs text-slate-600">
                شهر *
              </label>
              <input
                className="w-full border border-slate-200 rounded-lg px-3 py-2"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-xs text-slate-600">
                نوع خدمت *
              </label>
              <select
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
            <label className="block mb-1 text-xs text-slate-600">
              قبولی (اگر شده‌اید)
            </label>
            <input
              className="w-full border border-slate-200 rounded-lg px-3 py-2"
              placeholder="مثلاً: پزشکی دانشگاه شیراز، کنکور ۱۴۰۳"
              value={admissionResult}
              onChange={(e) => setAdmissionResult(e.target.value)}
            />
            <p className="mt-1 text-[11px] text-slate-400">
              اگر هنوز کنکور نداده‌اید، این بخش را خالی بگذارید.
            </p>
          </div>

          {/* امتیاز */}
          <div>
            <label className="block mb-1 text-xs text-slate-600">
              امتیاز شما *
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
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
          </div>

          {/* نظر */}
          <div>
            <label className="block mb-1 text-xs text-slate-600">
              نظر / تجربه شما *
            </label>
            <textarea
              className="w-full border border-slate-200 rounded-lg px-3 py-2 h-28 resize-none"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          {/* دکمه‌ها */}
          <div className="flex items-center justify-between pt-2">
            <p className="text-[11px] text-slate-400">
              نظر شما بعد از بررسی و تأیید، در سایت نمایش داده می‌شود.
            </p>
            <button
              type="submit"
              disabled={isSubmitting}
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
