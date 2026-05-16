import "server-only";
import type {
  PaymentAdapter,
  PaymentRequest,
  PaymentResult,
  ProviderKey,
} from "../types";

// Tüm bankalar için ortak stub. Production'da her banka kendi sınıfını
// alır (Vakıfbank VPOS XML, Akbank NestPay, Garanti GVP, İş Bankası IPG vb.).
// Şu an üretim kimlik bilgileri olmadığı için hepsi mock davranışı sergiler
// ve admin panelinde "Test Modu" rozetiyle gösterilir.
export function makeBankStub(
  key: Exclude<ProviderKey, "mock">,
  displayName: string
): PaymentAdapter {
  return {
    key,
    displayName,
    async init(req: PaymentRequest): Promise<PaymentResult> {
      const pan = req.card.number.replace(/\D/g, "");
      if (pan.length < 13) {
        return {
          ok: false,
          provider: key,
          errorCode: "INVALID_CARD",
          errorMessage: "Geçersiz kart numarası.",
        };
      }
      // Gerçek POS entegrasyonu yokken her zaman 3DS simülasyonu döndür.
      const tx = `${key.toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
      return {
        ok: true,
        provider: key,
        transactionId: tx,
        requires3DS: true,
        redirectUrl: `${req.returnUrl}?status=ok&tx=${tx}&provider=${key}`,
      };
    },
  };
}
