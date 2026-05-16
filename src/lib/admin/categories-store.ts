import "server-only";
import { readJsonStore, writeJsonStore } from "../file-store";

export type AdminCategory = {
  id: string;
  parent: string; // ROOT_CATEGORIES slug
  slug: string;
  name: { tr: string; en: string };
  createdAt: string;
};

const FILENAME = "categories.json";

async function read(): Promise<AdminCategory[]> {
  return readJsonStore<AdminCategory[]>(FILENAME, []);
}

async function write(items: AdminCategory[]) {
  await writeJsonStore(FILENAME, items);
}

export async function listAdminCategories() {
  return read();
}

export async function upsertAdminCategory(
  input: Omit<AdminCategory, "id" | "createdAt"> & { id?: string }
) {
  const all = await read();
  if (input.id) {
    const idx = all.findIndex((c) => c.id === input.id);
    if (idx >= 0) {
      all[idx] = { ...all[idx], ...input, id: input.id };
      await write(all);
      return all[idx];
    }
  }
  const id = `cat-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;
  const created: AdminCategory = {
    ...input,
    id,
    createdAt: new Date().toISOString(),
  };
  all.push(created);
  await write(all);
  return created;
}

export async function deleteAdminCategory(id: string) {
  const all = await read();
  await write(all.filter((c) => c.id !== id));
}
