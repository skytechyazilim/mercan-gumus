import { setRequestLocale } from "next-intl/server";
import { CartView } from "./cart-view";

export default async function CartPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      {/* Editorial başlık bandı */}
      <section className="bg-iridescent-soft border-b border-[color:var(--color-line)] px-6 py-14">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
            Sepet · Adım 1/2
          </p>
          <h1 className="font-[family-name:var(--font-bodoni)] mt-2 text-4xl text-[color:var(--color-ink)] md:text-5xl">
            Seçtikleriniz
          </h1>
          <p className="font-[family-name:var(--font-italic)] mt-2 max-w-xl text-[color:var(--color-ink-muted)] italic">
            925 ayar gümüş — atölyemizde özenle hazırlandı.
          </p>
        </div>
      </section>

      <CartView locale={locale} />
    </>
  );
}
