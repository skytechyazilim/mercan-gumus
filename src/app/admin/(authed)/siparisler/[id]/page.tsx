import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getOrder,
  ALLOWED_TRANSITIONS,
  ORDER_STATUS_LABEL,
  type OrderStatus,
} from "@/lib/admin/orders-store";
import { StatusBadge } from "@/components/admin/status-badge";
import { changeOrderStatus } from "@/lib/admin/actions";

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
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

const PAYMENT_LABEL: Record<string, string> = {
  whatsapp: "WhatsApp Onay",
  transfer: "Banka Havalesi",
  card: "Kredi Kartı",
};

export default async function OrderDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const { id } = await params;
  const { ok, error } = await searchParams;
  const order = await getOrder(id);
  if (!order) notFound();

  const allowed = ALLOWED_TRANSITIONS[order.status];

  return (
    <div className="space-y-6">
      <Link
        href="/admin/siparisler"
        className="inline-flex items-center gap-1 text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase hover:text-[color:var(--color-ink)]"
      >
        ← Siparişler
      </Link>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
            Sipariş Detayı
          </p>
          <h1 className="font-[family-name:var(--font-bodoni)] mt-1 text-3xl text-[color:var(--color-ink)] md:text-4xl">
            {order.id}
          </h1>
          <p className="mt-1 text-sm text-[color:var(--color-ink-muted)]">
            {dateFmt(order.createdAt)}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      {ok && (
        <div
          className="border border-[color:var(--color-accent)] bg-white px-4 py-3 text-xs"
          style={{ borderRadius: "var(--radius-xs)" }}
        >
          Durum güncellendi.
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

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Sol — kalemler + timeline */}
        <div className="space-y-6">
          <Card title={`Kalemler (${order.items.length})`}>
            <ul className="divide-y divide-[color:var(--color-line)]">
              {order.items.map((it, i) => (
                <li
                  key={`${it.productId}-${i}`}
                  className="flex gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div
                    className="relative aspect-square h-16 w-16 shrink-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${it.imageUrl})`,
                      borderRadius: "var(--radius-xs)",
                    }}
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-sm font-medium text-[color:var(--color-ink)]">
                        {it.title}
                      </p>
                      <p className="text-[10px] tracking-[0.15em] text-[color:var(--color-ink-muted)] uppercase">
                        {it.size ? `Ölçü ${it.size} · ` : ""}Adet {it.qty}
                      </p>
                    </div>
                  </div>
                  <p className="tabular self-center font-medium">
                    {tlFmt(it.unitPrice * it.qty)}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-[color:var(--color-line)] pt-4">
              <Row label="Ara toplam" value={tlFmt(order.subtotal)} />
              <Row
                label="Kargo"
                value={
                  order.shipping === 0 ? (
                    <span className="font-[family-name:var(--font-italic)] italic text-[color:var(--color-accent-deep)]">
                      Ücretsiz
                    </span>
                  ) : (
                    tlFmt(order.shipping)
                  )
                }
              />
              <div className="mt-3 flex items-baseline justify-between border-t border-[color:var(--color-line)] pt-3">
                <span className="text-xs tracking-[0.2em] uppercase">
                  Toplam
                </span>
                <span className="tabular font-[family-name:var(--font-bodoni)] text-2xl">
                  {tlFmt(order.total)}
                </span>
              </div>
            </div>
          </Card>

          <Card title="Zaman Çizelgesi">
            <ol className="relative space-y-5 border-l border-[color:var(--color-line)] pl-6">
              {order.statusHistory.map((h, i) => (
                <li key={i} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[27px] mt-1 h-2.5 w-2.5 rounded-full bg-[color:var(--color-ink)]"
                  />
                  <div className="flex items-baseline gap-3">
                    <StatusBadge status={h.status} />
                    <p className="text-[10px] tracking-[0.15em] text-[color:var(--color-ink-muted)] uppercase">
                      {dateFmt(h.at)}
                    </p>
                  </div>
                  {h.note && (
                    <p className="mt-1 text-xs text-[color:var(--color-ink-muted)]">
                      {h.note}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </Card>

          {allowed.length > 0 && (
            <Card title="Durum Güncelle">
              <p className="mb-4 text-xs text-[color:var(--color-ink-muted)]">
                Mevcut durum:{" "}
                <strong>{ORDER_STATUS_LABEL[order.status]}</strong>. Bir sonraki
                adımı seçin.
              </p>
              <form action={changeOrderStatus} className="space-y-3">
                <input type="hidden" name="id" value={order.id} />
                <div className="flex flex-wrap gap-2">
                  {allowed.map((s) => (
                    <button
                      key={s}
                      type="submit"
                      name="status"
                      value={s}
                      className={`cursor-pointer border px-4 py-2 text-xs font-medium tracking-[0.15em] uppercase transition-colors ${
                        s === "CANCELED"
                          ? "border-red-200 bg-white text-red-700 hover:border-red-400 hover:bg-red-50"
                          : "border-[color:var(--color-ink)] bg-[color:var(--color-ink)] text-white hover:bg-[color:var(--color-accent-deep)]"
                      }`}
                      style={{ borderRadius: "var(--radius-xs)" }}
                    >
                      → {ORDER_STATUS_LABEL[s as OrderStatus]}
                    </button>
                  ))}
                </div>
                <input
                  name="note"
                  placeholder="Not (opsiyonel — kargo takip no, sebep...)"
                  className="w-full border border-[color:var(--color-line)] bg-white px-3 py-2 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
                  style={{ borderRadius: "var(--radius-xs)" }}
                />
              </form>
            </Card>
          )}
        </div>

        {/* Sağ — müşteri + ödeme + kargo */}
        <aside className="space-y-4">
          <Card title="Müşteri">
            <div className="space-y-1.5 text-sm">
              <p className="font-medium text-[color:var(--color-ink)]">
                {order.customer.name}
              </p>
              <p className="text-[color:var(--color-ink-muted)]">
                {order.customer.email}
              </p>
              <p className="text-[color:var(--color-ink-muted)]">
                {order.customer.phone}
              </p>
              <Link
                href={`/admin/musteriler/${encodeURIComponent(
                  order.customer.email
                )}`}
                className="mt-3 inline-block text-[10px] tracking-[0.2em] text-[color:var(--color-ink)] uppercase hover:text-[color:var(--color-accent-deep)]"
              >
                Müşteri Geçmişi →
              </Link>
            </div>
          </Card>

          <Card title="Teslimat">
            <div className="space-y-1 text-sm text-[color:var(--color-ink)]">
              <p>{order.customer.address}</p>
              <p>
                {order.customer.district}, {order.customer.city}
                {order.customer.postcode ? ` ${order.customer.postcode}` : ""}
              </p>
              {order.customer.note && (
                <p className="mt-3 border-l-2 border-[color:var(--color-accent)] bg-[color:var(--color-paper-warm)] p-3 text-xs italic">
                  {order.customer.note}
                </p>
              )}
            </div>
          </Card>

          <Card title="Ödeme">
            <p className="text-sm">
              {PAYMENT_LABEL[order.paymentMethod] ?? order.paymentMethod}
            </p>
          </Card>
        </aside>
      </div>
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
      className="bg-white p-6"
      style={{ borderRadius: "var(--radius-md)" }}
    >
      <h2 className="font-[family-name:var(--font-bodoni)] mb-3 text-lg text-[color:var(--color-ink)]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between py-1 text-sm">
      <span className="text-[color:var(--color-ink-muted)]">{label}</span>
      <span className="tabular">{value}</span>
    </div>
  );
}
