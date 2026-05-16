import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function Footer() {
  const t = await getTranslations();
  const year = new Date().getFullYear();

  const cols = [
    {
      title: t("nav.women"),
      links: [
        { href: "/kategori/yuzuk", label: "Yüzük" },
        { href: "/kategori/kolye", label: "Kolye" },
        { href: "/kategori/kupe", label: "Küpe" },
        { href: "/kategori/bileklik", label: "Bileklik" },
      ],
    },
    {
      title: "Kurumsal",
      links: [
        { href: "/hakkimizda", label: t("footer.about") },
        { href: "/iletisim", label: t("footer.contact") },
        { href: "/kargo", label: t("footer.shipping") },
        { href: "/yasal/iade", label: t("footer.returns") },
      ],
    },
    {
      title: "Yasal",
      links: [
        { href: "/yasal/gizlilik", label: t("footer.privacy") },
        { href: "/yasal/kvkk", label: t("footer.kvkk") },
        { href: "/yasal/mesafeli-satis", label: t("footer.distanceSales") },
      ],
    },
  ];

  return (
    <footer className="bg-[color:var(--color-paper-warm)] border-t border-[color:var(--color-line)] mt-20">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {/* Marka kolonu */}
          <div className="col-span-2 md:col-span-1">
            <p className="font-[family-name:var(--font-bodoni)] mb-3 text-lg tracking-[0.15em] uppercase">
              {t("brand.name")}
            </p>
            <p className="font-italic-serif text-[color:var(--color-ink-muted)] text-sm leading-relaxed">
              {t("brand.tagline")}
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h3 className="text-[color:var(--color-ink)] mb-4 text-xs font-medium tracking-[0.2em] uppercase">
                {col.title}
              </h3>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      href={l.href as any}
                      className="text-[color:var(--color-ink-muted)] hover:text-[color:var(--color-ink)] text-sm transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-[color:var(--color-line)] mt-12 flex flex-col items-center justify-between gap-3 border-t pt-6 text-xs md:flex-row">
          <p className="text-[color:var(--color-ink-muted)]">
            © {year} {t("brand.name")}. {t("footer.rights")}
          </p>
          <p className="text-[color:var(--color-ink-muted)] font-mono tracking-wider">
            Made with care · İzmir
          </p>
        </div>
      </div>
    </footer>
  );
}
