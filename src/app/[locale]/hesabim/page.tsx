import { getCustomerSession } from "@/lib/customer/auth";
import { updateProfile, changePassword } from "@/lib/customer/actions";

export const dynamic = "force-dynamic";

export default async function AccountProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const session = (await getCustomerSession())!;
  const { ok, error } = await searchParams;

  return (
    <div className="space-y-8">
      {ok && (
        <div
          className="border border-[color:var(--color-accent)] bg-white px-4 py-3 text-xs"
          style={{ borderRadius: "var(--radius-xs)" }}
        >
          {ok === "sifre" ? "Şifreniz güncellendi." : "Profiliniz güncellendi."}
        </div>
      )}
      {error && (
        <div
          className="border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-700"
          style={{ borderRadius: "var(--radius-xs)" }}
        >
          {decodeURIComponent(error)}
        </div>
      )}

      <Card title="Kişisel Bilgiler">
        <form action={updateProfile} className="grid gap-4 md:grid-cols-2">
          <Field
            name="name"
            label="Ad Soyad"
            defaultValue={session.name}
            required
          />
          <Field
            name="phone"
            type="tel"
            label="Telefon"
            defaultValue={session.phone}
            required
          />
          <div className="md:col-span-2">
            <p className="mb-1.5 text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
              E-posta
            </p>
            <p className="tabular text-sm text-[color:var(--color-ink-muted)]">
              {session.email}{" "}
              <span className="text-[10px] tracking-[0.15em] uppercase">
                (değiştirilemez)
              </span>
            </p>
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="cursor-pointer bg-[color:var(--color-ink)] px-6 py-3 text-xs font-medium tracking-[0.25em] text-white uppercase transition-colors hover:bg-[color:var(--color-accent-deep)]"
              style={{ borderRadius: "var(--radius-xs)" }}
            >
              Bilgileri Kaydet
            </button>
          </div>
        </form>
      </Card>

      <Card title="Şifre Değiştir">
        <form action={changePassword} className="grid gap-4 md:grid-cols-2">
          <Field
            name="current"
            type="password"
            label="Mevcut Şifre"
            required
            autoComplete="current-password"
          />
          <Field
            name="next"
            type="password"
            label="Yeni Şifre"
            required
            autoComplete="new-password"
          />
          <div className="md:col-span-2">
            <button
              type="submit"
              className="cursor-pointer border border-[color:var(--color-ink)] bg-white px-6 py-3 text-xs font-medium tracking-[0.25em] uppercase transition-colors hover:bg-[color:var(--color-paper-warm)]"
              style={{ borderRadius: "var(--radius-xs)" }}
            >
              Şifreyi Güncelle
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className="bg-white p-7"
      style={{ borderRadius: "var(--radius-md)" }}
    >
      <h2 className="font-[family-name:var(--font-bodoni)] mb-5 text-xl text-[color:var(--color-ink)]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  defaultValue,
  autoComplete,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
  autoComplete?: string;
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
        defaultValue={defaultValue}
        autoComplete={autoComplete}
        className="w-full border border-[color:var(--color-line)] bg-white px-4 py-3 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
        style={{ borderRadius: "var(--radius-xs)" }}
      />
    </label>
  );
}
