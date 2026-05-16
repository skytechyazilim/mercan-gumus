import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/cart/cart-drawer";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mercangumus.com";
  return {
    metadataBase: new URL(site),
    title: { default: t("title"), template: `%s · Mercan Gümüş` },
    description: t("description"),
    icons: { icon: "/favicon.ico" },
    openGraph: {
      type: "website",
      siteName: "Mercan Gümüş",
      title: t("title"),
      description: t("description"),
      locale,
    },
    twitter: { card: "summary_large_image", title: t("title") },
    alternates: {
      canonical: locale === "tr" ? "/" : `/${locale}`,
      languages: {
        tr: "/",
        en: "/en",
        es: "/es",
        ru: "/ru",
        de: "/de",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <NextIntlClientProvider>
      <Header />
      <main>{children}</main>
      <Footer />
      <CartDrawer />
    </NextIntlClientProvider>
  );
}
