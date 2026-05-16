import { getCustomerSession } from "@/lib/customer/auth";
import { listOrders, ORDER_STATUS_LABEL } from "@/lib/admin/orders-store";
import { Link } from "@/i18n/navigation";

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
  }).format(new Date(iso));
}

export default async function MyOrdersPage() {
  const session = (await getCustomerSession())!;
  const all = await listOrders();
  const mine = all
    .filter((o) => o.customer.email.toLowerCase() === session.email.toLowerCase())
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));

  if (mine.length === 0) {
    return (
      <section
        className="bg-white p-10 text-center"
        style={{ borderRadius: "var(--radius-md)" }}
      >
        <div
          className="bg-pearl mx-auto h-20 w-20 rounded-full opacity-60"
          aria-hidden
        />
        <h2 className="font-[family-name:var(--font-italic)] mt-6 text-2xl italic text-[color:var(--color-ink)]">
          Henüz bir siparişiniz yok.
        </h2>
        <p className="mt-2 text-sm text-[color:var(--color-ink-muted)]">
          Atölyemizde sizin için hazırlanacak ilk parça bizi heyecanlandırır.
        </p>
        <Link
          href="/kategori/kadin"
          className="mt-8 inline-block cursor-pointer bg-[color:var(--color-ink)] px-8 py-3 text-xs tracking-[0.25em] text-white uppercase transition-colors hover:bg-[color:var(--color-accent-deep)]"
          style={{ borderRadius: "var(--radius-xs)" }}
        >
          Koleksiyonu Keşfet
        </Link>
      </section>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="font-[family-name:var(--font-bodoni)] text-2xl text-[color:var(--color-ink)]">
        Sipariş Geçmişi ({mine.length})
      </h2>

      <ul className="space-y-4">
        {mine.map((o) => (
          <li
            key={o.id}
            className="bg-white p-6"
            style={{ borderRadius: "var(--radius-md)" }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[color:var(--color-line)] pb-4">
              <div>
                <p className="font-medium text-[color:var(--color-ink)]">
                  {o.id}
                </p>
                <p className="text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
                  {dateFmt(o.createdAt)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className="bg-[color:var(--color-paper-warm)] px-2.5 py-1 text-[10px] font-medium tracking-[0.15em] uppercase"
                  style={{ borderRadius: "var(--radius-xs)" }}
                >
                  {ORDER_STATUS_LABEL[o.status]}
                </span>
                <span className="tabular font-[family-name:var(--font-bodoni)] text-xl">
                  {tlFmt(o.total)}
                </span>
              </div>
            </div>

            <ul className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {o.items.slice(0, 3).map((it, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div
                    className="aspect-square h-12 w-12 shrink-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${it.imageUrl})`,
                      borderRadius: "var(--radius-xs)",
                    }}
                  />
                  <div className="text-xs">
                    <p className="line-clamp-1 text-[color:var(--color-ink)]">
                      {it.title}
                    </p>
                    <p className="text-[color:var(--color-ink-muted)]">
                      Adet {it.qty}
                    </p>
                  </div>
                </li>
              ))}
              {o.items.length > 3 && (
                <li className="flex items-center text-xs text-[color:var(--color-ink-muted)]">
                  +{o.items.length - 3} parça daha
                </li>
              )}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
