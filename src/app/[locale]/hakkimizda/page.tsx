import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function AboutPage({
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
            Mercan Gümüş
          </p>
          <h1 className="font-[family-name:var(--font-bodoni)] mt-2 text-4xl text-[color:var(--color-ink)] md:text-6xl">
            Hakkımızda
          </h1>
          <p className="font-[family-name:var(--font-italic)] mt-4 text-lg italic text-[color:var(--color-ink-muted)] md:text-xl">
            Sedeflerin izinde, zarafetin anlamında.
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl space-y-10 px-6 py-14 text-[color:var(--color-ink)]">
        <Section title="Atölyemiz">
          <p>
            Mercan Gümüş, İzmir'de modern bir atölyede üretim yapan, 925 ayar
            gümüş takı üzerine uzmanlaşmış bir butik markadır. Her parça;
            tasarımdan cilaya, sertifikasyondan kutusuna kadar aynı çatı
            altında, deneyimli ellerle hazırlanır.
          </p>
        </Section>

        <Section title="Hikâyemiz">
          <p>
            Yola çıkarken kendimize tek bir soru sorduk: lüksü gündelik
            kılabilir miyiz? Bir parça gümüş; özel günlerde olduğu kadar sabah
            kahvesinde de, bir öğle yürüyüşünde de bizimle olmamalı mı?
          </p>
          <p>
            Mercan, sedef ışığıyla anlam buldu. Modern tasarımlarımızda
            iridescent (sedefimsi) renk paletini ve klasik Bodoni
            tipografisinin zarafetini bir araya getirdik.
          </p>
        </Section>

        <Section title="Değerlerimiz">
          <ul className="space-y-3">
            <Bullet
              title="Sertifikalı gümüş"
              desc="Tüm ürünlerimiz 925 ayar sertifikalıdır, fatura ve kutu ile birlikte gelir."
            />
            <Bullet
              title="Şeffaflık"
              desc="Fiyatlandırmamız tek; kampanya dışında pazarlık veya gizli ücret yoktur."
            />
            <Bullet
              title="14 gün koşulsuz iade"
              desc="Beklediğiniz parça olmadıysa kullanmadan iade — kargo bizden."
            />
            <Bullet
              title="KVKK uyumu"
              desc="Bilgileriniz güvenli sunucularda, yalnızca sipariş ifası için işlenir."
            />
          </ul>
        </Section>

        <div className="border-t border-[color:var(--color-line)] pt-10">
          <Link
            href="/iletisim"
            className="inline-block cursor-pointer bg-[color:var(--color-ink)] px-8 py-3 text-xs tracking-[0.25em] text-white uppercase transition-colors hover:bg-[color:var(--color-accent-deep)]"
            style={{ borderRadius: "var(--radius-xs)" }}
          >
            Bize Ulaşın
          </Link>
        </div>
      </article>
    </>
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

function Bullet({ title, desc }: { title: string; desc: string }) {
  return (
    <li className="flex gap-3">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-accent-deep)]" />
      <div>
        <p className="font-medium text-[color:var(--color-ink)]">{title}</p>
        <p className="text-sm text-[color:var(--color-ink-muted)]">{desc}</p>
      </div>
    </li>
  );
}
