import { ROOT_CATEGORIES, SUB_CATEGORIES } from "@/lib/categories";
import { listAdminCategories } from "@/lib/admin/categories-store";
import { saveCategory, removeCategory } from "@/lib/admin/actions";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const { ok, error } = await searchParams;
  const admin = await listAdminCategories();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
          Katalog
        </p>
        <h1 className="font-[family-name:var(--font-bodoni)] mt-1 text-3xl text-[color:var(--color-ink)] md:text-4xl">
          Kategoriler
        </h1>
        <p className="mt-1 text-sm text-[color:var(--color-ink-muted)]">
          Üst kategoriler sabit (Kadın / Erkek / Koleksiyonlar). Alt kategori
          ekleyebilir, kendi eklediklerinizi düzenleyebilirsiniz.
        </p>
      </div>

      {ok && (
        <div
          className="border border-[color:var(--color-accent)] bg-white px-4 py-3 text-xs"
          style={{ borderRadius: "var(--radius-xs)" }}
        >
          {ok === "del" ? "Kategori silindi." : "Kategori kaydedildi."}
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

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Liste */}
        <div className="space-y-6">
          {ROOT_CATEGORIES.map((root) => {
            const seedSubs = SUB_CATEGORIES.filter((s) => s.parent === root.slug);
            const adminSubs = admin.filter((c) => c.parent === root.slug);
            return (
              <section
                key={root.slug}
                className="bg-white p-6"
                style={{ borderRadius: "var(--radius-md)" }}
              >
                <div className="flex items-baseline justify-between border-b border-[color:var(--color-line)] pb-4">
                  <h2 className="font-[family-name:var(--font-bodoni)] text-xl text-[color:var(--color-ink)]">
                    {root.name.tr}
                  </h2>
                  <span className="text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
                    /{root.slug}
                  </span>
                </div>
                <ul className="divide-y divide-[color:var(--color-line)]">
                  {seedSubs.map((s) => (
                    <li
                      key={s.slug}
                      className="flex items-center justify-between py-3"
                    >
                      <div>
                        <p className="text-sm text-[color:var(--color-ink)]">
                          {s.name.tr}{" "}
                          <span className="text-[color:var(--color-ink-muted)]">
                            · {s.name.en}
                          </span>
                        </p>
                        <p className="text-[10px] text-[color:var(--color-ink-muted)]">
                          /kategori/{s.slug}
                        </p>
                      </div>
                      <span
                        className="bg-[color:var(--color-iris-blue)]/40 px-2 py-0.5 text-[9px] tracking-[0.2em] uppercase"
                        style={{ borderRadius: "var(--radius-xs)" }}
                      >
                        Seed
                      </span>
                    </li>
                  ))}
                  {adminSubs.map((s) => (
                    <li
                      key={s.id}
                      className="flex items-center justify-between py-3"
                    >
                      <div>
                        <p className="text-sm text-[color:var(--color-ink)]">
                          {s.name.tr}{" "}
                          <span className="text-[color:var(--color-ink-muted)]">
                            · {s.name.en}
                          </span>
                        </p>
                        <p className="text-[10px] text-[color:var(--color-ink-muted)]">
                          /kategori/{s.slug}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className="bg-[color:var(--color-iris-mint)]/70 px-2 py-0.5 text-[9px] tracking-[0.2em] uppercase"
                          style={{ borderRadius: "var(--radius-xs)" }}
                        >
                          Özel
                        </span>
                        <form action={removeCategory}>
                          <input type="hidden" name="id" value={s.id} />
                          <button
                            type="submit"
                            className="cursor-pointer text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase hover:text-red-600"
                          >
                            Sil
                          </button>
                        </form>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        {/* Ekle formu */}
        <aside className="h-fit lg:sticky lg:top-6">
          <div
            className="bg-iridescent-soft p-6"
            style={{ borderRadius: "var(--radius-md)" }}
          >
            <p className="text-[10px] tracking-[0.25em] text-[color:var(--color-ink-muted)] uppercase">
              Yeni Alt Kategori
            </p>
            <h2 className="font-[family-name:var(--font-bodoni)] mt-1 text-2xl text-[color:var(--color-ink)]">
              Ekle
            </h2>

            <form action={saveCategory} className="mt-5 space-y-3">
              <label className="block">
                <span className="mb-1 block text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
                  Üst Kategori
                </span>
                <select
                  name="parent"
                  required
                  defaultValue=""
                  className="w-full border border-[color:var(--color-line)] bg-white px-3 py-2 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
                  style={{ borderRadius: "var(--radius-xs)" }}
                >
                  <option value="" disabled>
                    Seçiniz
                  </option>
                  {ROOT_CATEGORIES.map((r) => (
                    <option key={r.slug} value={r.slug}>
                      {r.name.tr}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1 block text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
                  Adı (TR)
                </span>
                <input
                  name="nameTr"
                  required
                  className="w-full border border-[color:var(--color-line)] bg-white px-3 py-2 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
                  style={{ borderRadius: "var(--radius-xs)" }}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
                  Adı (EN)
                </span>
                <input
                  name="nameEn"
                  className="w-full border border-[color:var(--color-line)] bg-white px-3 py-2 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
                  style={{ borderRadius: "var(--radius-xs)" }}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
                  Slug (boş bırakırsanız üretilir)
                </span>
                <input
                  name="slug"
                  placeholder="ornek-slug"
                  className="w-full border border-[color:var(--color-line)] bg-white px-3 py-2 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
                  style={{ borderRadius: "var(--radius-xs)" }}
                />
              </label>

              <button
                type="submit"
                className="w-full cursor-pointer bg-[color:var(--color-ink)] px-6 py-3 text-xs font-medium tracking-[0.25em] text-white uppercase transition-colors hover:bg-[color:var(--color-accent-deep)]"
                style={{ borderRadius: "var(--radius-xs)" }}
              >
                Kategori Ekle
              </button>
            </form>
          </div>
        </aside>
      </div>
    </div>
  );
}
