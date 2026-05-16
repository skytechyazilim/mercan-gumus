"use client";

import { useCart, selectItemCount } from "@/lib/cart/store";

export function CartIconButton({ label }: { label: string }) {
  const count = useCart(selectItemCount);
  const openDrawer = useCart((s) => s.openDrawer);
  const hydrated = useCart((s) => s.hydrated);

  return (
    <button
      type="button"
      onClick={openDrawer}
      aria-label={label}
      className="group relative cursor-pointer p-2 text-[color:var(--color-ink)] transition-colors hover:text-[color:var(--color-accent-deep)]"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path
          d="M3 5h12l-1.5 9H4.5L3 5z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M6 5V3.5a3 3 0 016 0V5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
      {hydrated && count > 0 && (
        <span
          aria-hidden
          className="bg-iridescent absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-semibold text-[color:var(--color-ink)] ring-2 ring-[color:var(--color-paper)]"
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
}
