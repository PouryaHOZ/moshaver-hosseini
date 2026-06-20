import type { Review } from '../../../lib/placeholder';

function formatReviewDate(createdAt: string | Date) {
  const date =
    createdAt instanceof Date ? createdAt : new Date(createdAt);

  return date.toLocaleDateString('fa-IR', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  });
}

export default function ReviewCard({ review }: { review: Review }) {
  return (
    <article
      className="bg-white border border-slate-100 shadow-sm rounded-2xl p-5 flex flex-col h-fit w-fit"
      itemScope
      itemType="https://schema.org/Review"
    >
      <header className="flex items-start justify-between flex-col md:flex-row gap-3 mb-3">
        <div>
          {/* نام دانش‌آموز */}
          <h3
            className="text-sm md:text-md lg:text-lg font-semibold text-slate-800"
            itemProp="author"
          >
            {review.fullName}
          </h3>

          {/* پایه / رشته / شهر / نوع خدمت */}
          <div className="mt-1 text-xs md:text-sm lg:text-md text-slate-500 space-x-1 rtl:space-x-reverse">
            {review.grade && <span>{review.grade}</span>}

            {review.major && (
              <>
                <span>•</span>
                <span>{review.major}</span>
              </>
            )}

            {review.city && (
              <>
                <span>•</span>
                <span>{review.city}</span>
              </>
            )}

            {review.serviceType && (
              <>
                <span>•</span>
                <span>{review.serviceType}</span>
              </>
            )}
          </div>

          {/* قبولی (اختیاری) */}
          {review.admissionResult && (
            <div className="mt-1 inline-flex items-center gap-1 text-xs md:text-sm lg:text-md text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
              <span className="text-[10px]">🎓</span>
              <span>قبولی: {review.admissionResult}</span>
            </div>
          )}
        </div>

        {/* امتیاز */}
        <div
          className="flex items-center gap-1"
          itemProp="reviewRating"
          itemScope
          itemType="https://schema.org/Rating"
        >
          <span className="text-xs md:text-sm lg:text-md text-slate-500">
            {review.rating}
          </span>
          <span className="text-yellow-500 text-sm md:text-md lg:text-lg">
            {'★'.repeat(Math.round(review.rating))}
          </span>
          <meta
            itemProp="ratingValue"
            content={String(review.rating)}
          />
          <meta itemProp="bestRating" content="5" />
        </div>
      </header>

      {/* متن نظر */}
      <p
        className="text-sm md:text-md lg:text-lg whitespace-pre-line text-slate-700 leading-6 text-wrap w-64"
        itemProp="reviewBody"
      >
        {review.message}
      </p>

      {/* تاریخ */}
      <footer className="mt-3 text-xs md:text-sm lg:text-md text-slate-400 flex items-center justify-between">
        <span>{formatReviewDate(review.createdAt)}</span>
      </footer>
    </article>
  );
}
