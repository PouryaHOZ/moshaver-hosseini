// import { query } from '@/app/lib/db';
// import { NextResponse } from 'next/server';

// export async function POST(req: Request) {
//     try {
//         const { column } = await req.json();
//         const res = await query(`
//             UPDATE userActions SET '${column}' = '${column}' + 1;
//             `);

//         NextResponse.json({ res }, { status: 200 });
//     } catch (error) {
//         NextResponse.json({ error: `Couldn't update userActions ${error}` });
//     }
// }
export {};