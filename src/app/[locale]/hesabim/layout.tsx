import { redirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getCustomerSession } from "@/lib/customer/auth";
import { logoutCustomer } from "@/lib/customer/actions";

export const dynamic = "force-dynamic";

export default async function AccountLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await getCustomerSession();
  if (!session) redirect("/giris?next=/hesabim");

  return (
    <>
      <section className="bg-iridescent-soft border-b border-[color:var(--color-line)] px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
              Hesabım
            </p>
            <h1 className="font-[family-name:var(--font-bodoni)] mt-1 text-4xl text-[color:var(--color-ink)] md:text-5xl">
              Merhaba, {session.name.split(" ")[0]}.
            </h1>
            <p className="font-[family-name:var(--font-italic)] mt-1 text-sm italic text-[color:var(--color-ink-muted)]">
              {session.email}
            </p>
          </div>
          <form action={logoutCustomer}>
            <button
              type="submit"
              className="cursor-pointer border-b border-[color:var(--color-ink)] pb-1 text-[10px] tracking-[0.25em] text-[color:var(--color-ink)] uppercase transition-colors hover:text-[color:var(--color-accent-deep)] hover:border-[color:var(--color-accent-deep)]"
            >
              Çıkış Yap
            </button>
          </form>
        </div>
      </section>

      <section className="px-6 py-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[220px_1fr] lg:gap-14">
          <aside>
            <nav className="space-y-1">
              <NavLink href="/hesabim" label="Profil" />
              <NavLink href="/hesabim/siparisler" label="Siparişlerim" />
              <NavLink href="/hesabim/adresler" label="Adreslerim" />
            </nav>
          </aside>
          <div>{children}</div>
        </div>
      </section>
    </>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      href={href as any}
      className="block rounded-sm px-3 py-2 text-sm text-[color:var(--color-ink)] transition-colors hover:bg-[color:var(--color-paper-warm)]"
    >
      {label}
    </Link>
  );
}
