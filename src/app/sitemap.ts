import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { ROOT_CATEGORIES, SUB_CATEGORIES } from "@/lib/categories";
import { LEGAL_SLUGS } from "@/lib/admin/legal-store";
import { DEMO_PRODUCTS } from "@/lib/demo-products";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mercangumus.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const out: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
    out.push({
      url: `${SITE}${prefix || "/"}`,
      changeFrequency: "daily",
      priority: 1.0,
    });

    for (const c of [...ROOT_CATEGORIES, ...SUB_CATEGORIES]) {
      out.push({
        url: `${SITE}${prefix}/kategori/${c.slug}`,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }

    for (const p of DEMO_PRODUCTS) {
      out.push({
        url: `${SITE}${prefix}/urun/${p.slug}`,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    for (const slug of LEGAL_SLUGS) {
      out.push({
        url: `${SITE}${prefix}/yasal/${slug}`,
        changeFrequency: "monthly",
        priority: 0.3,
      });
    }
  }

  return out;
}
