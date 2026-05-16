import { NextResponse } from "next/server";
import { clearSession } from "@/lib/admin/auth";

export async function POST(request: Request) {
  await clearSession();
  const url = new URL("/admin/giris", request.url);
  return NextResponse.redirect(url, { status: 303 });
}
