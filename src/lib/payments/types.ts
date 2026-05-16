// Banka POS sağlayıcıları için adapter arayüzü.
// Her banka ayrı bir Adapter implementer'ı yazar; orchestrator BIN'e göre yönlendirir.

export type ProviderKey =
  | "vakifbank"
  | "teb"
  | "finansbank"
  | "akbank"
  | "garanti"
  | "isbankasi"
  | "mock";

export type PaymentRequest = {
  orderId: string;
  amount: number; // TL, kuruş değil
  currency: "TRY";
  card: {
    number: string;
    holder: string;
    expMonth: string;
    expYear: string;
    cvc: string;
  };
  installments?: number;
  customer: {
    name: string;
    email: string;
    phone: string;
    ip?: string;
  };
  returnUrl: string;
  billingAddress?: string;
};

export type PaymentResult =
  | {
      ok: true;
      transactionId: string;
      provider: ProviderKey;
      authCode?: string;
      requires3DS?: boolean;
      redirectUrl?: string;
    }
  | {
      ok: false;
      provider: ProviderKey;
      errorCode: string;
      errorMessage: string;
    };

export interface PaymentAdapter {
  readonly key: ProviderKey;
  readonly displayName: string;
  init(req: PaymentRequest): Promise<PaymentResult>;
  /** İade / iptal */
  refund?(transactionId: string, amount?: number): Promise<PaymentResult>;
}
