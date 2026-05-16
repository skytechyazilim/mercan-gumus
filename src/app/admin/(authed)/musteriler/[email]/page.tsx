import { notFound } from "next/navigation";
import Link from "next/link";
import { getCustomer } from "@/lib/admin/customers";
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

export default async function CustomerDetailPage({
  params,
}: {
  params: Promise<{ email: string }>;
}) {
  const { email } = await params;
  const c = await getCustomer(decodeURIComponent(email));
  if (!c) notFound();

  return (
    <div className="space-y-6">
      <Link
        href="/admin/musteriler"
        className="inline-flex items-center gap-1 text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase hover:text-[color:var(--color-ink)]"
      >
        ← Müşteriler
      </Link>

      <div>
        <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
          Müşteri Profili
        </p>
        <h1 className="font-[family-name:var(--font-bodoni)] mt-1 text-3xl text-[color:var(--color-ink)] md:text-4xl">
          {c.name}
        </h1>
        <p className="mt-1 text-sm text-[color:var(--color-ink-muted)]">
          {c.email} · {c.phone}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Toplam Sipariş" value={String(c.ordersCount)} />
        <Stat label="Toplam Harcama" value={tlFmt(c.totalSpent)} />
        <Stat
          label="Ortalama Sepet"
          value={tlFmt(
            c.ordersCount > 0 ? c.totalSpent / c.ordersCount : 0
          )}
        />
      </div>

      <div
        className="bg-white p-6"
        style={{ borderRadius: "var(--radius-md)" }}
      >
        <h2 className="font-[family-name:var(--font-bodoni)] mb-4 text-xl text-[color:var(--color-ink)]">
          Sipariş Geçmişi
        </h2>
        <ul className="divide-y divide-[color:var(--color-line)]">
          {c.orders.map((o) => (
            <li
              key={o.id}
              className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
            >
              <div className="flex-1">
                <Link
                  href={`/admin/siparisler/${o.id}`}
                  className="font-medium text-[color:var(--color-ink)] hover:text-[color:var(--color-accent-deep)]"
                >
                  {o.id}
                </Link>
                <p className="text-[10px] tracking-[0.15em] text-[color:var(--color-ink-muted)] uppercase">
                  {dateFmt(o.createdAt)} · {o.items.length} kalem
                </p>
              </div>
              <StatusBadge status={o.status} />
              <p className="tabular w-28 text-right font-medium">
                {tlFmt(o.total)}
              </p>
              <Link
                href={`/admin/siparisler/${o.id}`}
                className="text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase hover:text-[color:var(--color-ink)]"
              >
                Aç →
              </Link>
            </li>
          ))}
        </ul>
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
