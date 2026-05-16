"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";

type NavItem = { href: string; label: string };

export function MobileNav({ items }: { items: NavItem[] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label="Menü"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
        className="text-[color:var(--color-ink)] p-2"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M3 6h14M3 10h14M3 14h14"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setIsOpen(false)}
            aria-hidden
          />
          <div className="bg-[color:var(--color-paper)] absolute top-0 left-0 h-full w-[82%] max-w-[340px] p-6 shadow-xl">
            <button
              type="button"
              aria-label="Kapat"
              onClick={() => setIsOpen(false)}
              className="text-[color:var(--color-ink)] mb-8 p-2"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M5 5l10 10M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <nav>
              <ul className="space-y-1">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      href={item.href as any}
                      onClick={() => setIsOpen(false)}
                      className="text-[color:var(--color-ink)] hover:bg-[color:var(--color-paper-warm)] block px-2 py-3 text-sm font-medium tracking-[0.15em] uppercase transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
