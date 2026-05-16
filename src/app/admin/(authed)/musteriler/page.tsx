import Link from "next/link";
import { listCustomers } from "@/lib/admin/customers";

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
  }).format(new Date(iso));
}

export default async function AdminCustomersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  let customers = await listCustomers();
  if (q) {
    const lq = q.toLowerCase();
    customers = customers.filter(
      (c) =>
        c.name.toLowerCase().includes(lq) ||
        c.email.toLowerCase().includes(lq) ||
        c.phone.toLowerCase().includes(lq)
    );
  }

  const totalRevenue = customers.reduce((s, c) => s + c.totalSpent, 0);
  const avgOrder = customers.length > 0
    ? totalRevenue / customers.reduce((s, c) => s + c.ordersCount, 0)
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
            CRM · {customers.length} müşteri
          </p>
          <h1 className="font-[family-name:var(--font-bodoni)] mt-1 text-3xl text-[color:var(--color-ink)] md:text-4xl">
            Müşteriler
          </h1>
        </div>
        <form action="/admin/musteriler" method="get" className="flex">
          <input
            name="q"
            defaultValue={q ?? ""}
            placeholder="Ad / e-posta / telefon ara"
            className="w-64 border border-[color:var(--color-line)] bg-white px-3 py-2 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
            style={{ borderRadius: "var(--radius-xs) 0 0 var(--radius-xs)" }}
          />
          <button
            type="submit"
            className="cursor-pointer border border-l-0 border-[color:var(--color-line)] bg-white px-4 text-xs"
            style={{ borderRadius: "0 var(--radius-xs) var(--radius-xs) 0" }}
          >
            Ara
          </button>
        </form>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Toplam Müşteri" value={String(customers.length)} />
        <Stat label="Toplam Ciro" value={tlFmt(totalRevenue)} />
        <Stat
          label="Ortalama Sipariş"
          value={avgOrder > 0 ? tlFmt(avgOrder) : "—"}
        />
      </div>

      <div
        className="overflow-hidden bg-white"
        style={{ borderRadius: "var(--radius-md)" }}
      >
        <table className="w-full text-sm">
          <thead className="bg-[color:var(--color-paper-warm)] text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
            <tr>
              <th className="px-5 py-3 text-left">Müşteri</th>
              <th className="px-5 py-3 text-left">Şehir</th>
              <th className="px-5 py-3 text-right">Sipariş</th>
              <th className="px-5 py-3 text-right">Toplam Harcama</th>
              <th className="px-5 py-3 text-left">Son Sipariş</th>
              <th className="px-5 py-3 text-right">Aksiyon</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[color:var(--color-line)]">
            {customers.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-[color:var(--color-ink-muted)]">
                  Eşleşen müşteri bulunamadı.
                </td>
              </tr>
            )}
            {customers.map((c) => (
              <tr
                key={c.email}
                className="hover:bg-[color:var(--color-paper-warm)]/50"
              >
                <td className="px-5 py-4">
                  <p className="font-medium text-[color:var(--color-ink)]">
                    {c.name}
                  </p>
                  <p className="text-[10px] text-[color:var(--color-ink-muted)]">
                    {c.email} · {c.phone}
                  </p>
                </td>
                <td className="px-5 py-4 text-[color:var(--color-ink-muted)]">
                  {c.city}
                </td>
                <td className="tabular px-5 py-4 text-right">
                  {c.ordersCount}
                </td>
                <td className="tabular px-5 py-4 text-right font-medium">
                  {tlFmt(c.totalSpent)}
                </td>
                <td className="px-5 py-4 text-[color:var(--color-ink-muted)]">
                  {dateFmt(c.lastOrderAt)}
                </td>
                <td className="px-5 py-4 text-right">
                  <Link
                    href={`/admin/musteriler/${encodeURIComponent(c.email)}`}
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

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white p-5" style={{ borderRadius: "var(--radius-md)" }}>
      <p className="text-[10px] tracking-[0.25em] text-[color:var(--color-ink-muted)] uppercase">
        {label}
      </p>
      <p className="font-[family-name:var(--font-bodoni)] mt-1 text-2xl text-[color:var(--color-ink)]">
        {value}
      </p>
    </div>
  );
}
