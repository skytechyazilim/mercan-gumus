import { setRequestLocale } from "next-intl/server";

export default async function ShippingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <section className="bg-iridescent-soft border-b border-[color:var(--color-line)] px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
            Lojistik
          </p>
          <h1 className="font-[family-name:var(--font-bodoni)] mt-2 text-4xl text-[color:var(--color-ink)] md:text-6xl">
            Kargo &amp; Teslimat
          </h1>
        </div>
      </section>

      <article className="mx-auto max-w-3xl space-y-10 px-6 py-14 text-[color:var(--color-ink)]">
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat number="₺1.500" label="ve üzeri ücretsiz kargo" />
          <Stat number="1–3" label="iş günü teslimat" />
          <Stat number="14" label="gün koşulsuz iade" />
        </div>

        <Section title="Kargo Bedeli">
          <p>
            ₺1.500 ve üzeri siparişlerde kargo ücretsizdir. Daha düşük tutarlı
            alışverişlerde sabit ₺49,90 kargo bedeli uygulanır.
          </p>
        </Section>

        <Section title="Anlaşmalı Kargo Firmaları">
          <p>
            Aras, MNG ve Yurtiçi Kargo seçenekleri arasından bölgenize en
            uygun teslimat ağı seçilir. Tüm gönderiler, sigortalı ve takip
            numaralıdır; sipariş onayı e-postanızla birlikte takip linki
            paylaşılır.
          </p>
        </Section>

        <Section title="Hazırlık Süresi">
          <p>
            Hafta içi 16:00'ya kadar verilen siparişler aynı gün hazırlanır,
            ertesi iş günü kargolanır. Hafta sonu siparişleri Pazartesi günü
            işleme alınır. Kişiselleştirilmiş ürünler için +2 iş günü hazırlık
            süresi geçerlidir.
          </p>
        </Section>

        <Section title="Yurt Dışı Gönderim">
          <p>
            Yaz sezonu boyunca EU, UK, RU ve US destinasyonlarına uluslararası
            kargo seçeneği yakında aktifleştirilecektir. Şu an için yurt dışı
            siparişler için lütfen{" "}
            <a
              href="mailto:info@mercangumus.com"
              className="text-[color:var(--color-ink)] underline hover:text-[color:var(--color-accent-deep)]"
            >
              info@mercangumus.com
            </a>{" "}
            adresinden bizimle iletişime geçin.
          </p>
        </Section>

        <Section title="Teslim Alamadığınızda">
          <p>
            Kargonuz teslim adresinde bulunamadığınızda firmanın bekletme
            süresince (genelde 3 iş günü) şubeden teslim alabilirsiniz. Geri
            dönüş durumunda ekibimizle iletişime geçerek yeniden gönderim
            planlayabilirsiniz.
          </p>
        </Section>
      </article>
    </>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div
      className="bg-white p-5 text-center"
      style={{ borderRadius: "var(--radius-md)" }}
    >
      <p className="font-[family-name:var(--font-bodoni)] text-3xl text-[color:var(--color-ink)]">
        {number}
      </p>
      <p className="mt-1 text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
        {label}
      </p>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="font-[family-name:var(--font-bodoni)] mb-3 text-2xl text-[color:var(--color-ink)] md:text-3xl">
        {title}
      </h2>
      <div className="space-y-3 text-[15px] leading-[1.85] text-[color:var(--color-ink-muted)]">
        {children}
      </div>
    </section>
  );
}
