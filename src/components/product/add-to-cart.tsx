"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart/store";

type Props = {
  productId: string;
  slug: string;
  title: string;
  imageUrl: string;
  unitPrice: number;
  compareAtPrice?: number;
  sizes?: string[];
};

export function AddToCart({
  productId,
  slug,
  title,
  imageUrl,
  unitPrice,
  compareAtPrice,
  sizes,
}: Props) {
  const addItem = useCart((s) => s.addItem);
  const [size, setSize] = useState<string | undefined>(undefined);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    if (sizes && sizes.length > 0 && !size) {
      // Sessiz uyarı yerine ilk ölçüyü varsayılan al
      const fallback = sizes[0];
      setSize(fallback);
      doAdd(fallback);
      return;
    }
    doAdd(size);
  }

  function doAdd(s?: string) {
    setAdding(true);
    addItem({
      productId,
      slug,
      title,
      imageUrl,
      unitPrice,
      compareAtPrice,
      size: s,
    });
    setTimeout(() => {
      setAdding(false);
      setAdded(true);
      setTimeout(() => setAdded(false), 1600);
    }, 280);
  }

  return (
    <div className="space-y-3">
      {sizes && sizes.length > 0 && (
        <div>
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[color:var(--color-ink)] uppercase">
            Ölçü
          </p>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`min-w-[3rem] cursor-pointer border px-4 py-2 text-sm transition-colors ${
                  size === s
                    ? "border-[color:var(--color-ink)] bg-[color:var(--color-ink)] text-white"
                    : "border-[color:var(--color-line)] text-[color:var(--color-ink)] hover:border-[color:var(--color-ink)]"
                }`}
                style={{ borderRadius: "var(--radius-xs)" }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={handleAdd}
        disabled={adding}
        className="flex w-full cursor-pointer items-center justify-center gap-2 bg-[color:var(--color-ink)] px-8 py-4 text-xs font-medium tracking-[0.25em] text-white uppercase transition-colors duration-200 hover:bg-[color:var(--color-accent-deep)] disabled:opacity-60"
        style={{ borderRadius: "var(--radius-xs)" }}
      >
        {added ? (
          <>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M2 7l3.5 3.5L12 4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Sepete Eklendi
          </>
        ) : adding ? (
          "Ekleniyor..."
        ) : (
          "Sepete Ekle"
        )}
      </button>

      <button
        type="button"
        className="flex w-full cursor-pointer items-center justify-center gap-2 border border-[color:var(--color-line)] px-8 py-3.5 text-xs font-medium tracking-[0.25em] uppercase transition-colors duration-200 hover:border-[color:var(--color-ink)]"
        style={{ borderRadius: "var(--radius-xs)" }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M7 12l-1-.9C2.4 7.7 0 5.6 0 3.5 0 1.8 1.3.5 3 .5c1 0 1.9.5 2.5 1.2.6-.7 1.5-1.2 2.5-1.2 1.7 0 3 1.3 3 3 0 2.1-2.4 4.2-6 7.6L7 12z"
            stroke="currentColor"
            strokeWidth="1.2"
            fill="none"
          />
        </svg>
        Favorilere Ekle
      </button>
    </div>
  );
}
