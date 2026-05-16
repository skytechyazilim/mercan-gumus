import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const LOCALE_MAP: Record<string, string> = {
  tr: "tr-TR",
  en: "en-US",
  es: "es-ES",
  ru: "ru-RU",
  de: "de-DE",
};

export function formatPrice(amount: number, locale = "tr", currency = "TRY") {
  const tag = LOCALE_MAP[locale] ?? "tr-TR";
  return new Intl.NumberFormat(tag, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}
