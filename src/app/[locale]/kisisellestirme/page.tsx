import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function PersonalizationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const whatsApp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "905555555555";

  return (
    <>
      {/* Hero */}
      <section className="bg-iridescent-soft border-b border-[color:var(--color-line)] px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
            Atölye Yapımı · Sizin İçin
          </p>
          <h1 className="font-[family-name:var(--font-bodoni)] mt-3 text-4xl text-[color:var(--color-ink)] md:text-6xl">
            Kişiselleştirme
          </h1>
          <p className="font-[family-name:var(--font-italic)] mt-4 text-lg italic text-[color:var(--color-ink-muted)]">
            İsim, tarih, koordinat, sembol — taşıdığı her ayrıntı size ait.
          </p>
        </div>
      </section>

      {/* Seçenekler */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <p className="text-[10px] tracking-[0.3em] text-[color:var(--color-ink-muted)] uppercase">
            Atölyemizden
          </p>
          <h2 className="font-[family-name:var(--font-bodoni)] mt-2 text-3xl text-[color:var(--color-ink)] md:text-4xl">
            Nasıl Çalışıyoruz
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <OptionCard
              step="01"
              title="İsim & Yazı Kazıma"
              detail="Latin, Arap ve Osmanlıca alfabelerle el yazısı veya blok harf seçenekleri. Kolye, bileklik, yüzük ve plaka modellerine uygulanır."
            />
            <OptionCard
              step="02"
              title="Tarih & Koordinat"
              detail="Doğum tarihi, evlilik yıldönümü, anlamlı bir yerin koordinatı — minimal serif fontla iç yüze gizlenebilir."
            />
            <OptionCard
              step="03"
              title="Sembol & Monogram"
              detail="Sonsuzluk, kalp, baş harf monogramı veya kendi çiziminiz. Atölyemizde tek tek elle işlenir."
            />
          </div>
        </div>
      </section>

      {/* Süreç */}
      <section className="bg-[color:var(--color-paper-warm)] px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <p className="text-[10px] tracking-[0.3em] text-[color:var(--color-ink-muted)] uppercase">
            Süreç
          </p>
          <h2 className="font-[family-name:var(--font-bodoni)] mt-2 text-3xl text-[color:var(--color-ink)] md:text-4xl">
            Talepten Teslimata
          </h2>

          <ol className="mt-10 space-y-6">
            <ProcessStep
              number="1"
              title="Talebinizi İletin"
              detail="WhatsApp veya e-posta ile ürün modelini, kazınmasını istediğiniz metni/sembolü ve teslim tarihini bildirin."
            />
            <ProcessStep
              number="2"
              title="Önizleme Hazırlanır"
              detail="24 saat içinde sizinle dijital önizleme paylaşılır; font, hizalama ve yerleşim onayınıza sunulur."
            />
            <ProcessStep
              number="3"
              title="Atölyede Üretim"
              detail="Onay sonrası 3–5 iş günü içinde elde işlenir. Kişiye özel ürünler 925 ayar damgalı sertifika ile gönderilir."
            />
            <ProcessStep
              number="4"
              title="Kapınızda"
              detail="Anlaşmalı kargo ile sigortalı şekilde gönderilir. Yurt içi 1–3 iş günü, yurt dışı için ek süre planlanır."
            />
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="bg-iridescent mx-auto max-w-3xl px-8 py-14 text-center" style={{ borderRadius: "var(--radius-lg)" }}>
          <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink)] uppercase">
            Sipariş Başlat
          </p>
          <h2 className="font-[family-name:var(--font-bodoni)] mt-3 text-3xl text-[color:var(--color-ink)] md:text-5xl">
            Hikâyenizi parçaya işleyelim.
          </h2>
          <p className="mt-4 text-sm text-[color:var(--color-ink)]/80">
            Kişiselleştirme talepleriniz için WhatsApp en hızlı kanaldır.
            <br />
            Görsel referans veya kendi çiziminizi de iletebilirsiniz.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/${whatsApp}?text=${encodeURIComponent(
                "Merhaba, kişiselleştirme için bilgi almak istiyorum."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer bg-[color:var(--color-ink)] px-7 py-3.5 text-xs font-medium tracking-[0.25em] text-white uppercase transition-colors hover:bg-[color:var(--color-accent-deep)]"
              style={{ borderRadius: "var(--radius-xs)" }}
            >
              WhatsApp ile Yaz
            </a>
            <Link
              href="/iletisim"
              className="cursor-pointer border border-[color:var(--color-ink)] bg-white/40 px-7 py-3.5 text-xs font-medium tracking-[0.25em] text-[color:var(--color-ink)] uppercase transition-colors hover:bg-white"
              style={{ borderRadius: "var(--radius-xs)" }}
            >
              E-posta Gönder
            </Link>
          </div>
        </div>
      </section>

      {/* SSS */}
      <section className="border-t border-[color:var(--color-line)] px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-[10px] tracking-[0.3em] text-[color:var(--color-ink-muted)] uppercase">
            Sık Sorulanlar
          </p>
          <h2 className="font-[family-name:var(--font-bodoni)] mt-2 text-3xl text-[color:var(--color-ink)] md:text-4xl">
            Bilmek İstedikleriniz
          </h2>

          <div className="mt-10 space-y-5">
            <Faq
              q="Kişiselleştirilmiş ürünler iade edilebilir mi?"
              a="Kişiye özel kazıma ve üretim yapılan ürünler tüketici mevzuatı gereği iade kapsamı dışındadır. Üretime başlamadan önce dijital önizleme onayınız alınır."
            />
            <Faq
              q="Üretim ne kadar sürer?"
              a="Standart kazıma 3–5 iş günü, özel tasarım çalışmalar 7–10 iş günü içinde tamamlanır. Yoğun sezonlarda süre güncellenebilir."
            />
            <Faq
              q="Ücretlendirme nasıl?"
              a="Standart kazıma çoğu modelde ücretsizdir. Özel tasarım, taş seçimi ve özel uzunluk çalışmaları talebinize göre fiyatlandırılır."
            />
            <Faq
              q="Hangi modellerde kişiselleştirme yapılabilir?"
              a="Plaka kolye, bileklik, alyans, künye ve çoğu yüzük modeli kazıma uygundur. Detay için modelin sayfasından ya da WhatsApp üzerinden bilgi alabilirsiniz."
            />
          </div>
        </div>
      </section>
    </>
  );
}

function OptionCard({
  step,
  title,
  detail,
}: {
  step: string;
  title: string;
  detail: string;
}) {
  return (
    <div
      className="bg-white p-7"
      style={{ borderRadius: "var(--radius-md)" }}
    >
      <p className="font-[family-name:var(--font-bodoni)] text-2xl text-[color:var(--color-accent-deep)]">
        {step}
      </p>
      <h3 className="font-[family-name:var(--font-bodoni)] mt-3 text-xl text-[color:var(--color-ink)]">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-[1.8] text-[color:var(--color-ink-muted)]">
        {detail}
      </p>
    </div>
  );
}

function ProcessStep({
  number,
  title,
  detail,
}: {
  number: string;
  title: string;
  detail: string;
}) {
  return (
    <li className="flex gap-5">
      <span
        className="bg-iridescent flex h-12 w-12 shrink-0 items-center justify-center font-[family-name:var(--font-bodoni)] text-lg text-[color:var(--color-ink)] ring-1 ring-[color:var(--color-line)]"
        style={{ borderRadius: "9999px" }}
      >
        {number}
      </span>
      <div>
        <h3 className="font-[family-name:var(--font-bodoni)] text-xl text-[color:var(--color-ink)]">
          {title}
        </h3>
        <p className="mt-1.5 text-[15px] leading-[1.8] text-[color:var(--color-ink-muted)]">
          {detail}
        </p>
      </div>
    </li>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <details
      className="group border border-[color:var(--color-line)] bg-white p-5 transition-colors hover:bg-[color:var(--color-paper-warm)]/50"
      style={{ borderRadius: "var(--radius-sm)" }}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[color:var(--color-ink)]">
        <span className="text-[15px] font-medium">{q}</span>
        <span className="text-[color:var(--color-ink-muted)] transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      <p className="mt-3 text-sm leading-[1.85] text-[color:var(--color-ink-muted)]">
        {a}
      </p>
    </details>
  );
}
