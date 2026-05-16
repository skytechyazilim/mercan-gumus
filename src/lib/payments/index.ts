import "server-only";
import { mockAdapter } from "./adapters/mock";
import { makeBankStub } from "./adapters/bank-stub";
import type { PaymentAdapter, ProviderKey } from "./types";
import { routeByBin, PROVIDER_LABELS } from "./bin-router";
import { listProviderSettings } from "./provider-settings";

const ADAPTERS: Record<ProviderKey, PaymentAdapter> = {
  mock: mockAdapter,
  vakifbank: makeBankStub("vakifbank", PROVIDER_LABELS.vakifbank),
  teb: makeBankStub("teb", PROVIDER_LABELS.teb),
  finansbank: makeBankStub("finansbank", PROVIDER_LABELS.finansbank),
  akbank: makeBankStub("akbank", PROVIDER_LABELS.akbank),
  garanti: makeBankStub("garanti", PROVIDER_LABELS.garanti),
  isbankasi: makeBankStub("isbankasi", PROVIDER_LABELS.isbankasi),
};

export async function resolveAdapter(cardNumber: string): Promise<PaymentAdapter> {
  const routed = routeByBin(cardNumber);
  const settings = await listProviderSettings();
  const setting = settings.find((s) => s.key === routed);

  // Yönlendirilen banka aktif değilse mock'a düş
  if (setting && !setting.enabled) {
    return ADAPTERS.mock;
  }
  return ADAPTERS[routed];
}

export { ADAPTERS, PROVIDER_LABELS };
