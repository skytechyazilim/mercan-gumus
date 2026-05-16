import type { ProviderKey } from "./types";

// Türkiye banka BIN aralıkları — gerçekçi ama tam değil, üretimden önce
// MasterPass / BKM Express servisleriyle doğrulanmalı.
export const BANK_BIN_PREFIXES: Record<Exclude<ProviderKey, "mock">, string[]> = {
  vakifbank: ["402275", "402276", "454360", "418342", "488533"],
  teb: ["454359", "486064", "486065", "552096"],
  finansbank: ["454671", "458790", "464221", "464222", "527571"],
  akbank: ["435508", "404308", "557959", "557960", "419053"],
  garanti: ["428170", "428171", "454360", "405055", "535118"],
  isbankasi: ["454379", "454671", "455116", "406281", "528208"],
};

export const PROVIDER_LABELS: Record<ProviderKey, string> = {
  vakifbank: "Vakıfbank",
  teb: "TEB",
  finansbank: "QNB Finansbank",
  akbank: "Akbank",
  garanti: "Garanti BBVA",
  isbankasi: "İş Bankası",
  mock: "Mock (Geliştirme)",
};

export function routeByBin(cardNumber: string): ProviderKey {
  const digits = cardNumber.replace(/\D/g, "").slice(0, 6);
  if (digits.length < 6) return "mock";

  for (const [provider, prefixes] of Object.entries(BANK_BIN_PREFIXES)) {
    if (prefixes.some((p) => digits.startsWith(p))) {
      return provider as ProviderKey;
    }
  }

  // Eşleşme yoksa varsayılan banka (admin tarafından seçilebilir)
  return "mock";
}

export function maskPan(cardNumber: string): string {
  const clean = cardNumber.replace(/\D/g, "");
  if (clean.length < 8) return clean;
  return `${clean.slice(0, 6)}******${clean.slice(-4)}`;
}
