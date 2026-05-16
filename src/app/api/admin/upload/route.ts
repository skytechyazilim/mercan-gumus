import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import { getSession } from "@/lib/admin/auth";

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/avif"];

export async function POST(request: Request) {
  const { authenticated } = await getSession();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Dosya yok" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "Dosya 5 MB'tan büyük olamaz" },
      { status: 413 }
    );
  }
  if (!ALLOWED.includes(file.type)) {
    return NextResponse.json(
      { error: "Desteklenmeyen format. JPG/PNG/WebP/AVIF yükleyin." },
      { status: 415 }
    );
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const ext = (file.name.split(".").pop() ?? "jpg").toLowerCase().slice(0, 5);
  const safeName = `${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 8)}.${ext}`;

  // Vercel Blob varsa onu kullan, yoksa local
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      // Dynamic import — paket production'da yüklü olacak
      const { put } = await import("@vercel/blob");
      const blob = await put(`products/${safeName}`, bytes, {
        access: "public",
        contentType: file.type,
      });
      return NextResponse.json({ url: blob.url, kind: "blob" });
    } catch (e) {
      console.error("[upload] Blob failed, falling back to local", e);
    }
  }

  const dir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, safeName), bytes);

  return NextResponse.json({
    url: `/uploads/${safeName}`,
    kind: "local",
  });
}
