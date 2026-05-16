import "server-only";
import { readJsonStore, writeJsonStore } from "../file-store";

export type AdminProduct = {
  id: string;
  slug: string;
  title: { tr: string; en: string };
  description?: { tr: string; en: string };
  category: string;
  basePrice: number;
  compareAtPrice?: number;
  imageUrl: string;
  karat?: string;
  stoneType?: string;
  stock: number;
  isActive: boolean;
  isFeatured?: boolean;
  isNew?: boolean;
  createdAt: string;
  updatedAt: string;
};

const FILENAME = "products.json";

async function readFile(): Promise<AdminProduct[]> {
  return readJsonStore<AdminProduct[]>(FILENAME, []);
}

async function writeFile(items: AdminProduct[]) {
  await writeJsonStore(FILENAME, items);
}

export async function listAdminProducts() {
  return readFile();
}

export async function getAdminProduct(id: string) {
  const all = await readFile();
  return all.find((p) => p.id === id);
}

export async function upsertAdminProduct(
  input: Omit<AdminProduct, "id" | "createdAt" | "updatedAt"> & { id?: string }
) {
  const all = await readFile();
  const now = new Date().toISOString();

  if (input.id) {
    const idx = all.findIndex((p) => p.id === input.id);
    if (idx >= 0) {
      const updated: AdminProduct = {
        ...all[idx],
        ...input,
        id: input.id,
        createdAt: all[idx].createdAt,
        updatedAt: now,
      };
      all[idx] = updated;
      await writeFile(all);
      return updated;
    }
  }

  const id = `adm-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;
  const created: AdminProduct = {
    ...input,
    id,
    createdAt: now,
    updatedAt: now,
  };
  all.push(created);
  await writeFile(all);
  return created;
}

export async function deleteAdminProduct(id: string) {
  const all = await readFile();
  const next = all.filter((p) => p.id !== id);
  await writeFile(next);
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
