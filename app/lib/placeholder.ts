export type Review = {
  id: number
  fullName: string           // نام کامل
  grade: string              // پایه
  major: string              // رشته
  admissionResult?: string   // قبولی (مثلاً: پزشکی شیراز، حقوق تهران، ... یا خالی اگر هنوز کنکور نداده)
  city: string               // شهر
  serviceType: string        // نوع خدمت
  message: string            // نظر
  rating: number             // امتیاز 1-5
  createdAt: string          // تاریخ ثبت (فعلاً string)
}
