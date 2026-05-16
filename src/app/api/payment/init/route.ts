import { NextResponse } from "next/server";
import { resolveAdapter } from "@/lib/payments";
import type { PaymentRequest } from "@/lib/payments/types";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Geçersiz JSON" },
      { status: 400 }
    );
  }

  // Çok basit body doğrulama. Production'da zod kullanılır.
  const b = body as Partial<PaymentRequest> & { card?: Record<string, string> };
  if (
    !b.orderId ||
    !b.amount ||
    !b.card?.number ||
    !b.card?.holder ||
    !b.card?.expMonth ||
    !b.card?.expYear ||
    !b.card?.cvc ||
    !b.customer?.email
  ) {
    return NextResponse.json(
      { error: "Eksik alan" },
      { status: 400 }
    );
  }

  const adapter = await resolveAdapter(b.card.number);
  const result = await adapter.init(b as PaymentRequest);
  return NextResponse.json({ ...result, providerLabel: adapter.displayName });
}
