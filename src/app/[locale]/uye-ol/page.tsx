import { redirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getCustomerSession } from "@/lib/customer/auth";
import { registerCustomer } from "@/lib/customer/actions";

export const dynamic = "force-dynamic";

export default async function RegisterPage({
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
        <aside
          className="bg-iridescent-soft flex flex-col justify-between p-10"
          style={{ borderRadius: "var(--radius-md)" }}
        >
          <div>
            <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
              Mercan Üyeliği
            </p>
            <h2 className="font-[family-name:var(--font-bodoni)] mt-2 text-3xl text-[color:var(--color-ink)] md:text-4xl">
              Atölyenin yakın çevresine katılın.
            </h2>
            <ul className="font-[family-name:var(--font-italic)] mt-6 space-y-2 italic text-[color:var(--color-ink)]">
              <li>· Sipariş geçmişiniz tek ekranda</li>
              <li>· Kayıtlı adreslerle hızlı ödeme</li>
              <li>· Yeni koleksiyon öncelikli erişim</li>
              <li>· Doğum gününüze özel jest</li>
            </ul>
          </div>
          <p className="mt-8 text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
            Bilgileriniz KVKK kapsamında korunur
          </p>
        </aside>

        <div
          className="bg-white p-10 shadow-sm"
          style={{ borderRadius: "var(--radius-md)" }}
        >
          <h1 className="font-[family-name:var(--font-bodoni)] text-3xl text-[color:var(--color-ink)]">
            Üye Ol
          </h1>

          <form action={registerCustomer} className="mt-6 space-y-4">
            <input type="hidden" name="next" value={next ?? "/hesabim"} />
            <Field name="name" label="Ad Soyad" required autoComplete="name" />
            <Field
              name="email"
              type="email"
              label="E-posta"
              required
              autoComplete="email"
            />
            <Field
              name="phone"
              type="tel"
              label="Telefon"
              required
              autoComplete="tel"
              placeholder="+90 5__ ___ __ __"
            />
            <Field
              name="password"
              type="password"
              label="Şifre (en az 8 karakter)"
              required
              autoComplete="new-password"
            />

            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                name="kvkk"
                required
                className="mt-1 h-4 w-4 cursor-pointer accent-[color:var(--color-ink)]"
              />
              <span className="text-xs text-[color:var(--color-ink-muted)]">
                <Link
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  href={"/yasal/kvkk" as any}
                  className="text-[color:var(--color-ink)] underline"
                >
                  KVKK Aydınlatma Metni
                </Link>
                'ni okudum ve verilerimin işlenmesini onaylıyorum.
              </span>
            </label>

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
              Hesap Oluştur
            </button>
          </form>

          <p className="mt-6 text-sm text-[color:var(--color-ink-muted)]">
            Zaten üye misiniz?{" "}
            <Link
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              href={`/giris${next ? `?next=${encodeURIComponent(next)}` : ""}` as any}
              className="text-[color:var(--color-ink)] underline hover:text-[color:var(--color-accent-deep)]"
            >
              Giriş yapın
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  autoComplete,
  placeholder,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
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
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="w-full border border-[color:var(--color-line)] bg-white px-4 py-3 text-sm focus:border-[color:var(--color-ink)] focus:outline-none placeholder:text-[color:var(--color-ink-muted)]/50"
        style={{ borderRadius: "var(--radius-xs)" }}
      />
    </label>
  );
}
