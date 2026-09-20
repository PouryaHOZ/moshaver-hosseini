'use client';
import { useMemo, useState, useEffect, useRef } from 'react';
import ReviewCard from './review-card';
import ReviewFormModal from './review-form';
import type { Review } from '../../../lib/placeholder';

type Props = {
  initialReviews: Review[]
}

const ITEMS_PER_PAGE = 5;

export default function ReviewsSectionClient({ initialReviews }: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [reviews, setReviews] = useState<Review[]>(initialReviews || []);
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const sliderRef = useRef<HTMLDivElement | null>(null);

  // آمار
  const { averageRating, reviewsCount } = useMemo(() => {
    if (!reviews || reviews.length === 0) {
      return { averageRating: 5, reviewsCount: 0 };
    }
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = sum / reviews.length;
    return {
      averageRating: Number(avg.toFixed(1)),
      reviewsCount: reviews.length,
    };
  }, [reviews]);

  // ساخت JSON-LD شامل AggregateRating و تمام نظرات
  const reviewsJsonLd = useMemo(() => {
    if (reviewsCount === 0) return null;

    const reviewItems = reviews.map((review) => ({
      '@type': 'Review' as const,
      itemReviewed: {
        '@id': 'https://moshaverhosseini.ir/#organization',
      },
      author: {
        '@type': 'Person' as const,
        name: review.fullName,
      },
      reviewBody: review.message,
      reviewRating: {
        '@type': 'Rating' as const,
        ratingValue: String(review.rating),
        bestRating: '5',
        worstRating: '1',
      },
      ...(review.createdAt && {
        datePublished: new Date(review.createdAt).toISOString(),
      }),
    }));

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AggregateRating',
          itemReviewed: {
            '@id': 'https://moshaverhosseini.ir/#organization',
          },
          ratingValue: String(averageRating || 5),
          bestRating: '5',
          worstRating: '1',
          ratingCount: String(reviewsCount),
        },
        ...reviewItems,
      ],
    };
  }, [reviews, averageRating, reviewsCount]);

  // FIX P-04 (P2): cap marquee at first 12 reviews (was duplicating ALL
  // reviews → 50 DOM cards for 25 reviews). 12 cards still create a smooth
  // loop with the CSS marquee animation, while reducing DOM by ~60%.
  const MAX_MARQUEE_CARDS = 12;
  const loopedReviews =
    reviews && reviews.length > 0
      ? [...reviews.slice(0, MAX_MARQUEE_CARDS), ...reviews.slice(0, MAX_MARQUEE_CARDS)]
      : [];

  // کنترل pause-on-hover فقط در حالت اسلایدر
  useEffect(() => {
    if (isExpanded) return; // در حالت expanded انیمیشن نداریم

    const el = sliderRef.current;
    if (!el) return;

    const handleMouseEnter = () => {
      el.style.animationPlayState = 'paused';
    };
    const handleMouseLeave = () => {
      el.style.animationPlayState = 'running';
    };

    el.addEventListener('mouseenter', handleMouseEnter);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mouseenter', handleMouseEnter);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isExpanded]);

  // بعد از submit فرم، دوباره لیست را از API بگیر
  const handleSubmitted = async () => {
    setIsModalOpen(false);
    try {
      const res = await fetch('/api/reviews', { cache: 'no-store' });
      if (res.ok) {
        const data: Review[] = await res.json();
        setReviews(data);
        setCurrentPage(1);
      }
    } catch (e) {
      // می‌توانی اینجا toast خطا اضافه کنی
    }
  };

  // --- Pagination در حالت expanded ---
  const totalPages = Math.ceil(reviews.length / ITEMS_PER_PAGE) || 1;
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedReviews = reviews.slice(startIndex, endIndex);

  const handleToggleExpanded = () => {
    setIsExpanded((prev) => !prev);
    setCurrentPage(1);
  };

  return (
    <section
      id="student-reviews"
      className="w-full bg-slate-50 py-12 md:py-16"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col items-center md:flex-row md:items-center md:justify-between gap-6 mb-8">
          <div>
            <h2 className="text-3xl text-center md:text-right md:text-4xl lg:text-5xl font-bold text-slate-900 mb-2">
              نظرات و تجربیات دانش‌آموزان
            </h2>
            <p className="text-lg md:text-xl lg:text-2xl  text-slate-600 leading-6 max-w-2xl">
              نظرات دانش آموزان، گویای کیفیت مشاوره کنکور و تدریس ماست!
            </p>
          </div>

          {/* Summary & CTA */}
          <div className="flex flex-col items-center md:items-end gap-2">
            {reviewsCount > 0 ? (
              <>
                <div className="flex items-center gap-2">
                  <div className="flex items-center text-yellow-500 text-lg md:text-xl">
                    {'★'.repeat(Math.round(averageRating || 5))}
                  </div>
                  <div className="text-lg md:text-xl text-slate-700">
                    <span className="font-semibold">
                      {averageRating.toFixed(1)}
                    </span>
                    <span className="mx-1 text-slate-500">/</span>
                    <span>۵</span>
                  </div>
                </div>
                <p className="text-s sm:text-md md:text-lg lg:text-xl text-slate-500">
                  بر اساس{' '}
                  <span className="font-medium">{reviewsCount}</span> نظر
                  ثبت‌شده از دانش‌آموزان
                </p>
              </>
            ) : (
              <p className="text-s sm:text-md md:text-lg lg:text-xl text-slate-500">
                هنوز نظری ثبت نشده است. اولین نفری باشید که تجربه‌تان را ثبت
                می‌کنید.
              </p>
            )}

            <div className="flex flex-wrap flex-row-reverse justify-center w-full gap-2 mt-1">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-lg md:text-xl lg:text-2xl font-medium shadow-sm"
              >
                ثبت تجربه شما
              </button>

              {reviewsCount > 0 && (
                <button
                  type="button"
                  onClick={handleToggleExpanded}
                  className="inline-flex items-center justify-center px-3 py-2 rounded-lg border border-slate-300 text-slate-700  text-lg md:text-xl font-medium bg-white hover:bg-slate-50"
                >
                  {isExpanded ? 'بازگشت به نمایش اسلایدی' : 'مشاهده همه نظرات'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* محتوای نظرات */}
        {reviewsCount > 0 ? (
          <>
            {/* حالت پیش‌فرض: اسلایدر دو ردیفه */}
            {!isExpanded && (
              <div className="relative">
                {/* ماسک گرادیانی دو طرف */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-slate-50 to-transparent z-10" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-slate-50 to-transparent z-10" />

                <div className="overflow-hidden">
                  <div
                    ref={sliderRef}
                    className={`
                      flex 
                      flex-wrap
                      gap-4 md:gap-5 
                      w-max
                      animate-reviews-marquee
                    `}
                  >
                    {loopedReviews.map((review, index) => (
                      <div
                        key={`${review.id}-${index}`}
                      >
                        <ReviewCard review={review} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* حالت expanded: گرید با pagination */}
            {isExpanded && (
              <div className="mt-2">
                <div
                  className="
                    grid
                    gap-4 md:gap-5
                    sm:grid-cols-2
                    lg:grid-cols-3
                    w-full
                    justify-center
                  "
                >
                  {paginatedReviews.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="mt-6 flex items-center justify-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentPage((p) => Math.max(1, p - 1))
                      }
                      disabled={safeCurrentPage === 1}
                      className={`
                        px-3 py-1 rounded-md border text-slate-600
                        ${safeCurrentPage === 1
                          ? 'opacity-40 cursor-not-allowed'
                          : 'bg-white hover:bg-slate-50 border-slate-300'
                        }
                      `}
                    >
                      قبلی
                    </button>

                    <span className="px-2 text-slate-500">
                      صفحه{' '}
                      <span className="font-semibold">
                        {safeCurrentPage}
                      </span>{' '}
                      از{' '}
                      <span className="font-semibold">
                        {totalPages}
                      </span>
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setCurrentPage((p) =>
                          Math.min(totalPages, p + 1)
                        )
                      }
                      disabled={safeCurrentPage === totalPages}
                      className={`
                        px-3 py-1 rounded-md border text-slate-600
                        ${safeCurrentPage === totalPages
                          ? 'opacity-40 cursor-not-allowed'
                          : 'bg-white hover:bg-slate-50 border-slate-300'
                        }
                      `}
                    >
                      بعدی
                    </button>
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="mt-4 border border-dashed border-slate-200 rounded-xl p-4 text-center text-xs text-slate-500">
            به محض ثبت اولین نظرات، تجربه‌های دانش‌آموزان در این بخش به صورت
            خودکار نمایش داده می‌شود.
          </div>
        )}

        {/* Trust note */}
        <p className="mt-6 text-[11px] text-slate-500">
          برای حفظ صداقت و شفافیت، تنها نظراتی در سایت نمایش داده می‌شوند که
          مرتبط با خدمات مشاوره بوده و پس از بررسی، تأیید شده باشند.
        </p>

        {/* FIX V-15 (P2): JSON-LD removed - now server-rendered via reviewsGraph() */}

        {/* Modal */}
        {isModalOpen && (
          <ReviewFormModal
            onClose={() => setIsModalOpen(false)}
            onSubmitted={handleSubmitted}
          />
        )}
      </div>
    </section>
  );
}