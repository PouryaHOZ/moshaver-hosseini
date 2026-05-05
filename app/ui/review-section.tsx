// app/(main)/components/ReviewsSection.tsx
import ReviewsSectionClient from "./review-section-client"
import type { Review } from "../lib/placeholder"
import { mapPostgresRowsToObjects } from "../lib/db"

// اگر می‌خواهی مستقیم از DB بخوانی، می‌توانی از sql استفاده کنی
// اینجا برای سادگی از fetch به API استفاده می‌کنیم.
async function getReviews(): Promise<any> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/reviews`, {
    // برای SSR + revalidate:
    next: { revalidate: 0 }, // کش یک دقیقه‌ای
  })

  if (!res.ok) {
    return []
  }

  return res.json()
}

export default async function ReviewsSection() {
  const reviews= await getReviews()
  console.log(reviews)
  console.log(mapPostgresRowsToObjects<Review>(reviews))

  return <ReviewsSectionClient initialReviews={reviews} />
}
