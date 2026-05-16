"use client";

import { useRef, useState } from "react";

type Props = {
  name: string;
  defaultValue?: string;
  required?: boolean;
  onChange?: (url: string) => void;
};

export function ImageUpload({ name, defaultValue, required, onChange }: Props) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setError(null);
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Yükleme başarısız");
      setUrl(data.url);
      onChange?.(data.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Yükleme hatası");
    } finally {
      setUploading(false);
    }
  }

  function handlePaste(value: string) {
    setUrl(value);
    onChange?.(value);
  }

  return (
    <div className="space-y-3">
      <input type="hidden" name={name} value={url} required={required} />

      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="cursor-pointer border border-[color:var(--color-line)] bg-white px-4 py-2 text-xs tracking-[0.2em] uppercase transition-colors hover:border-[color:var(--color-ink)] disabled:opacity-50"
          style={{ borderRadius: "var(--radius-xs)" }}
        >
          {uploading ? "Yükleniyor..." : "Dosya Seç"}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          onChange={(e) => {
            const f = e.currentTarget.files?.[0];
            if (f) handleFile(f);
          }}
          className="hidden"
        />
        <input
          type="text"
          value={url}
          onChange={(e) => handlePaste(e.currentTarget.value)}
          placeholder="ya da URL yapıştırın..."
          className="flex-1 border border-[color:var(--color-line)] bg-white px-3 py-2 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
          style={{ borderRadius: "var(--radius-xs)" }}
        />
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}

      {url && (
        <div
          className="relative aspect-[4/5] w-32 overflow-hidden bg-[color:var(--color-paper-warm)]"
          style={{ borderRadius: "var(--radius-sm)" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={url}
            alt="Önizleme"
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={() => handlePaste("")}
            aria-label="Görseli kaldır"
            className="absolute top-1 right-1 flex h-6 w-6 cursor-pointer items-center justify-center bg-black/70 text-white"
            style={{ borderRadius: "9999px" }}
          >
            ×
          </button>
        </div>
      )}

      <p className="text-[10px] tracking-[0.15em] text-[color:var(--color-ink-muted)] uppercase">
        Max 5 MB · JPG / PNG / WebP / AVIF
      </p>
    </div>
  );
}
