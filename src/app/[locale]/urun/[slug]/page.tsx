import { notFound } from "next/navigation";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { DEMO_PRODUCTS } from "@/lib/demo-products";
import { getAllProducts, getProductBySlug } from "@/lib/products";
import { getCategoryName } from "@/lib/categories";
import { Price } from "@/components/product/price";
import { ProductCard } from "@/components/product/product-card";
import { AddToCart } from "@/components/product/add-to-cart";

export function generateStaticParams() {
  // Yalnızca seed demo ürünler için static params üret; admin ürünleri dinamik render edilir.
  return DEMO_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = true;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const title = product.title[locale] ?? product.title.tr;
  const all = await getAllProducts();
  const related = all
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Demo: tek görsel var ama galeri varmış gibi göster
  const images = [product.imageUrl, product.imageUrl, product.imageUrl];

  return (
    <>
      {/* Breadcrumb */}
      <section className="bg-[color:var(--color-paper-warm)] border-b border-[color:var(--color-line)] px-6 py-4">
        <div className="mx-auto max-w-7xl">
          <nav className="text-[color:var(--color-ink-muted)] text-xs tracking-[0.2em] uppercase">
            <Link href="/" className="hover:text-[color:var(--color-ink)]">
              Anasayfa
            </Link>
            <span className="mx-2">/</span>
            <Link
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              href={`/kategori/${product.category}` as any}
              className="hover:text-[color:var(--color-ink)]"
            >
              {getCategoryName(product.category, locale)}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[color:var(--color-ink)] line-clamp-1 inline">
              {title}
            </span>
          </nav>
        </div>
      </section>

      {/* Ürün üst bölüm */}
      <section className="px-6 py-10">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:gap-16">
          {/* Galeri */}
          <div className="space-y-3">
            <div
              className="relative aspect-square overflow-hidden bg-[color:var(--color-paper-warm)]"
              style={{ borderRadius: "var(--radius-sm)" }}
            >
              <Image
                src={images[0]}
                alt={title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                {product.isNew && (
                  <span
                    className="bg-[color:var(--color-ink)] px-2.5 py-0.5 text-[10px] font-medium tracking-[0.2em] text-white uppercase"
                    style={{ borderRadius: "var(--radius-xs)" }}
                  >
                    Yeni
                  </span>
                )}
                {product.compareAtPrice && (
                  <span
                    className="bg-[color:var(--color-iris-pink)] text-[color:var(--color-ink)] px-2.5 py-0.5 text-[10px] font-medium tracking-[0.2em] uppercase"
                    style={{ borderRadius: "var(--radius-xs)" }}
                  >
                    İndirim
                  </span>
                )}
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {images.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  className="border-[color:var(--color-line)] hover:border-[color:var(--color-ink)] relative aspect-square overflow-hidden border bg-[color:var(--color-paper-warm)] transition-colors"
                  style={{ borderRadius: "var(--radius-xs)" }}
                  aria-label={`Görsel ${i + 1}`}
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Bilgi */}
          <div className="space-y-6">
            <div>
              <p className="text-[color:var(--color-ink-muted)] mb-3 text-[10px] tracking-[0.35em] uppercase">
                {getCategoryName(product.category, locale)}
              </p>
              <h1 className="font-[family-name:var(--font-bodoni)] text-[color:var(--color-ink)] text-3xl leading-tight md:text-4xl">
                {title}
              </h1>
              {product.karat && (
                <p className="text-[color:var(--color-ink-muted)] mt-2 text-xs tracking-[0.2em] uppercase">
                  {product.karat} Ayar
                  {product.stoneType ? ` · ${product.stoneType}` : ""}
                </p>
              )}
            </div>

            <div className="border-y border-[color:var(--color-line)] py-5">
              <Price
                amount={product.basePrice}
                compareAt={product.compareAtPrice}
                locale={locale}
                size="lg"
              />
              <p className="text-[color:var(--color-ink-muted)] mt-1 text-xs">
                KDV dahil · Ücretsiz kargo ₺1.500 üzeri
              </p>
            </div>

            {/* Sepete ekle (ölçü seçici dahil) */}
            <AddToCart
              productId={product.id}
              slug={product.slug}
              title={title}
              imageUrl={product.imageUrl}
              unitPrice={product.basePrice}
              compareAtPrice={product.compareAtPrice}
              sizes={
                product.category === "yuzuk" ? ["6", "7", "8", "9", "10"] : undefined
              }
            />

            {/* Açıklama akordeon */}
            <div className="space-y-2 pt-4">
              <details
                className="border-[color:var(--color-line)] group border-t"
                open
              >
                <summary className="text-[color:var(--color-ink)] flex cursor-pointer items-center justify-between py-4 text-xs tracking-[0.2em] uppercase">
                  Ürün Detayları
                  <span className="transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="text-[color:var(--color-ink-muted)] pb-4 text-sm leading-relaxed">
                  İzmir atölyemizde, 925 ayar gümüşten özenle işlenmiş bu parça
                  modern lüksün zarif bir ifadesidir. Sertifikalı gümüş ve
                  premium kaplama ile uzun ömürlü kullanım sunar.
                </p>
              </details>
              <details className="border-[color:var(--color-line)] group border-t">
                <summary className="text-[color:var(--color-ink)] flex cursor-pointer items-center justify-between py-4 text-xs tracking-[0.2em] uppercase">
                  Bakım Önerileri
                  <span className="transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="text-[color:var(--color-ink-muted)] pb-4 text-sm leading-relaxed">
                  Parfüm ve kimyasallardan uzak tutunuz. Yumuşak bir bezle
                  silerek temizleyiniz. Kullanmadığınız zamanlarda kuru ve hava
                  almayan bir kutuda saklayınız.
                </p>
              </details>
              <details className="border-[color:var(--color-line)] group border-t border-b">
                <summary className="text-[color:var(--color-ink)] flex cursor-pointer items-center justify-between py-4 text-xs tracking-[0.2em] uppercase">
                  Kargo &amp; İade
                  <span className="transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="text-[color:var(--color-ink-muted)] pb-4 text-sm leading-relaxed">
                  ₺1.500 üzeri siparişlerde kargo ücretsizdir. 14 gün içinde
                  koşulsuz iade hakkınız bulunmaktadır.
                </p>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* İlgili ürünler */}
      {related.length > 0 && (
        <section className="bg-[color:var(--color-paper-warm)] px-6 py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-[family-name:var(--font-bodoni)] text-[color:var(--color-ink)] mb-8 text-2xl md:text-3xl">
              Beraber Güzel
            </h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 lg:gap-x-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
