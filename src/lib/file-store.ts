import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";

const IS_VERCEL = !!process.env.VERCEL;
const WRITE_DIR = IS_VERCEL ? "/tmp/.data" : path.join(process.cwd(), ".data");
const SEED_DIR = path.join(process.cwd(), ".data");

async function readJsonFromPath<T>(filePath: string): Promise<T | null> {
  try {
    const buf = await fs.readFile(filePath, "utf-8");
    return JSON.parse(buf) as T;
  } catch {
    return null;
  }
}

export async function readJsonStore<T>(filename: string, fallback: T): Promise<T> {
  if (IS_VERCEL) {
    const fromTmp = await readJsonFromPath<T>(path.join(WRITE_DIR, filename));
    if (fromTmp !== null) return fromTmp;
  }
  const fromSeed = await readJsonFromPath<T>(path.join(SEED_DIR, filename));
  if (fromSeed !== null) return fromSeed;
  return fallback;
}

export async function writeJsonStore<T>(filename: string, data: T): Promise<void> {
  await fs.mkdir(WRITE_DIR, { recursive: true });
  await fs.writeFile(path.join(WRITE_DIR, filename), JSON.stringify(data, null, 2), "utf-8");
}
