// app/(main)/components/ReviewsSection.tsx
import ReviewsSectionClient from './review-section-client';
// import type { Review } from '../../../lib/placeholder';
import { staticReviews } from '@/app/lib/static-reviews';
// import { mapPostgresRowsToObjects } from '../lib/db';

// async function getReviews(): Promise<Review[]> {
//   // const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/reviews`, {
//   //   // برای SSR + revalidate:
//   //   next: { revalidate: 0 }, // کش یک دقیقه‌ای
//   // });

//   // if (!res.ok) {
//   //   return [];
//   // }

//   // return res.json();
// }

export default async function ReviewsSection() {
  // const reviews = await getReviews();

  return <ReviewsSectionClient initialReviews={staticReviews} />;
}
