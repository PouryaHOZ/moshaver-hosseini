// // app/api/bale-webhook/route.ts

// import { answerCallbackQuery, editMessageText } from '@/app/lib/bale';
// import { query } from '@/app/lib/db';

// export async function POST(req: Request) {
//   const update = await req.json();
//    console.log('Bale update:', JSON.stringify(update, null, 2));

//   // اگر callbackQuery باشد:
//   if (update.callback_query) {
//     const cq = update.callback_query;
//     const data: string = cq.data;           // مثلاً 'approve:123'
//     // const from = cq.from;                   // اطلاعات یوزر
//     const chatId = cq.message?.chat?.id;
//     const messageId = cq.message?.message_id;
//     const callbackQueryId = cq.id;

//     const [action, idStr] = data.split(':');
//     const reviewId = Number(idStr);

//     if (!reviewId || !['approve', 'reject'].includes(action)) {
//       // جواب برای callback تا دکمه لودینگ گیر نکند
//       await answerCallbackQuery(callbackQueryId, 'داده نامعتبر است.');
//       return new Response('ok');
//     }

//     const status = action === 'approve' ? 'approved' : 'rejected';

//     // آپدیت دیتابیس
//     await query(`UPDATE reviews
//              SET status = '${status}',
//                  admin_decision_at = NOW(),
//                  admin_decision_note = '${status === 'approved' ? 'تایید توسط ادمین در بله' : 'رد توسط ادمین در بله'}'
//              WHERE id = '${reviewId}'`);

//     // پیام کوتاه به ادمین (answerCallbackQuery)
//     await answerCallbackQuery(
//       callbackQueryId,
//       status === 'approved' ? '✅ این نظر تایید شد.' : '❌ این نظر رد شد.'
//     );

//     // در صورت تمایل، متن پیام را ویرایش کنید (مثلاً اضافه کردن «[تایید شد]» در انتها)
//     await editMessageText({
//       chat_id: chatId,
//       message_id: messageId,
//       text:
//         (cq.message?.text ?? '') +
//         `\n\nوضعیت نهایی: ${status === 'approved' ? '✅ تایید شد' : '❌ رد شد'}`,
//     });

//     return new Response('ok');
//   }

//   // سایر نوع آپدیت‌ها فعلاً نادیده گرفته شود
//   return new Response('ignored');
// }
export {};
