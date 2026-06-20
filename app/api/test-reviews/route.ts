// import { NextResponse } from 'next/server';
// import { query } from '@/app/lib/db';
// // import { Review } from '@/app/lib/placeholder';
// // import { baleSendMessage } from '@/app/lib/bale';

// export async function GET() {
//   try {
//     const rest = await query(`
//       Delete from reviews where id=23;
//     `);
//     return NextResponse.json({
//       success: true,
//       message: { rest },
//     });
//   } catch (error) {
//     console.error(error);
//     return NextResponse.json(
//       { error: 'خطا در ثبت نظر' },
//       { status: 500 }
//     );
//   }
// }
export {};
