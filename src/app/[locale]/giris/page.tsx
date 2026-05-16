import { redirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getCustomerSession } from "@/lib/customer/auth";
import { loginCustomer } from "@/lib/customer/actions";

export const dynamic = "force-dynamic";

export default async function LoginPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await getCustomerSession();
  const { error, next } = await searchParams;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (session) redirect((next ?? "/hesabim") as any);

  return (
    <section className="px-6 py-16">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:gap-16">
        {/* Sol — Giriş */}
        <div
          className="bg-white p-10 shadow-sm"
          style={{ borderRadius: "var(--radius-md)" }}
        >
          <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
            Mercan Gümüş
          </p>
          <h1 className="font-[family-name:var(--font-bodoni)] mt-1 text-3xl text-[color:var(--color-ink)]">
            Giriş Yap
          </h1>
          <p className="font-[family-name:var(--font-italic)] mt-2 text-sm italic text-[color:var(--color-ink-muted)]">
            Sipariş takibi, kayıtlı adresler ve favorileriniz için.
          </p>

          <form action={loginCustomer} className="mt-7 space-y-4">
            <input type="hidden" name="next" value={next ?? "/hesabim"} />
            <Field name="email" type="email" label="E-posta" required />
            <Field name="password" type="password" label="Şifre" required />

            {error && (
              <p className="border-l-2 border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">
                {decodeURIComponent(error)}
              </p>
            )}

            <button
              type="submit"
              className="w-full cursor-pointer bg-[color:var(--color-ink)] px-6 py-3 text-xs font-medium tracking-[0.25em] text-white uppercase transition-colors hover:bg-[color:var(--color-accent-deep)]"
              style={{ borderRadius: "var(--radius-xs)" }}
            >
              Giriş Yap
            </button>
          </form>

          <p className="mt-6 text-sm text-[color:var(--color-ink-muted)]">
            Hesabınız yok mu?{" "}
            <Link
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              href={`/uye-ol${next ? `?next=${encodeURIComponent(next)}` : ""}` as any}
              className="text-[color:var(--color-ink)] underline hover:text-[color:var(--color-accent-deep)]"
            >
              Üye olun
            </Link>
          </p>
        </div>

        {/* Sağ — Misafir akışı */}
        <aside
          className="bg-iridescent-soft flex flex-col justify-between p-10"
          style={{ borderRadius: "var(--radius-md)" }}
        >
          <div>
            <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
              Misafir alışveriş
            </p>
            <h2 className="font-[family-name:var(--font-bodoni)] mt-2 text-3xl text-[color:var(--color-ink)]">
              Üye olmadan da sipariş verebilirsiniz.
            </h2>
            <p className="font-[family-name:var(--font-italic)] mt-3 italic text-[color:var(--color-ink)]">
              Sadece teslimat bilgilerinizi paylaşın — kayıt zorunlu değil.
            </p>
          </div>
          <Link
            href="/kategori/kadin"
            className="mt-8 inline-block cursor-pointer self-start bg-[color:var(--color-ink)] px-8 py-3 text-xs tracking-[0.25em] text-white uppercase transition-colors hover:bg-[color:var(--color-accent-deep)]"
            style={{ borderRadius: "var(--radius-xs)" }}
          >
            Koleksiyonu Keşfet
          </Link>
        </aside>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
        {label}
        {required && <span className="ml-1 text-[color:var(--color-ink)]">*</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={
          type === "password"
            ? "current-password"
            : name === "email"
            ? "email"
            : undefined
        }
        className="w-full border border-[color:var(--color-line)] bg-white px-4 py-3 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
        style={{ borderRadius: "var(--radius-xs)" }}
      />
    </label>
  );
}
