import { NextResponse } from "next/server";
import { setSession } from "@/lib/admin/auth";

// Dev-only: tarayıcıdan tek tıkla session başlatmak için. Production'da 404 döner.
export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return new NextResponse("Not Found", { status: 404 });
  }
  await setSession();
  return NextResponse.redirect(new URL("/admin", request.url));
}
