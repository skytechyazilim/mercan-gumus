import { getCustomerSession } from "@/lib/customer/auth";
import { saveAddress, removeAddress } from "@/lib/customer/actions";

export const dynamic = "force-dynamic";

export default async function MyAddressesPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const session = (await getCustomerSession())!;
  const { ok, error } = await searchParams;

  return (
    <div className="space-y-6">
      {ok && (
        <div
          className="border border-[color:var(--color-accent)] bg-white px-4 py-3 text-xs"
          style={{ borderRadius: "var(--radius-xs)" }}
        >
          {ok === "del" ? "Adres silindi." : "Adres kaydedildi."}
        </div>
      )}
      {error && (
        <div
          className="border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-700"
          style={{ borderRadius: "var(--radius-xs)" }}
        >
          Zorunlu alanlar eksik.
        </div>
      )}

      <h2 className="font-[family-name:var(--font-bodoni)] text-2xl text-[color:var(--color-ink)]">
        Kayıtlı Adresler ({session.addresses.length})
      </h2>

      {session.addresses.length > 0 && (
        <ul className="grid gap-4 md:grid-cols-2">
          {session.addresses.map((a) => (
            <li
              key={a.id}
              className="bg-white p-6"
              style={{ borderRadius: "var(--radius-md)" }}
            >
              <div className="flex items-baseline justify-between">
                <p className="font-medium text-[color:var(--color-ink)]">
                  {a.label}
                </p>
                {a.isDefault && (
                  <span className="text-[10px] tracking-[0.2em] text-[color:var(--color-accent-deep)] uppercase">
                    · Varsayılan
                  </span>
                )}
              </div>
              <div className="mt-3 space-y-1 text-sm text-[color:var(--color-ink)]">
                <p>{a.fullName}</p>
                <p className="text-[color:var(--color-ink-muted)]">{a.phone}</p>
                <p>{a.address}</p>
                <p className="text-[color:var(--color-ink-muted)]">
                  {a.district}, {a.city}
                  {a.postcode ? ` ${a.postcode}` : ""}
                </p>
              </div>
              <form action={removeAddress} className="mt-4">
                <input type="hidden" name="id" value={a.id} />
                <button
                  type="submit"
                  className="cursor-pointer text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase hover:text-red-600"
                >
                  Adresi Sil
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}

      <section
        className="bg-iridescent-soft p-6"
        style={{ borderRadius: "var(--radius-md)" }}
      >
        <h3 className="font-[family-name:var(--font-bodoni)] text-xl text-[color:var(--color-ink)]">
          Yeni Adres Ekle
        </h3>
        <form action={saveAddress} className="mt-4 grid gap-4 md:grid-cols-2">
          <Field name="label" label="Adres Etiketi" placeholder="Ev / İş / Hediye" />
          <Field
            name="fullName"
            label="Alıcı Ad Soyad"
            required
            defaultValue={session.name}
          />
          <Field
            name="phone"
            type="tel"
            label="Telefon"
            required
            defaultValue={session.phone}
          />
          <Field name="city" label="Şehir" required />
          <Field name="district" label="İlçe" required />
          <Field name="postcode" label="Posta Kodu" />
          <div className="md:col-span-2">
            <Field name="address" label="Açık Adres" required textarea />
          </div>
          <label className="flex cursor-pointer items-center gap-3 md:col-span-2">
            <input
              type="checkbox"
              name="isDefault"
              className="h-4 w-4 cursor-pointer accent-[color:var(--color-ink)]"
            />
            <span className="text-sm text-[color:var(--color-ink)]">
              Bu adresi varsayılan yap
            </span>
          </label>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="cursor-pointer bg-[color:var(--color-ink)] px-6 py-3 text-xs font-medium tracking-[0.25em] text-white uppercase transition-colors hover:bg-[color:var(--color-accent-deep)]"
              style={{ borderRadius: "var(--radius-xs)" }}
            >
              Adresi Kaydet
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  defaultValue,
  placeholder,
  textarea,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
  placeholder?: string;
  textarea?: boolean;
}) {
  const cls =
    "w-full border border-[color:var(--color-line)] bg-white px-4 py-3 text-sm focus:border-[color:var(--color-ink)] focus:outline-none placeholder:text-[color:var(--color-ink-muted)]/50";
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
        {label}
        {required && <span className="ml-1 text-[color:var(--color-ink)]">*</span>}
      </span>
      {textarea ? (
        <textarea
          name={name}
          required={required}
          defaultValue={defaultValue}
          placeholder={placeholder}
          rows={2}
          className={cls}
          style={{ borderRadius: "var(--radius-xs)" }}
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          defaultValue={defaultValue}
          placeholder={placeholder}
          className={cls}
          style={{ borderRadius: "var(--radius-xs)" }}
        />
      )}
    </label>
  );
}
