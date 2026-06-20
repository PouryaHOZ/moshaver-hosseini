// import { NextResponse } from 'next/server';
// import { mapPostgresRowsToObjects, query } from '@/app/lib/db';
// import { Review } from '@/app/lib/placeholder';
// import { baleSendMessage } from '@/app/lib/bale';

// export async function GET() {
//     try {
//         const reviewsResult = await query(
//             `
//       SELECT 
//         id,
//         full_name as "fullName",
//         grade,
//         major,
//         admission_result as "admissionResult",
//         city,
//         service_type as "serviceType",
//         message,
//         rating,
//         created_at as "createdAt"
//       FROM reviews
//       WHERE status = 'approved'
//       ORDER BY created_at DESC
//       `
//         );

//         const reviews: Review[] | undefined =
//             mapPostgresRowsToObjects<Review>(reviewsResult);

//         return NextResponse.json(reviews);
//     } catch (error) {
//         console.error('GET /api/reviews error:', error);
//         return NextResponse.json(
//             { error: 'خطا در دریافت نظرات' },
//             { status: 500 }
//         );
//     }
// }

// export async function POST(req: Request) {
//     try {
//         const body = await req.json();

//         const {
//             fullName,
//             grade,
//             major,
//             admissionResult,
//             city,
//             serviceType,
//             message,
//             rating,
//         } = body;

//         if (!fullName || !grade || !major || !city || !serviceType || !message) {
//             return NextResponse.json(
//                 { error: 'اطلاعات ناقص است' },
//                 { status: 400 }
//             );
//         }

//         const numericRating =
//             rating !== undefined && rating !== null && rating !== ''
//                 ? Number(rating)
//                 : null;

//         if (numericRating !== null && (Number.isNaN(numericRating) || numericRating < 1 || numericRating > 5)) {
//             return NextResponse.json(
//                 { error: 'امتیاز باید عددی بین 1 تا 5 باشد' },
//                 { status: 400 }
//             );
//         }

//         // ثبت نظر و گرفتن id / created_at واقعی از دیتابیس
//         const insertResult = await query(
//             `
//       INSERT INTO reviews (
//         full_name,
//         grade,
//         major,
//         admission_result,
//         city,
//         service_type,
//         message,
//         rating,
//         status
//       ) VALUES (
//         $1, $2, $3, $4, $5, $6, $7, $8, 'pending'
//       )
//       RETURNING
//         id,
//         full_name as "fullName",
//         grade,
//         major,
//         admission_result as "admissionResult",
//         city,
//         service_type as "serviceType",
//         message,
//         rating,
//         created_at as "createdAt"
//       `,
//             [
//                 fullName,
//                 grade,
//                 major,
//                 admissionResult ?? null,
//                 city,
//                 serviceType,
//                 message,
//                 numericRating,
//             ]
//         );

//         const insertedRows = mapPostgresRowsToObjects<Review & { id: number }>(insertResult);
//         const insertedReview = insertedRows?.[0];

//         if (!insertedReview) {
//             throw new Error('Insert succeeded but no row was returned');
//         }

//         const reviewId = insertedReview.id;
//         const createdAt = insertedReview.createdAt;

//         const text = [
//             '👤 نظر جدید ثبت شد:',
//             '',
//             `نام: ${insertedReview.fullName}`,
//             `امتیاز: ${insertedReview.rating ?? '-'}/5`,
//             `رشته و پایه: ${insertedReview.major} ${insertedReview.grade}`,
//             `قبولی: ${insertedReview.admissionResult ?? '-'}`,
//             `شهر: ${insertedReview.city}`,
//             `نوع خدمات: ${insertedReview.serviceType}`,
//             `متن نظر: ${insertedReview.message}`,
//             '',
//             `ID دیتابیس: ${reviewId}`,
//             `تاریخ: ${new Date(createdAt).toLocaleString('fa-IR')}`,
//         ].join('\n');

//         const reply_markup = {
//             inline_keyboard: [
//                 [
//                     { text: '✅ تایید', callback_data: `approve:${reviewId}` },
//                     { text: '❌ رد', callback_data: `reject:${reviewId}` },
//                 ],
//             ],
//         };

//         const baleRes = await baleSendMessage({
//             chat_id: process.env.BALE_ADMIN_CHAT_ID!,
//             text,
//             reply_markup,
//         });

//         // ۴) ذخیره message_id و chat_id در رکورد
//         const messageId = baleRes.result?.message_id ?? baleRes.message_id;
//         const chatId = baleRes.result?.chat?.id ?? process.env.BALE_ADMIN_CHAT_ID!;

//         await query(`UPDATE reviews
//              SET admin_chat_id = ${String(chatId)},
//                  admin_message_id = ${String(messageId)}
//              WHERE id = ${reviewId}`);

//         return NextResponse.json({
//             success: true,
//             message: 'نظر با موفقیت ثبت شد و بعد از تأیید نمایش داده می‌شود',
//         });
//     } catch (error) {
//         console.error(error);

//         return NextResponse.json(
//             { error: 'خطا در ثبت نظر' },
//             { status: 500 }
//         );
//     }
// }
export {};
