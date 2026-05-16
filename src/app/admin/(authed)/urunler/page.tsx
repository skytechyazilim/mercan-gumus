import Link from "next/link";
import { listAdminProducts } from "@/lib/admin/store";
import { DEMO_PRODUCTS } from "@/lib/demo-products";
import { getCategoryName } from "@/lib/categories";
import { removeProduct } from "@/lib/admin/actions";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; q?: string }>;
}) {
  const { ok, q } = await searchParams;
  const admin = await listAdminProducts();
  const demoView = DEMO_PRODUCTS.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title.tr,
    category: p.category,
    basePrice: p.basePrice,
    imageUrl: p.imageUrl,
    isActive: true,
    isDemo: true,
    stock: 99,
  }));
  const adminView = admin.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title.tr,
    category: p.category,
    basePrice: p.basePrice,
    imageUrl: p.imageUrl,
    isActive: p.isActive,
    isDemo: false,
    stock: p.stock,
  }));
  let rows = [...adminView, ...demoView];
  const query = (q ?? "").toLowerCase();
  if (query) {
    rows = rows.filter(
      (r) => r.title.toLowerCase().includes(query) || r.category.includes(query)
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
            Katalog · {rows.length} ürün
          </p>
          <h1 className="font-[family-name:var(--font-bodoni)] mt-1 text-3xl text-[color:var(--color-ink)] md:text-4xl">
            Ürünler
          </h1>
        </div>
        <div className="flex gap-2">
          <form action="/admin/urunler" method="get" className="flex">
            <input
              name="q"
              defaultValue={q ?? ""}
              placeholder="Ara..."
              className="w-48 border border-[color:var(--color-line)] bg-white px-3 py-2 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
              style={{ borderRadius: "var(--radius-xs) 0 0 var(--radius-xs)" }}
            />
            <button
              type="submit"
              className="cursor-pointer border border-l-0 border-[color:var(--color-line)] bg-white px-3 text-xs"
              style={{ borderRadius: "0 var(--radius-xs) var(--radius-xs) 0" }}
            >
              Ara
            </button>
          </form>
          <Link
            href="/admin/urunler/yeni"
            className="flex cursor-pointer items-center gap-1.5 bg-[color:var(--color-ink)] px-5 py-2 text-xs font-medium tracking-[0.2em] text-white uppercase transition-colors hover:bg-[color:var(--color-accent-deep)]"
            style={{ borderRadius: "var(--radius-xs)" }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M6 1.5v9M1.5 6h9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            Yeni Ürün
          </Link>
        </div>
      </div>

      {ok && (
        <div
          className="border border-[color:var(--color-accent)] bg-white px-4 py-3 text-xs text-[color:var(--color-ink)]"
          style={{ borderRadius: "var(--radius-xs)" }}
        >
          {ok === "del"
            ? "Ürün başarıyla silindi."
            : "Ürün başarıyla kaydedildi — site güncellendi."}
        </div>
      )}

      <div
        className="overflow-hidden bg-white"
        style={{ borderRadius: "var(--radius-md)" }}
      >
        <table className="w-full text-sm">
          <thead className="bg-[color:var(--color-paper-warm)] text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
            <tr>
              <th className="px-5 py-3 text-left">Ürün</th>
              <th className="px-5 py-3 text-left">Kategori</th>
              <th className="px-5 py-3 text-right">Fiyat</th>
              <th className="px-5 py-3 text-right">Stok</th>
              <th className="px-5 py-3 text-left">Durum</th>
              <th className="px-5 py-3 text-right">Aksiyon</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[color:var(--color-line)]">
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-[color:var(--color-ink-muted)]">
                  Eşleşen ürün bulunamadı.
                </td>
              </tr>
            )}
            {rows.map((r) => (
              <tr key={r.id} className="hover:bg-[color:var(--color-paper-warm)]/50">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="aspect-square h-12 w-12 shrink-0 bg-cover bg-center"
                      style={{
                        backgroundImage: `url(${r.imageUrl})`,
                        borderRadius: "var(--radius-xs)",
                      }}
                    />
                    <div>
                      <p className="text-[color:var(--color-ink)]">{r.title}</p>
                      <p className="text-[10px] text-[color:var(--color-ink-muted)]">/{r.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-[color:var(--color-ink-muted)]">
                  {getCategoryName(r.category, "tr")}
                </td>
                <td className="tabular px-5 py-3 text-right">
                  ₺{r.basePrice.toLocaleString("tr-TR")}
                </td>
                <td className="tabular px-5 py-3 text-right text-[color:var(--color-ink-muted)]">
                  {r.stock}
                </td>
                <td className="px-5 py-3">
                  {r.isDemo ? (
                    <span
                      className="inline-block bg-[color:var(--color-iris-blue)]/40 px-2 py-0.5 text-[9px] tracking-[0.2em] uppercase"
                      style={{ borderRadius: "var(--radius-xs)" }}
                    >
                      Demo
                    </span>
                  ) : r.isActive ? (
                    <span
                      className="inline-block bg-[color:var(--color-iris-mint)] px-2 py-0.5 text-[9px] tracking-[0.2em] uppercase"
                      style={{ borderRadius: "var(--radius-xs)" }}
                    >
                      Aktif
                    </span>
                  ) : (
                    <span
                      className="inline-block bg-[color:var(--color-silver-200)] px-2 py-0.5 text-[9px] tracking-[0.2em] uppercase"
                      style={{ borderRadius: "var(--radius-xs)" }}
                    >
                      Pasif
                    </span>
                  )}
                </td>
                <td className="px-5 py-3 text-right">
                  {r.isDemo ? (
                    <span className="text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)]/60 uppercase">
                      Salt-okunur
                    </span>
                  ) : (
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href={`/admin/urunler/${r.id}`}
                        className="text-[10px] tracking-[0.2em] text-[color:var(--color-ink)] uppercase hover:text-[color:var(--color-accent-deep)]"
                      >
                        Düzenle
                      </Link>
                      <form action={removeProduct}>
                        <input type="hidden" name="id" value={r.id} />
                        <button
                          type="submit"
                          className="cursor-pointer text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase hover:text-red-600"
                        >
                          Sil
                        </button>
                      </form>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
        Demo ürünler hard-coded seed verisidir — sadece tasarım örneği olarak gösterilir. Düzenleme için yeni ürün oluşturun.
      </p>
    </div>
  );
}
