// import { query } from '@/app/lib/db';

// export async function GET() {
//   const result = await query(`ALTER TABLE reviews
//   ADD COLUMN status TEXT NOT NULL DEFAULT 'pending',      -- 'pending' | 'approved' | 'rejected'
//   ADD COLUMN admin_chat_id TEXT,                          -- شناسه چت ادمین در بله
//   ADD COLUMN admin_message_id TEXT,                       -- آیدی پیامی که به ادمین ارسال شده
//   ADD COLUMN admin_decision_at TIMESTAMPTZ,               -- زمان تصمیم
//   ADD COLUMN admin_decision_note TEXT;                    -- توضیح/یادداشت ادمین (اختیاری)
// `);

//   return Response.json({
//     success: true,
//     time: result,
//   });
// }
export {};
