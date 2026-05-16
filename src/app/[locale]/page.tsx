import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ROOT_CATEGORIES } from "@/lib/categories";
import { getFeaturedProducts } from "@/lib/products";
import { ProductCard } from "@/components/product/product-card";

const CATEGORY_IMAGES: Record<string, string> = {
  kadin:
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80",
  erkek:
    "https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?w=800&q=80",
  koleksiyonlar:
    "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&q=80",
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const featured = await getFeaturedProducts();

  return (
    <>
      {/* HERO */}
      <section className="bg-iridescent relative flex min-h-[78vh] items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 bg-white/40" aria-hidden />
        <div
          className="bg-pearl pointer-events-none absolute top-1/2 right-[8%] hidden h-48 w-48 -translate-y-1/2 opacity-50 md:block lg:right-[14%]"
          style={{ borderRadius: "9999px" }}
          aria-hidden
        />
        <div className="relative z-10 mx-auto max-w-3xl text-center md:text-left">
          <p className="font-italic-serif text-[color:var(--color-ink-muted)] mb-4 text-base tracking-wide md:text-lg">
            {t("brand.tagline")}
          </p>
          <h1 className="font-[family-name:var(--font-bodoni)] text-[color:var(--color-ink)] mb-6 text-5xl leading-[1.05] tracking-tight md:text-7xl">
            {t("home.heroTitle")}
          </h1>
          <p className="text-[color:var(--color-ink-muted)] mb-10 max-w-xl text-base md:text-lg">
            {t("home.heroSubtitle")}
          </p>
          <Link
            href="/kategori/kadin"
            className="bg-[color:var(--color-ink)] hover:bg-[color:var(--color-accent-deep)] inline-flex items-center gap-2 px-8 py-3 text-xs font-medium tracking-[0.25em] text-white uppercase transition-colors"
            style={{ borderRadius: "var(--radius-xs)" }}
          >
            {t("home.ctaShop")}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      {/* KATEGORİ GRID */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="text-[color:var(--color-ink-muted)] mb-2 text-[10px] tracking-[0.35em] uppercase">
              {t("home.newSeason")}
            </p>
            <h2 className="font-[family-name:var(--font-bodoni)] text-[color:var(--color-ink)] text-4xl">
              Koleksiyonlar
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {ROOT_CATEGORIES.map((cat) => {
              const label = cat.name[locale] ?? cat.name.tr;
              return (
                <Link
                  key={cat.slug}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  href={`/kategori/${cat.slug}` as any}
                  className="group relative block aspect-[3/4] overflow-hidden"
                  style={{ borderRadius: "var(--radius-sm)" }}
                >
                  <Image
                    src={CATEGORY_IMAGES[cat.slug] ?? CATEGORY_IMAGES.kadin}
                    alt={label}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute right-0 bottom-0 left-0 p-5">
                    <p className="font-[family-name:var(--font-bodoni)] text-lg tracking-[0.15em] text-white uppercase md:text-xl">
                      {label}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ÖNE ÇIKAN ÜRÜNLER */}
      <section className="bg-[color:var(--color-paper-warm)] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-[color:var(--color-ink-muted)] mb-2 text-[10px] tracking-[0.35em] uppercase">
                Atölyeden
              </p>
              <h2 className="font-[family-name:var(--font-bodoni)] text-[color:var(--color-ink)] text-3xl md:text-4xl">
                {t("home.featured")}
              </h2>
            </div>
            <Link
              href="/kategori/kadin"
              className="text-[color:var(--color-ink-muted)] hover:text-[color:var(--color-ink)] hidden text-xs tracking-[0.2em] uppercase transition-colors md:inline-flex"
            >
              Tümünü Gör →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL BANT */}
      <section className="relative overflow-hidden px-6 py-24">
        <div
          className="bg-iridescent-soft absolute inset-0 opacity-70"
          aria-hidden
        />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="text-[color:var(--color-ink-muted)] mb-4 text-[10px] tracking-[0.35em] uppercase">
            Atölyemiz
          </p>
          <h2 className="font-[family-name:var(--font-bodoni)] text-[color:var(--color-ink)] mb-6 text-3xl leading-snug md:text-5xl">
            Sedeflerin ışığında, ellerimizin emeğiyle.
          </h2>
          <p className="font-italic-serif text-[color:var(--color-ink-muted)] mx-auto max-w-xl text-base md:text-lg">
            Her parça İzmir&apos;deki atölyemizde, 925 ayar gümüşten özenle
            işleniyor. Tasarımdan cilaya, sertifikasından kutusuna —
            geleneksel zanaatın modern ifadesi.
          </p>
        </div>
      </section>

      {/* GÜVEN BANDI */}
      <section className="border-y border-[color:var(--color-line)] bg-[color:var(--color-paper)] px-6 py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 md:grid-cols-4">
          {[
            { title: "925 Ayar", desc: "Sertifikalı Gümüş" },
            { title: "Ücretsiz Kargo", desc: "₺1.500 üzeri" },
            { title: "14 Gün İade", desc: "Koşulsuz değişim" },
            { title: "WhatsApp", desc: "Hızlı destek" },
          ].map((b) => (
            <div key={b.title} className="text-center">
              <p className="text-[color:var(--color-ink)] mb-1 text-xs font-medium tracking-[0.2em] uppercase">
                {b.title}
              </p>
              <p className="text-[color:var(--color-ink-muted)] font-italic-serif text-sm">
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
