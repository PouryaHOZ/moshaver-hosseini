import { NextResponse } from "next/server";
import { mapPostgresRowsToObjects, query } from "@/app/lib/db";
import { Review } from "@/app/lib/placeholder";
import { baleSendMessage } from "@/app/lib/bale";

export async function GET(req: Request) {
  try {
    let rest = await query(`
      TRUNCATE TABLE reviews RESTART IDENTITY;
    `);
    return NextResponse.json({
      success: true,
      message: {rest},
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "خطا در ثبت نظر" },
      { status: 500 }
    );
  }
}
