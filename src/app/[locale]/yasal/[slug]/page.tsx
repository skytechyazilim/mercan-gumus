import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getLegalDoc, LEGAL_SLUGS, type LegalSlug } from "@/lib/admin/legal-store";

export function generateStaticParams() {
  return LEGAL_SLUGS.map((slug) => ({ slug }));
}

export const dynamic = "force-dynamic";

function dateFmt(iso: string, locale: string) {
  const tag =
    { tr: "tr-TR", en: "en-US", es: "es-ES", ru: "ru-RU", de: "de-DE" }[locale] ??
    "tr-TR";
  return new Intl.DateTimeFormat(tag, {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!LEGAL_SLUGS.includes(slug as LegalSlug)) notFound();
  const doc = await getLegalDoc(slug as LegalSlug);
  if (!doc) notFound();

  const title = locale === "en" ? doc.title.en : doc.title.tr;
  const body = locale === "en" ? doc.body.en : doc.body.tr;
  const updateLabel = locale === "en" ? "Last updated" : "Son güncelleme";

  return (
    <>
      <section className="bg-iridescent-soft border-b border-[color:var(--color-line)] px-6 py-14">
        <div className="mx-auto max-w-3xl">
          <nav className="mb-3 text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
            <Link href="/" className="hover:text-[color:var(--color-ink)]">
              {locale === "en" ? "Home" : "Anasayfa"}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[color:var(--color-ink)]">
              {locale === "en" ? "Legal" : "Yasal"}
            </span>
          </nav>
          <h1 className="font-[family-name:var(--font-bodoni)] text-4xl text-[color:var(--color-ink)] md:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
            {updateLabel} · {dateFmt(doc.updatedAt, locale)}
          </p>
        </div>
      </section>

      <section className="px-6 py-14">
        <article className="mx-auto max-w-3xl text-[color:var(--color-ink)]">
          <div className="prose-style whitespace-pre-wrap text-[15px] leading-[1.85]">
            {body}
          </div>
        </article>
      </section>
    </>
  );
}
