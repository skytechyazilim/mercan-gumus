import Link from "next/link";
import { listAdminProducts } from "@/lib/admin/store";
import { DEMO_PRODUCTS } from "@/lib/demo-products";

export default async function AdminDashboardPage() {
  const admin = await listAdminProducts();
  const activeCount = admin.filter((p) => p.isActive).length;
  const totalCount = admin.length + DEMO_PRODUCTS.length;
  const recentAdmin = [...admin]
    .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
          Genel Bakış
        </p>
        <h1 className="font-[family-name:var(--font-bodoni)] mt-1 text-4xl text-[color:var(--color-ink)]">
          Merhaba, hoş geldiniz.
        </h1>
        <p className="mt-1 text-sm text-[color:var(--color-ink-muted)]">
          Atölyenin pano görünümü — günlük operasyonu tek ekrandan yönetin.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Toplam Ürün" value={String(totalCount)} hint={`${admin.length} özel + ${DEMO_PRODUCTS.length} demo`} />
        <Stat label="Aktif Ürün" value={String(activeCount + DEMO_PRODUCTS.length)} />
        <Stat label="Bugünkü Sipariş" value="0" hint="Sprint 5'te" />
        <Stat label="Stoğu Azalan" value="0" hint="Sprint 5'te" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div
          className="bg-white p-7 lg:col-span-2"
          style={{ borderRadius: "var(--radius-md)" }}
        >
          <div className="flex items-baseline justify-between">
            <h2 className="font-[family-name:var(--font-bodoni)] text-xl text-[color:var(--color-ink)]">
              Son Eklenenler
            </h2>
            <Link
              href="/admin/urunler"
              className="text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase hover:text-[color:var(--color-ink)]"
            >
              Tümü →
            </Link>
          </div>

          {recentAdmin.length === 0 ? (
            <div className="mt-6 rounded-sm border border-dashed border-[color:var(--color-line)] bg-[color:var(--color-paper-warm)] p-8 text-center">
              <p className="font-[family-name:var(--font-italic)] text-lg text-[color:var(--color-ink)] italic">
                Henüz özel ürün eklenmedi.
              </p>
              <p className="mt-1 text-xs text-[color:var(--color-ink-muted)]">
                Görüntülenenler demo verisidir. İlk ürününüzü ekleyin.
              </p>
              <Link
                href="/admin/urunler/yeni"
                className="mt-5 inline-block cursor-pointer bg-[color:var(--color-ink)] px-6 py-3 text-[10px] tracking-[0.25em] text-white uppercase hover:bg-[color:var(--color-accent-deep)]"
                style={{ borderRadius: "var(--radius-xs)" }}
              >
                Ürün Ekle
              </Link>
            </div>
          ) : (
            <ul className="mt-5 divide-y divide-[color:var(--color-line)]">
              {recentAdmin.map((p) => (
                <li key={p.id} className="flex items-center gap-4 py-3">
                  <div
                    className="aspect-square h-12 w-12 shrink-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${p.imageUrl})`,
                      borderRadius: "var(--radius-xs)",
                    }}
                  />
                  <div className="flex-1">
                    <p className="text-sm text-[color:var(--color-ink)]">{p.title.tr}</p>
                    <p className="text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
                      {p.category} · ₺{p.basePrice}
                    </p>
                  </div>
                  <Link
                    href={`/admin/urunler/${p.id}`}
                    className="text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase hover:text-[color:var(--color-ink)]"
                  >
                    Düzenle
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div
          className="bg-iridescent-soft p-7"
          style={{ borderRadius: "var(--radius-md)" }}
        >
          <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
            Hızlı İşlem
          </p>
          <h2 className="font-[family-name:var(--font-bodoni)] mt-1 text-2xl text-[color:var(--color-ink)]">
            Yeni Ürün Ekle
          </h2>
          <p className="font-[family-name:var(--font-italic)] mt-2 text-sm text-[color:var(--color-ink)] italic">
            Ekleyin — site anında güncellenir.
          </p>
          <Link
            href="/admin/urunler/yeni"
            className="mt-5 inline-block cursor-pointer bg-[color:var(--color-ink)] px-6 py-3 text-[10px] tracking-[0.25em] text-white uppercase hover:bg-[color:var(--color-accent-deep)]"
            style={{ borderRadius: "var(--radius-xs)" }}
          >
            Yeni Ürün
          </Link>
        </div>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div
      className="bg-white p-5"
      style={{ borderRadius: "var(--radius-md)" }}
    >
      <p className="text-[10px] tracking-[0.25em] text-[color:var(--color-ink-muted)] uppercase">
        {label}
      </p>
      <p className="font-[family-name:var(--font-bodoni)] mt-2 text-3xl text-[color:var(--color-ink)]">
        {value}
      </p>
      {hint && (
        <p className="mt-1 text-[10px] text-[color:var(--color-ink-muted)]">
          {hint}
        </p>
      )}
    </div>
  );
}
