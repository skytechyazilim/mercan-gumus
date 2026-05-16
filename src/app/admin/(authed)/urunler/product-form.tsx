"use client";

import { useState } from "react";
import { SUB_CATEGORIES } from "@/lib/categories";
import { saveProduct } from "@/lib/admin/actions";
import { ImageUpload } from "@/components/admin/image-upload";

export type ProductFormInitial = {
  id?: string;
  slug?: string;
  titleTr?: string;
  titleEn?: string;
  descTr?: string;
  descEn?: string;
  category?: string;
  basePrice?: number;
  compareAtPrice?: number;
  imageUrl?: string;
  karat?: string;
  stoneType?: string;
  stock?: number;
  isActive?: boolean;
  isFeatured?: boolean;
  isNew?: boolean;
};

export function ProductForm({
  initial,
  error,
}: {
  initial?: ProductFormInitial;
  error?: string;
}) {
  const [title, setTitle] = useState(initial?.titleTr ?? "");
  const [image, setImage] = useState(initial?.imageUrl ?? "");
  const [price, setPrice] = useState(initial?.basePrice ?? 0);
  const [compareAt, setCompareAt] = useState(initial?.compareAtPrice ?? 0);

  return (
    <form action={saveProduct} className="grid gap-6 lg:grid-cols-[1fr_320px]">
      {initial?.id && <input type="hidden" name="id" value={initial.id} />}

      {/* Sol — form alanları */}
      <div className="space-y-6">
        {error && (
          <div
            className="border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-700"
            style={{ borderRadius: "var(--radius-xs)" }}
          >
            {error}
          </div>
        )}

        <Card title="Temel Bilgiler">
          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Başlık (Türkçe)"
              name="titleTr"
              required
              defaultValue={initial?.titleTr}
              onChange={(v) => setTitle(v)}
            />
            <Field
              label="Başlık (English)"
              name="titleEn"
              defaultValue={initial?.titleEn}
            />
          </div>
          <Field
            label="Slug (otomatik üretilir, isterseniz değiştirin)"
            name="slug"
            defaultValue={initial?.slug}
            placeholder={
              title
                ? title
                    .toLowerCase()
                    .replace(/ş/g, "s")
                    .replace(/ı/g, "i")
                    .replace(/ğ/g, "g")
                    .replace(/ü/g, "u")
                    .replace(/ö/g, "o")
                    .replace(/ç/g, "c")
                    .replace(/[^a-z0-9]+/g, "-")
                : "ornek-urun-slug"
            }
          />
          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Açıklama (Türkçe)"
              name="descTr"
              defaultValue={initial?.descTr}
              textarea
            />
            <Field
              label="Açıklama (English)"
              name="descEn"
              defaultValue={initial?.descEn}
              textarea
            />
          </div>
        </Card>

        <Card title="Kategori & Özellikler">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
                Kategori <span className="text-[color:var(--color-ink)]">*</span>
              </span>
              <select
                name="category"
                defaultValue={initial?.category ?? ""}
                required
                className="w-full border border-[color:var(--color-line)] bg-white px-3 py-2.5 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
                style={{ borderRadius: "var(--radius-xs)" }}
              >
                <option value="" disabled>
                  Seçiniz
                </option>
                {SUB_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name.tr} ({c.parent})
                  </option>
                ))}
              </select>
            </label>
            <Field
              label="Ayar"
              name="karat"
              defaultValue={initial?.karat ?? "925"}
              placeholder="925"
            />
            <Field
              label="Taş Tipi (opsiyonel)"
              name="stoneType"
              defaultValue={initial?.stoneType}
              placeholder="Zirkon, İnci..."
            />
            <Field
              label="Stok"
              name="stock"
              type="number"
              defaultValue={String(initial?.stock ?? 10)}
            />
          </div>
        </Card>

        <Card title="Fiyat">
          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Fiyat (₺)"
              name="basePrice"
              type="number"
              step="0.01"
              required
              defaultValue={String(initial?.basePrice ?? "")}
              onChange={(v) => setPrice(Number(v) || 0)}
            />
            <Field
              label="Karşılaştırma Fiyatı (indirim için)"
              name="compareAtPrice"
              type="number"
              step="0.01"
              defaultValue={String(initial?.compareAtPrice ?? "")}
              onChange={(v) => setCompareAt(Number(v) || 0)}
            />
          </div>
        </Card>

        <Card title="Görsel">
          <ImageUpload
            name="imageUrl"
            required
            defaultValue={initial?.imageUrl}
            onChange={(v) => setImage(v)}
          />
          <p className="mt-2 text-[10px] text-[color:var(--color-ink-muted)]">
            Yerel ortamda <code>public/uploads/</code> dizinine yazılır.
            Production'da <code>BLOB_READ_WRITE_TOKEN</code> tanımlıysa Vercel
            Blob'a yüklenir.
          </p>
        </Card>

        <Card title="Görünürlük">
          <div className="grid gap-3">
            <Toggle
              name="isActive"
              label="Aktif"
              hint="Mağaza vitrininde görünür"
              defaultChecked={initial?.isActive ?? true}
            />
            <Toggle
              name="isFeatured"
              label="Öne Çıkar"
              hint="Anasayfa öne çıkanlar listesinde göster"
              defaultChecked={initial?.isFeatured ?? false}
            />
            <Toggle
              name="isNew"
              label="Yeni Etiketi"
              hint='"Yeni" rozetiyle göster'
              defaultChecked={initial?.isNew ?? true}
            />
          </div>
        </Card>

        <div className="flex gap-3">
          <button
            type="submit"
            className="cursor-pointer bg-[color:var(--color-ink)] px-8 py-3 text-xs font-medium tracking-[0.25em] text-white uppercase transition-colors hover:bg-[color:var(--color-accent-deep)]"
            style={{ borderRadius: "var(--radius-xs)" }}
          >
            {initial?.id ? "Güncelle" : "Ürünü Kaydet"}
          </button>
          <a
            href="/admin/urunler"
            className="cursor-pointer border border-[color:var(--color-line)] bg-white px-8 py-3 text-xs tracking-[0.25em] uppercase transition-colors hover:border-[color:var(--color-ink)]"
            style={{ borderRadius: "var(--radius-xs)" }}
          >
            İptal
          </a>
        </div>
      </div>

      {/* Sağ — canlı önizleme */}
      <aside className="h-fit lg:sticky lg:top-6">
        <div
          className="bg-white p-5"
          style={{ borderRadius: "var(--radius-md)" }}
        >
          <p className="mb-4 text-[10px] tracking-[0.25em] text-[color:var(--color-ink-muted)] uppercase">
            Canlı Önizleme
          </p>
          <div
            className="aspect-[4/5] w-full overflow-hidden bg-[color:var(--color-paper-warm)]"
            style={{ borderRadius: "var(--radius-sm)" }}
          >
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image}
                alt={title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-[color:var(--color-ink-muted)]">
                Görsel URL girin
              </div>
            )}
          </div>
          <p className="font-[family-name:var(--font-bodoni)] mt-3 text-lg text-[color:var(--color-ink)]">
            {title || "Ürün başlığı"}
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="tabular font-medium">
              ₺{price.toLocaleString("tr-TR")}
            </span>
            {compareAt > price && (
              <span className="tabular text-xs text-[color:var(--color-ink-muted)] line-through">
                ₺{compareAt.toLocaleString("tr-TR")}
              </span>
            )}
          </div>
        </div>
      </aside>
    </form>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className="bg-white p-6"
      style={{ borderRadius: "var(--radius-md)" }}
    >
      <h2 className="font-[family-name:var(--font-bodoni)] mb-4 text-lg text-[color:var(--color-ink)]">
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  step,
  required,
  defaultValue,
  placeholder,
  textarea,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  step?: string;
  required?: boolean;
  defaultValue?: string | number;
  placeholder?: string;
  textarea?: boolean;
  onChange?: (v: string) => void;
}) {
  const cls =
    "w-full border border-[color:var(--color-line)] bg-white px-3 py-2.5 text-sm focus:border-[color:var(--color-ink)] focus:outline-none placeholder:text-[color:var(--color-ink-muted)]/50";
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
        {label}
        {required && <span className="ml-1 text-[color:var(--color-ink)]">*</span>}
      </span>
      {textarea ? (
        <textarea
          name={name}
          required={required}
          defaultValue={defaultValue as string | undefined}
          placeholder={placeholder}
          rows={3}
          onChange={(e) => onChange?.(e.currentTarget.value)}
          className={cls}
          style={{ borderRadius: "var(--radius-xs)" }}
        />
      ) : (
        <input
          name={name}
          type={type}
          step={step}
          required={required}
          defaultValue={defaultValue}
          placeholder={placeholder}
          onChange={(e) => onChange?.(e.currentTarget.value)}
          className={cls}
          style={{ borderRadius: "var(--radius-xs)" }}
        />
      )}
    </label>
  );
}

function Toggle({
  name,
  label,
  hint,
  defaultChecked,
}: {
  name: string;
  label: string;
  hint?: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="mt-1 h-4 w-4 cursor-pointer accent-[color:var(--color-ink)]"
      />
      <span>
        <span className="text-sm font-medium text-[color:var(--color-ink)]">
          {label}
        </span>
        {hint && (
          <span className="block text-[10px] text-[color:var(--color-ink-muted)]">
            {hint}
          </span>
        )}
      </span>
    </label>
  );
}
