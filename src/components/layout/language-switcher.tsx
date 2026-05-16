"use client";

import { useState, useTransition } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const LOCALE_LABELS: Record<string, { short: string; full: string }> = {
  tr: { short: "TR", full: "Türkçe" },
  en: { short: "EN", full: "English" },
  es: { short: "ES", full: "Español" },
  ru: { short: "RU", full: "Русский" },
  de: { short: "DE", full: "Deutsch" },
};

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [, startTransition] = useTransition();

  function handleSelect(newLocale: string) {
    setIsOpen(false);
    startTransition(() => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      router.replace(pathname as any, { locale: newLocale as any });
    });
  }

  return (
    <div className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((v) => !v)}
        className="text-[color:var(--color-ink)] hover:text-[color:var(--color-accent-deep)] flex items-center gap-1 px-2 py-1 text-xs font-medium tracking-wider uppercase transition-colors"
      >
        {LOCALE_LABELS[locale]?.short ?? locale.toUpperCase()}
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          aria-hidden
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        >
          <path
            d="M2 4l3 3 3-3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
            aria-hidden
          />
          <ul
            role="listbox"
            className="bg-[color:var(--color-paper)] border-[color:var(--color-line)] absolute right-0 z-50 mt-2 min-w-[140px] border py-1 shadow-lg"
            style={{ borderRadius: "var(--radius-sm)" }}
          >
            {routing.locales.map((loc) => {
              const isActive = loc === locale;
              return (
                <li key={loc} role="option" aria-selected={isActive}>
                  <button
                    type="button"
                    onClick={() => handleSelect(loc)}
                    className={`w-full px-4 py-2 text-left text-xs transition-colors ${
                      isActive
                        ? "bg-[color:var(--color-iris-lavender)]/30 text-[color:var(--color-ink)] font-medium"
                        : "text-[color:var(--color-ink-muted)] hover:bg-[color:var(--color-paper-warm)] hover:text-[color:var(--color-ink)]"
                    }`}
                  >
                    <span className="font-mono mr-2">
                      {LOCALE_LABELS[loc]?.short}
                    </span>
                    <span>{LOCALE_LABELS[loc]?.full}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
