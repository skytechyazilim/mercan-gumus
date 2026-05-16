import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./language-switcher";
import { MobileNav } from "./mobile-nav";
import { CartIconButton } from "@/components/cart/cart-icon-button";
import { AccountMenu } from "./account-menu";

export async function Header() {
  const t = await getTranslations("nav");
  const tBrand = await getTranslations("brand");

  const navItems = [
    { href: "/kategori/kadin", label: t("women") },
    { href: "/kategori/erkek", label: t("men") },
    { href: "/kategori/koleksiyonlar", label: t("collections") },
    { href: "/kisisellestirme", label: t("personalized") },
  ];

  return (
    <header className="bg-[color:var(--color-paper)]/95 border-[color:var(--color-line)] supports-[backdrop-filter]:bg-[color:var(--color-paper)]/80 sticky top-0 z-30 border-b backdrop-blur">
      {/* Üst duyuru bandı */}
      <div className="bg-[color:var(--color-ink)] px-6 py-2 text-center text-[10px] tracking-[0.25em] text-white uppercase">
        <span>Ücretsiz kargo · 925 ayar sertifikalı · 14 gün iade</span>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        {/* Sol — mobil menü tetikleyici */}
        <div className="flex flex-1 items-center md:hidden">
          <MobileNav items={navItems} />
        </div>

        {/* Orta — logo */}
        <Link
          href="/"
          className="flex flex-1 items-center justify-center md:flex-initial md:justify-start"
        >
          <span
            className="font-[family-name:var(--font-bodoni)] text-xl tracking-[0.15em] uppercase md:text-2xl"
            style={{ color: "var(--color-ink)" }}
          >
            {tBrand("name")}
          </span>
        </Link>

        {/* Orta — desktop nav */}
        <nav className="hidden flex-1 justify-center md:flex">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  href={item.href as any}
                  className="text-[color:var(--color-ink)] hover:text-[color:var(--color-accent-deep)] text-xs font-medium tracking-[0.15em] uppercase transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sağ — utility */}
        <div className="flex flex-1 items-center justify-end gap-2 md:gap-4">
          <button
            type="button"
            aria-label={t("search")}
            className="text-[color:var(--color-ink)] hover:text-[color:var(--color-accent-deep)] p-2 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle
                cx="8"
                cy="8"
                r="5.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M16 16l-3.5-3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <LanguageSwitcher />

          <AccountMenu label={t("account")} />

          <CartIconButton label={t("cart")} />
        </div>
      </div>
    </header>
  );
}
