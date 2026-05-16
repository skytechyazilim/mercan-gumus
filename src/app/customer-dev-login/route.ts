import { NextResponse } from "next/server";
import { setCustomerSession } from "@/lib/customer/auth";
import { findCustomerByEmail } from "@/lib/customer/store";

// Dev-only: tek tıkla seed customer'a giriş yap.
export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return new NextResponse("Not Found", { status: 404 });
  }
  const url = new URL(request.url);
  const email = url.searchParams.get("email") ?? "ayse.demir@example.com";
  const c = await findCustomerByEmail(email);
  if (!c) {
    return new NextResponse(
      `Customer ${email} not found. Run seed first.`,
      { status: 404 }
    );
  }
  await setCustomerSession(c.id);
  return NextResponse.redirect(new URL("/hesabim", request.url));
}
