import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/admin/auth";

export const dynamic = "force-dynamic";

export default async function AuthedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { authenticated } = await getSession();
  if (!authenticated) redirect("/admin/giris");

  return (
    <div className="flex min-h-screen bg-[color:var(--color-paper-warm)]">
      <aside className="hidden w-60 shrink-0 border-r border-[color:var(--color-line)] bg-white md:flex md:flex-col">
        <div className="border-b border-[color:var(--color-line)] px-6 py-5">
          <Link
            href="/admin"
            className="font-[family-name:var(--font-bodoni)] text-lg tracking-[0.15em] uppercase"
          >
            Mercan
          </Link>
          <p className="mt-1 text-[10px] tracking-[0.25em] text-[color:var(--color-ink-muted)] uppercase">
            Yönetim Paneli
          </p>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-0.5">
          <NavItem href="/admin" label="Genel Bakış" icon={IconHome} />
          <NavItem href="/admin/urunler" label="Ürünler" icon={IconBox} />
          <NavItem href="/admin/siparisler" label="Siparişler" icon={IconCart} />
          <NavItem href="/admin/musteriler" label="Müşteriler" icon={IconUser} />
          <NavItem href="/admin/kategoriler" label="Kategoriler" icon={IconTag} />
          <NavItem href="/admin/odeme" label="Ödeme" icon={IconCard} />
          <NavItem href="/admin/yasal" label="Yasal" icon={IconLegal} />
        </nav>

        <div className="border-t border-[color:var(--color-line)] p-3">
          <form action="/admin/cikis" method="post">
            <button
              type="submit"
              className="flex w-full cursor-pointer items-center gap-2 rounded-sm px-3 py-2 text-xs tracking-[0.15em] text-[color:var(--color-ink-muted)] uppercase transition-colors hover:bg-[color:var(--color-paper-warm)] hover:text-[color:var(--color-ink)]"
            >
              <IconExit />
              Çıkış
            </button>
          </form>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-[color:var(--color-line)] bg-white px-6 py-4 md:hidden">
          <Link
            href="/admin"
            className="font-[family-name:var(--font-bodoni)] text-base tracking-[0.15em] uppercase"
          >
            Mercan Admin
          </Link>
          <form action="/admin/cikis" method="post">
            <button
              type="submit"
              className="cursor-pointer text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase"
            >
              Çıkış
            </button>
          </form>
        </header>

        <main className="flex-1 px-6 py-8 md:px-10 md:py-10">{children}</main>
      </div>
    </div>
  );
}

function NavItem({
  href,
  label,
  icon: Icon,
  disabled,
}: {
  href: string;
  label: string;
  icon: () => React.ReactElement;
  disabled?: boolean;
}) {
  if (disabled) {
    return (
      <span className="flex cursor-not-allowed items-center gap-2 rounded-sm px-3 py-2 text-sm text-[color:var(--color-ink-muted)]/50">
        <Icon />
        {label}
        <span className="ml-auto text-[9px] tracking-[0.2em] uppercase">
          Yakında
        </span>
      </span>
    );
  }
  return (
    <Link
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      href={href as any}
      className="flex items-center gap-2 rounded-sm px-3 py-2 text-sm text-[color:var(--color-ink)] transition-colors hover:bg-[color:var(--color-paper-warm)]"
    >
      <Icon />
      {label}
    </Link>
  );
}

function IconHome() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M2 7l6-5 6 5v7a1 1 0 01-1 1H3a1 1 0 01-1-1V7z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function IconBox() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M2 4l6-2 6 2v8l-6 2-6-2V4zM2 4l6 2 6-2M8 6v8"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function IconTag() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M2 2h6l6 6-6 6-6-6V2zM5 5h.01"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
function IconCart() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M2 4h2l1.5 8h7L14 6H4M6 14a1 1 0 100-2 1 1 0 000 2zM12 14a1 1 0 100-2 1 1 0 000 2z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function IconUser() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="5.5" r="2.5" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M2.5 14c0-3 2.5-5 5.5-5s5.5 2 5.5 5"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}
function IconCard() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect
        x="1.5"
        y="3.5"
        width="13"
        height="9"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path d="M1.5 6.5h13" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M3.5 10h2.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}
function IconLegal() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M3 1.5h7l3 3v10H3v-12zM10 1.5v3h3"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 7.5h5M5.5 10h5M5.5 12h3"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}
function IconExit() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path
        d="M5 1H2v12h3M9 4l3 3-3 3M5 7h7"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
