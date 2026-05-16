import "server-only";
import type { PaymentAdapter, PaymentRequest, PaymentResult } from "../types";
import { maskPan } from "../bin-router";

// Mock adapter — geliştirme + 3DS simülasyonu için.
// Test kartı: 4242 4242 4242 4242 → başarılı
//             4111 1111 1111 1111 → başarısız
//             5555 5555 5555 4444 → 3DS yönlendirme
export const mockAdapter: PaymentAdapter = {
  key: "mock",
  displayName: "Mock (Geliştirme)",

  async init(req: PaymentRequest): Promise<PaymentResult> {
    const pan = req.card.number.replace(/\D/g, "");
    const txId = `MOCK-${Date.now().toString(36).toUpperCase()}`;

    if (pan === "4111111111111111") {
      return {
        ok: false,
        provider: "mock",
        errorCode: "INSUFFICIENT_FUNDS",
        errorMessage: "Yetersiz bakiye — test kartı.",
      };
    }

    if (pan === "5555555555554444") {
      return {
        ok: true,
        provider: "mock",
        transactionId: txId,
        requires3DS: true,
        redirectUrl: `${req.returnUrl}?status=ok&tx=${txId}&masked=${maskPan(
          req.card.number
        )}`,
      };
    }

    // Geçerli görünen tüm kartlar başarılı sayılır
    if (pan.length >= 13 && pan.length <= 19) {
      return {
        ok: true,
        provider: "mock",
        transactionId: txId,
        authCode: "AUTH123",
      };
    }

    return {
      ok: false,
      provider: "mock",
      errorCode: "INVALID_CARD",
      errorMessage: "Geçersiz kart numarası.",
    };
  },
};
