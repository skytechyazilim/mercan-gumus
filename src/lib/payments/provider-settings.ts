import "server-only";
import type { ProviderKey } from "./types";
import { PROVIDER_LABELS, BANK_BIN_PREFIXES } from "./bin-router";
import { readJsonStore, writeJsonStore } from "../file-store";

export type ProviderSetting = {
  key: ProviderKey;
  displayName: string;
  enabled: boolean;
  testMode: boolean;
  binPrefixes: string[];
  commissionPct?: number;
};

const FILENAME = "payment-providers.json";

function defaultSettings(): ProviderSetting[] {
  const keys: ProviderKey[] = [
    "vakifbank",
    "teb",
    "finansbank",
    "akbank",
    "garanti",
    "isbankasi",
    "mock",
  ];
  return keys.map((k) => ({
    key: k,
    displayName: PROVIDER_LABELS[k],
    enabled: k !== "mock", // Mock varsayılan kapalı; bankalar açık (test modunda)
    testMode: true,
    binPrefixes: k === "mock" ? [] : BANK_BIN_PREFIXES[k] ?? [],
    commissionPct: k === "isbankasi" ? 1.6 : k === "garanti" ? 1.65 : 1.75,
  }));
}

async function read(): Promise<ProviderSetting[]> {
  return readJsonStore<ProviderSetting[]>(FILENAME, []);
}

async function write(items: ProviderSetting[]) {
  await writeJsonStore(FILENAME, items);
}

export async function listProviderSettings() {
  const existing = await read();
  if (existing.length > 0) return existing;
  const seed = defaultSettings();
  await write(seed);
  return seed;
}

export async function updateProviderSetting(
  key: ProviderKey,
  patch: Partial<Pick<ProviderSetting, "enabled" | "testMode" | "commissionPct">>
) {
  const all = await listProviderSettings();
  const idx = all.findIndex((s) => s.key === key);
  if (idx < 0) throw new Error("Provider not found");
  all[idx] = { ...all[idx], ...patch };
  await write(all);
  return all[idx];
}
