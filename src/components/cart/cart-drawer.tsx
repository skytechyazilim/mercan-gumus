"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useCart, selectSubtotal, selectItemCount } from "@/lib/cart/store";
import { Link } from "@/i18n/navigation";
import { formatPrice } from "@/lib/utils";
import { useLocale } from "next-intl";

export function CartDrawer() {
  const locale = useLocale();
  const isOpen = useCart((s) => s.isOpen);
  const closeDrawer = useCart((s) => s.closeDrawer);
  const items = useCart((s) => s.items);
  const subtotal = useCart(selectSubtotal);
  const count = useCart(selectItemCount);
  const updateQty = useCart((s) => s.updateQty);
  const removeItem = useCart((s) => s.removeItem);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, closeDrawer]);

  const shippingThreshold = 1500;
  const remaining = Math.max(0, shippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / shippingThreshold) * 100);

  return (
    <>
      {/* Backdrop */}
      <button
        type="button"
        aria-hidden={!isOpen}
        aria-label="Sepeti kapat"
        tabIndex={isOpen ? 0 : -1}
        onClick={closeDrawer}
        className={`fixed inset-0 z-40 bg-[color:var(--color-ink)]/30 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-label="Alışveriş sepeti"
        aria-modal="true"
        className={`fixed top-0 right-0 z-50 flex h-dvh w-full max-w-md flex-col bg-[color:var(--color-paper)] shadow-2xl transition-transform duration-400 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ transitionTimingFunction: "var(--ease-out-soft)" }}
      >
        {/* Header */}
        <div className="border-b border-[color:var(--color-line)] px-6 pt-7 pb-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
                {count > 0 ? `${count} parça` : "Boş"}
              </p>
              <h2 className="font-[family-name:var(--font-bodoni)] mt-1 text-2xl text-[color:var(--color-ink)]">
                Sepetiniz
              </h2>
            </div>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Kapat"
              className="cursor-pointer p-2 text-[color:var(--color-ink)] transition-colors hover:text-[color:var(--color-accent-deep)]"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="M3 3l12 12M15 3L3 15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Ücretsiz kargo progress */}
          {count > 0 && (
            <div className="mt-5">
              <p className="text-xs text-[color:var(--color-ink-muted)]">
                {remaining > 0 ? (
                  <>
                    Ücretsiz kargo için{" "}
                    <span className="tabular font-medium text-[color:var(--color-ink)]">
                      {formatPrice(remaining, locale, "TRY")}
                    </span>{" "}
                    daha
                  </>
                ) : (
                  <span className="font-[family-name:var(--font-italic)] text-[color:var(--color-accent-deep)] italic">
                    Kargoya teşekkürler — bizden hediye.
                  </span>
                )}
              </p>
              <div className="mt-2 h-px w-full bg-[color:var(--color-line)]">
                <div
                  className="bg-iridescent h-px transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <EmptyState onClose={closeDrawer} />
          ) : (
            <ul className="divide-y divide-[color:var(--color-line)]">
              {items.map((line) => (
                <li
                  key={`${line.productId}-${line.size ?? ""}`}
                  className="flex gap-4 px-6 py-5"
                >
                  <Link
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    href={`/urun/${line.slug}` as any}
                    onClick={closeDrawer}
                    className="relative aspect-square h-24 w-24 shrink-0 overflow-hidden bg-[color:var(--color-paper-warm)]"
                    style={{ borderRadius: "var(--radius-sm)" }}
                  >
                    <Image
                      src={line.imageUrl}
                      alt={line.title}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <Link
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        href={`/urun/${line.slug}` as any}
                        onClick={closeDrawer}
                        className="line-clamp-2 text-sm font-medium text-[color:var(--color-ink)] hover:text-[color:var(--color-accent-deep)]"
                      >
                        {line.title}
                      </Link>
                      {line.size && (
                        <p className="mt-1 text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
                          Ölçü · {line.size}
                        </p>
                      )}
                    </div>
                    <div className="flex items-end justify-between">
                      <QtyStepper
                        qty={line.qty}
                        onDec={() =>
                          updateQty(line.productId, line.qty - 1, line.size)
                        }
                        onInc={() =>
                          updateQty(line.productId, line.qty + 1, line.size)
                        }
                      />
                      <div className="text-right">
                        <p className="tabular text-sm font-medium text-[color:var(--color-ink)]">
                          {formatPrice(
                            line.unitPrice * line.qty,
                            locale,
                            "TRY"
                          )}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            removeItem(line.productId, line.size)
                          }
                          className="mt-1 cursor-pointer text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase transition-colors hover:text-[color:var(--color-ink)]"
                        >
                          Kaldır
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer / summary */}
        {items.length > 0 && (
          <div className="border-t border-[color:var(--color-line)] bg-[color:var(--color-paper-warm)] px-6 pt-5 pb-6">
            <div className="flex items-baseline justify-between">
              <span className="text-xs tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
                Ara toplam
              </span>
              <span className="tabular font-[family-name:var(--font-bodoni)] text-xl text-[color:var(--color-ink)]">
                {formatPrice(subtotal, locale, "TRY")}
              </span>
            </div>
            <p className="mt-1 text-[10px] text-[color:var(--color-ink-muted)]">
              KDV dahil · Kargo ödeme adımında hesaplanır
            </p>

            <div className="mt-5 space-y-2">
              <Link
                href="/odeme"
                onClick={closeDrawer}
                className="flex w-full cursor-pointer items-center justify-center gap-2 bg-[color:var(--color-ink)] px-6 py-4 text-xs font-medium tracking-[0.25em] text-white uppercase transition-colors duration-200 hover:bg-[color:var(--color-accent-deep)]"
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
              <Link
                href="/sepet"
                onClick={closeDrawer}
                className="flex w-full cursor-pointer items-center justify-center border border-[color:var(--color-line)] bg-transparent px-6 py-3 text-xs tracking-[0.25em] text-[color:var(--color-ink)] uppercase transition-colors duration-200 hover:border-[color:var(--color-ink)]"
                style={{ borderRadius: "var(--radius-xs)" }}
              >
                Sepete Git
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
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
        className="flex h-8 w-8 cursor-pointer items-center justify-center text-[color:var(--color-ink)] transition-colors hover:bg-[color:var(--color-paper-warm)]"
      >
        −
      </button>
      <span className="tabular w-7 text-center text-xs font-medium">{qty}</span>
      <button
        type="button"
        onClick={onInc}
        aria-label="Adet artır"
        className="flex h-8 w-8 cursor-pointer items-center justify-center text-[color:var(--color-ink)] transition-colors hover:bg-[color:var(--color-paper-warm)]"
      >
        +
      </button>
    </div>
  );
}

function EmptyState({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 py-16 text-center">
      <div
        className="bg-pearl h-20 w-20 rounded-full opacity-70"
        aria-hidden
      />
      <p className="font-[family-name:var(--font-italic)] mt-6 text-xl text-[color:var(--color-ink)] italic">
        Sepetiniz boş.
      </p>
      <p className="mt-2 max-w-xs text-sm text-[color:var(--color-ink-muted)]">
        Sedef rengindeki yeni koleksiyonumuzdan ilham alın.
      </p>
      <Link
        href="/kategori/kadin"
        onClick={onClose}
        className="mt-8 inline-block cursor-pointer border-b border-[color:var(--color-ink)] pb-1 text-xs tracking-[0.25em] text-[color:var(--color-ink)] uppercase transition-colors hover:text-[color:var(--color-accent-deep)] hover:border-[color:var(--color-accent-deep)]"
      >
        Koleksiyonu Keşfet
      </Link>
    </div>
  );
}
