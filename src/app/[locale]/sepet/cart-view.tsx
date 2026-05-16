"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useCart, selectSubtotal } from "@/lib/cart/store";
import { Link } from "@/i18n/navigation";
import { formatPrice } from "@/lib/utils";
import { DEMO_PRODUCTS } from "@/lib/demo-products";

export function CartView({ locale }: { locale: string }) {
  const hydrated = useCart((s) => s.hydrated);
  const items = useCart((s) => s.items);
  const subtotal = useCart(selectSubtotal);
  const updateQty = useCart((s) => s.updateQty);
  const removeItem = useCart((s) => s.removeItem);
  const addItem = useCart((s) => s.addItem);

  // Dev/preview-only seed: ?seed=1 → demo ürünler ile sepeti doldur
  useEffect(() => {
    if (!hydrated) return;
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("seed") !== "1") return;
    if (items.length > 0) return;
    const seeds = [DEMO_PRODUCTS[0], DEMO_PRODUCTS[2], DEMO_PRODUCTS[5]];
    seeds.forEach((p, i) => {
      addItem({
        productId: p.id,
        slug: p.slug,
        title: p.title.tr,
        imageUrl: p.imageUrl,
        unitPrice: p.basePrice,
        compareAtPrice: p.compareAtPrice,
        size: p.category === "yuzuk" ? "7" : undefined,
        qty: i === 1 ? 2 : 1,
      });
    });
    useCart.setState({ isOpen: false });
    window.history.replaceState(null, "", window.location.pathname);
  }, [hydrated, items.length, addItem]);

  // Hydration uyumsuzluğu engelle — server'da items boş gibi davran
  const list = hydrated ? items : [];

  const shippingThreshold = 1500;
  const remaining = Math.max(0, shippingThreshold - subtotal);
  const shippingCost = subtotal >= shippingThreshold || subtotal === 0 ? 0 : 49.9;
  const total = subtotal + shippingCost;

  if (hydrated && list.length === 0) {
    return (
      <section className="px-6 py-24">
        <div className="mx-auto max-w-xl text-center">
          <div
            className="bg-pearl mx-auto h-28 w-28 rounded-full opacity-70"
            aria-hidden
          />
          <h2 className="font-[family-name:var(--font-italic)] mt-8 text-3xl text-[color:var(--color-ink)] italic">
            Sepetiniz şu an boş.
          </h2>
          <p className="mt-3 text-[color:var(--color-ink-muted)]">
            Yeni koleksiyondan zarafetiniz için bir parça seçin.
          </p>
          <Link
            href="/kategori/kadin"
            className="mt-10 inline-block cursor-pointer bg-[color:var(--color-ink)] px-10 py-4 text-xs tracking-[0.25em] text-white uppercase transition-colors hover:bg-[color:var(--color-accent-deep)]"
            style={{ borderRadius: "var(--radius-xs)" }}
          >
            Koleksiyonu Keşfet
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="px-6 py-12">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_400px] lg:gap-14">
        {/* Sol — ürün listesi */}
        <div>
          <div className="flex items-baseline justify-between border-b border-[color:var(--color-line)] pb-4">
            <h2 className="text-xs tracking-[0.25em] text-[color:var(--color-ink-muted)] uppercase">
              Ürünler ({list.length})
            </h2>
            {list.length > 0 && (
              <button
                type="button"
                onClick={() => useCart.getState().clear()}
                className="cursor-pointer text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase transition-colors hover:text-[color:var(--color-ink)]"
              >
                Sepeti Temizle
              </button>
            )}
          </div>

          {!hydrated ? (
            <SkeletonRows />
          ) : (
            <ul className="divide-y divide-[color:var(--color-line)]">
              {list.map((line) => (
                <li
                  key={`${line.productId}-${line.size ?? ""}`}
                  className="grid grid-cols-[120px_1fr] gap-6 py-6 md:grid-cols-[140px_1fr_auto]"
                >
                  <Link
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    href={`/urun/${line.slug}` as any}
                    className="relative aspect-square overflow-hidden bg-[color:var(--color-paper-warm)]"
                    style={{ borderRadius: "var(--radius-sm)" }}
                  >
                    <Image
                      src={line.imageUrl}
                      alt={line.title}
                      fill
                      sizes="140px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex flex-col justify-between">
                    <div>
                      <Link
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        href={`/urun/${line.slug}` as any}
                        className="font-[family-name:var(--font-bodoni)] text-lg text-[color:var(--color-ink)] hover:text-[color:var(--color-accent-deep)] md:text-xl"
                      >
                        {line.title}
                      </Link>
                      <p className="mt-1 text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
                        925 Ayar{line.size ? ` · Ölçü ${line.size}` : ""}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-4">
                      <QtyStepper
                        qty={line.qty}
                        onDec={() =>
                          updateQty(line.productId, line.qty - 1, line.size)
                        }
                        onInc={() =>
                          updateQty(line.productId, line.qty + 1, line.size)
                        }
                      />
                      <button
                        type="button"
                        onClick={() => removeItem(line.productId, line.size)}
                        className="cursor-pointer text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase transition-colors hover:text-[color:var(--color-ink)]"
                      >
                        Kaldır
                      </button>
                    </div>
                  </div>

                  <div className="col-span-2 mt-2 text-right md:col-span-1 md:mt-0">
                    <p className="tabular font-[family-name:var(--font-bodoni)] text-xl text-[color:var(--color-ink)]">
                      {formatPrice(line.unitPrice * line.qty, locale, "TRY")}
                    </p>
                    {line.compareAtPrice && (
                      <p className="tabular text-xs text-[color:var(--color-ink-muted)] line-through">
                        {formatPrice(
                          line.compareAtPrice * line.qty,
                          locale,
                          "TRY"
                        )}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Sağ — özet */}
        <aside className="h-fit lg:sticky lg:top-32">
          <div
            className="bg-[color:var(--color-paper-warm)] p-7"
            style={{ borderRadius: "var(--radius-md)" }}
          >
            <h2 className="font-[family-name:var(--font-bodoni)] text-2xl text-[color:var(--color-ink)]">
              Sipariş Özeti
            </h2>

            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-[color:var(--color-ink-muted)]">
                  Ara toplam
                </dt>
                <dd className="tabular text-[color:var(--color-ink)]">
                  {formatPrice(subtotal, locale, "TRY")}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[color:var(--color-ink-muted)]">Kargo</dt>
                <dd className="tabular text-[color:var(--color-ink)]">
                  {shippingCost === 0 ? (
                    <span className="font-[family-name:var(--font-italic)] text-[color:var(--color-accent-deep)] italic">
                      Ücretsiz
                    </span>
                  ) : (
                    formatPrice(shippingCost, locale, "TRY")
                  )}
                </dd>
              </div>
              {remaining > 0 && (
                <p className="text-[11px] text-[color:var(--color-ink-muted)]">
                  {formatPrice(remaining, locale, "TRY")} daha — ücretsiz kargo
                </p>
              )}
            </dl>

            <div className="my-5 h-px bg-[color:var(--color-line)]" />

            <div className="flex items-baseline justify-between">
              <span className="text-xs tracking-[0.25em] text-[color:var(--color-ink-muted)] uppercase">
                Toplam
              </span>
              <span className="tabular font-[family-name:var(--font-bodoni)] text-2xl text-[color:var(--color-ink)]">
                {formatPrice(total, locale, "TRY")}
              </span>
            </div>
            <p className="mt-1 text-[10px] text-[color:var(--color-ink-muted)]">
              KDV dahil
            </p>

            {/* Kupon placeholder */}
            <details className="mt-5 border-t border-[color:var(--color-line)] pt-4">
              <summary className="cursor-pointer text-xs tracking-[0.2em] text-[color:var(--color-ink)] uppercase">
                İndirim Kuponu
              </summary>
              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  placeholder="Kupon kodu"
                  className="flex-1 border border-[color:var(--color-line)] bg-white px-3 py-2 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
                  style={{ borderRadius: "var(--radius-xs)" }}
                />
                <button
                  type="button"
                  className="cursor-pointer border border-[color:var(--color-ink)] bg-[color:var(--color-ink)] px-4 text-xs tracking-[0.2em] text-white uppercase transition-colors hover:bg-[color:var(--color-accent-deep)]"
                  style={{ borderRadius: "var(--radius-xs)" }}
                >
                  Uygula
                </button>
              </div>
            </details>

            <Link
              href="/odeme"
              className="mt-7 flex w-full cursor-pointer items-center justify-center gap-2 bg-[color:var(--color-ink)] px-6 py-4 text-xs font-medium tracking-[0.25em] text-white uppercase transition-colors duration-200 hover:bg-[color:var(--color-accent-deep)]"
              style={{ borderRadius: "var(--radius-xs)" }}
            >
              Ödemeye Geç
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M2 6h8M7 3l3 3-3 3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <div className="mt-5 flex items-center justify-center gap-3 text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
              <Badge>SSL</Badge>
              <Badge>14 Gün İade</Badge>
              <Badge>KVKK</Badge>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function QtyStepper({
  qty,
  onDec,
  onInc,
}: {
  qty: number;
  onDec: () => void;
  onInc: () => void;
}) {
  return (
    <div
      className="flex items-center border border-[color:var(--color-line)]"
      style={{ borderRadius: "var(--radius-xs)" }}
    >
      <button
        type="button"
        onClick={onDec}
        aria-label="Adet azalt"
        className="flex h-9 w-9 cursor-pointer items-center justify-center text-[color:var(--color-ink)] transition-colors hover:bg-[color:var(--color-paper-warm)]"
      >
        −
      </button>
      <span className="tabular w-8 text-center text-sm font-medium">{qty}</span>
      <button
        type="button"
        onClick={onInc}
        aria-label="Adet artır"
        className="flex h-9 w-9 cursor-pointer items-center justify-center text-[color:var(--color-ink)] transition-colors hover:bg-[color:var(--color-paper-warm)]"
      >
        +
      </button>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-1 border border-[color:var(--color-line)] bg-white px-2 py-1"
      style={{ borderRadius: "var(--radius-xs)" }}
    >
      {children}
    </span>
  );
}

function SkeletonRows() {
  return (
    <ul className="divide-y divide-[color:var(--color-line)]">
      {[0, 1].map((i) => (
        <li
          key={i}
          className="grid grid-cols-[120px_1fr] gap-6 py-6 md:grid-cols-[140px_1fr_auto]"
        >
          <div
            className="aspect-square animate-pulse bg-[color:var(--color-paper-warm)]"
            style={{ borderRadius: "var(--radius-sm)" }}
          />
          <div className="space-y-3">
            <div className="h-5 w-2/3 animate-pulse bg-[color:var(--color-paper-warm)]" />
            <div className="h-3 w-1/3 animate-pulse bg-[color:var(--color-paper-warm)]" />
          </div>
        </li>
      ))}
    </ul>
  );
}
