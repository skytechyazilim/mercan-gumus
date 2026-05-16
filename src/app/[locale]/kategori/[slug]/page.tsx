import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  ROOT_CATEGORIES,
  SUB_CATEGORIES,
  getSubCategories,
  getCategoryName,
} from "@/lib/categories";
import { getAllProducts, getProductsByCategory } from "@/lib/products";
import { ProductCard } from "@/components/product/product-card";

export function generateStaticParams() {
  const all = [...ROOT_CATEGORIES, ...SUB_CATEGORIES];
  return all.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const all = [...ROOT_CATEGORIES, ...SUB_CATEGORIES];
  const category = all.find((c) => c.slug === slug);
  if (!category) notFound();

  const isRoot = ROOT_CATEGORIES.some((c) => c.slug === slug);
  const subs = isRoot ? getSubCategories(slug) : [];

  // Ürünleri belirle: root kategoriyse alt kategori ürünleri, değilse direkt
  const products = isRoot
    ? (await getAllProducts()).filter((p) =>
        getSubCategories(slug).some((sub) => sub.slug === p.category)
      )
    : await getProductsByCategory(slug);

  const title = category.name[locale] ?? category.name.tr;

  return (
    <>
      {/* Breadcrumb + başlık */}
      <section className="bg-[color:var(--color-paper-warm)] border-b border-[color:var(--color-line)] px-6 py-10">
        <div className="mx-auto max-w-7xl">
          <nav className="text-[color:var(--color-ink-muted)] mb-3 text-xs tracking-[0.2em] uppercase">
            <Link href="/" className="hover:text-[color:var(--color-ink)]">
              Anasayfa
            </Link>
            {!isRoot && category.parent && (
              <>
                <span className="mx-2">/</span>
                <Link
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  href={`/kategori/${category.parent}` as any}
                  className="hover:text-[color:var(--color-ink)]"
                >
                  {getCategoryName(category.parent, locale)}
                </Link>
              </>
            )}
            <span className="mx-2">/</span>
            <span className="text-[color:var(--color-ink)]">{title}</span>
          </nav>
          <h1 className="font-[family-name:var(--font-bodoni)] text-[color:var(--color-ink)] text-4xl md:text-5xl">
            {title}
          </h1>
          <p className="text-[color:var(--color-ink-muted)] mt-2 text-sm">
            {products.length} ürün
          </p>
        </div>
      </section>

      {/* Alt kategori chip'leri (root kategoride) */}
      {isRoot && subs.length > 0 && (
        <section className="border-b border-[color:var(--color-line)] px-6 py-6">
          <div className="mx-auto max-w-7xl">
            <div className="-mx-2 flex gap-2 overflow-x-auto pb-2">
              {subs.map((sub) => (
                <Link
                  key={sub.slug}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  href={`/kategori/${sub.slug}` as any}
                  className="border-[color:var(--color-line)] hover:border-[color:var(--color-ink)] hover:bg-[color:var(--color-paper-warm)] mx-2 shrink-0 border px-4 py-2 text-xs tracking-[0.15em] uppercase transition-colors"
                  style={{ borderRadius: "var(--radius-full)" }}
                >
                  {sub.name[locale] ?? sub.name.tr}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Filtre bar + sıralama (placeholder UI — Sprint 3'te işlevsel) */}
      <section className="border-b border-[color:var(--color-line)] px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between text-xs">
          <button
            type="button"
            className="text-[color:var(--color-ink)] hover:text-[color:var(--color-accent-deep)] flex items-center gap-2 tracking-[0.15em] uppercase"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M2 4h10M4 7h6M5.5 10h3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            Filtrele
          </button>
          <select
            className="border-[color:var(--color-line)] bg-transparent px-3 py-1.5 text-xs tracking-[0.1em] uppercase"
            style={{ borderRadius: "var(--radius-xs)" }}
            aria-label="Sırala"
            defaultValue="featured"
          >
            <option value="featured">Öne çıkanlar</option>
            <option value="new">Yeni</option>
            <option value="price-asc">Fiyat: Düşükten Yükseğe</option>
            <option value="price-desc">Fiyat: Yüksekten Düşüğe</option>
          </select>
        </div>
      </section>

      {/* Ürün grid */}
      <section className="px-6 py-12">
        <div className="mx-auto max-w-7xl">
          {products.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-italic-serif text-[color:var(--color-ink-muted)] text-lg">
                Bu kategoride henüz ürün bulunmuyor.
              </p>
              <Link
                href="/"
                className="text-[color:var(--color-ink)] mt-4 inline-block text-xs tracking-[0.2em] underline uppercase"
              >
                Anasayfaya dön
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} locale={locale} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
