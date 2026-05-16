import Link from "next/link";
import {
  listOrders,
  ORDER_STATUSES,
  ORDER_STATUS_LABEL,
} from "@/lib/admin/orders-store";
import { StatusBadge } from "@/components/admin/status-badge";

export const dynamic = "force-dynamic";

function tlFmt(n: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    minimumFractionDigits: 2,
  }).format(n);
}

function dateFmt(iso: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  const { status, q } = await searchParams;
  let orders = await listOrders();

  if (status && ORDER_STATUSES.includes(status as never)) {
    orders = orders.filter((o) => o.status === status);
  }
  if (q) {
    const lq = q.toLowerCase();
    orders = orders.filter(
      (o) =>
        o.id.toLowerCase().includes(lq) ||
        o.customer.name.toLowerCase().includes(lq) ||
        o.customer.email.toLowerCase().includes(lq)
    );
  }

  // Yeni sipariş üstte
  orders.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));

  const counts: Record<string, number> = {};
  const all = await listOrders();
  for (const o of all) counts[o.status] = (counts[o.status] ?? 0) + 1;
  counts["ALL"] = all.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
            Operasyon · {orders.length} sipariş
          </p>
          <h1 className="font-[family-name:var(--font-bodoni)] mt-1 text-3xl text-[color:var(--color-ink)] md:text-4xl">
            Siparişler
          </h1>
        </div>
        <form action="/admin/siparisler" method="get" className="flex">
          <input
            name="q"
            defaultValue={q ?? ""}
            placeholder="Sipariş no / müşteri ara"
            className="w-64 border border-[color:var(--color-line)] bg-white px-3 py-2 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
            style={{ borderRadius: "var(--radius-xs) 0 0 var(--radius-xs)" }}
          />
          {status && <input type="hidden" name="status" value={status} />}
          <button
            type="submit"
            className="cursor-pointer border border-l-0 border-[color:var(--color-line)] bg-white px-4 text-xs"
            style={{ borderRadius: "0 var(--radius-xs) var(--radius-xs) 0" }}
          >
            Ara
          </button>
        </form>
      </div>

      {/* Durum filtre chip'leri */}
      <div className="flex flex-wrap gap-2">
        <FilterChip
          label="Tümü"
          count={counts.ALL ?? 0}
          href={q ? `/admin/siparisler?q=${q}` : "/admin/siparisler"}
          active={!status}
        />
        {ORDER_STATUSES.map((s) => (
          <FilterChip
            key={s}
            label={ORDER_STATUS_LABEL[s]}
            count={counts[s] ?? 0}
            href={
              q
                ? `/admin/siparisler?status=${s}&q=${q}`
                : `/admin/siparisler?status=${s}`
            }
            active={status === s}
          />
        ))}
      </div>

      <div
        className="overflow-hidden bg-white"
        style={{ borderRadius: "var(--radius-md)" }}
      >
        <table className="w-full text-sm">
          <thead className="bg-[color:var(--color-paper-warm)] text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
            <tr>
              <th className="px-5 py-3 text-left">Sipariş</th>
              <th className="px-5 py-3 text-left">Müşteri</th>
              <th className="px-5 py-3 text-right">Toplam</th>
              <th className="px-5 py-3 text-left">Durum</th>
              <th className="px-5 py-3 text-left">Tarih</th>
              <th className="px-5 py-3 text-right">Aksiyon</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[color:var(--color-line)]">
            {orders.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-12 text-center text-[color:var(--color-ink-muted)]"
                >
                  Bu kriterlere uyan sipariş yok.
                </td>
              </tr>
            )}
            {orders.map((o) => (
              <tr
                key={o.id}
                className="hover:bg-[color:var(--color-paper-warm)]/50"
              >
                <td className="px-5 py-4">
                  <Link
                    href={`/admin/siparisler/${o.id}`}
                    className="font-medium text-[color:var(--color-ink)] hover:text-[color:var(--color-accent-deep)]"
                  >
                    {o.id}
                  </Link>
                  <p className="text-[10px] text-[color:var(--color-ink-muted)]">
                    {o.items.reduce((s, i) => s + i.qty, 0)} parça
                  </p>
                </td>
                <td className="px-5 py-4">
                  <p className="text-[color:var(--color-ink)]">{o.customer.name}</p>
                  <p className="text-[10px] text-[color:var(--color-ink-muted)]">
                    {o.customer.email}
                  </p>
                </td>
                <td className="tabular px-5 py-4 text-right font-medium">
                  {tlFmt(o.total)}
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status={o.status} />
                </td>
                <td className="px-5 py-4 text-[color:var(--color-ink-muted)]">
                  {dateFmt(o.createdAt)}
                </td>
                <td className="px-5 py-4 text-right">
                  <Link
                    href={`/admin/siparisler/${o.id}`}
                    className="text-[10px] tracking-[0.2em] text-[color:var(--color-ink)] uppercase hover:text-[color:var(--color-accent-deep)]"
                  >
                    Detay →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function FilterChip({
  label,
  count,
  href,
  active,
}: {
  label: string;
  count: number;
  href: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 border px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase transition-colors ${
        active
          ? "border-[color:var(--color-ink)] bg-[color:var(--color-ink)] text-white"
          : "border-[color:var(--color-line)] bg-white text-[color:var(--color-ink)] hover:border-[color:var(--color-ink)]"
      }`}
      style={{ borderRadius: "var(--radius-full)" }}
    >
      {label}
      <span
        className={`tabular ${
          active
            ? "text-white/70"
            : "text-[color:var(--color-ink-muted)]"
        }`}
      >
        {count}
      </span>
    </Link>
  );
}
