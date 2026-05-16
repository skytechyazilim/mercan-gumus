import { listProviderSettings } from "@/lib/payments/provider-settings";
import { toggleProvider } from "@/lib/admin/actions";

export const dynamic = "force-dynamic";

export default async function AdminPaymentsPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string }>;
}) {
  const { ok } = await searchParams;
  const providers = await listProviderSettings();
  const banks = providers.filter((p) => p.key !== "mock");
  const mock = providers.find((p) => p.key === "mock");
  const activeCount = banks.filter((b) => b.enabled).length;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
          Finans · {activeCount}/{banks.length} banka aktif
        </p>
        <h1 className="font-[family-name:var(--font-bodoni)] mt-1 text-3xl text-[color:var(--color-ink)] md:text-4xl">
          Ödeme Sağlayıcıları
        </h1>
        <p className="mt-1 text-sm text-[color:var(--color-ink-muted)] max-w-2xl">
          Kart ödemesi sırasında BIN'e (kartın ilk 6 hanesi) göre uygun bankaya
          yönlendirme yapılır. Bir banka aktifse onun POS adapter'ı, değilse
          komisyon avantajlı bir yedek banka veya mock kullanılır.
        </p>
      </div>

      {ok && (
        <div
          className="border border-[color:var(--color-accent)] bg-white px-4 py-3 text-xs"
          style={{ borderRadius: "var(--radius-xs)" }}
        >
          Sağlayıcı ayarları güncellendi.
        </div>
      )}

      <div
        className="overflow-hidden bg-white"
        style={{ borderRadius: "var(--radius-md)" }}
      >
        <table className="w-full text-sm">
          <thead className="bg-[color:var(--color-paper-warm)] text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
            <tr>
              <th className="px-5 py-3 text-left">Banka</th>
              <th className="px-5 py-3 text-left">BIN Aralıkları</th>
              <th className="px-5 py-3 text-right">Komisyon</th>
              <th className="px-5 py-3 text-left">Mod</th>
              <th className="px-5 py-3 text-right">Durum</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[color:var(--color-line)]">
            {banks.map((b) => (
              <tr key={b.key}>
                <td className="px-5 py-4">
                  <p className="font-medium text-[color:var(--color-ink)]">
                    {b.displayName}
                  </p>
                  <p className="text-[10px] tracking-[0.15em] text-[color:var(--color-ink-muted)] uppercase">
                    {b.key}
                  </p>
                </td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-1">
                    {b.binPrefixes.slice(0, 3).map((p) => (
                      <span
                        key={p}
                        className="tabular bg-[color:var(--color-paper-warm)] px-2 py-0.5 text-[10px]"
                        style={{ borderRadius: "var(--radius-xs)" }}
                      >
                        {p}
                      </span>
                    ))}
                    {b.binPrefixes.length > 3 && (
                      <span className="text-[10px] text-[color:var(--color-ink-muted)]">
                        +{b.binPrefixes.length - 3}
                      </span>
                    )}
                  </div>
                </td>
                <td className="tabular px-5 py-4 text-right">
                  %{b.commissionPct?.toFixed(2) ?? "1.75"}
                </td>
                <td className="px-5 py-4">
                  <form
                    action={toggleProvider}
                    className="flex items-center gap-2"
                  >
                    <input type="hidden" name="key" value={b.key} />
                    <input
                      type="hidden"
                      name="action"
                      value={b.testMode ? "testOff" : "testOn"}
                    />
                    <button
                      type="submit"
                      className={`cursor-pointer border px-2.5 py-0.5 text-[10px] tracking-[0.2em] uppercase transition-colors ${
                        b.testMode
                          ? "border-[color:var(--color-iris-cream)] bg-[color:var(--color-iris-cream)]/70 text-[color:var(--color-ink)]"
                          : "border-[color:var(--color-iris-mint)] bg-[color:var(--color-iris-mint)]/70 text-[color:var(--color-ink)]"
                      }`}
                      style={{ borderRadius: "var(--radius-xs)" }}
                    >
                      {b.testMode ? "Test" : "Canlı"}
                    </button>
                  </form>
                </td>
                <td className="px-5 py-4 text-right">
                  <form action={toggleProvider}>
                    <input type="hidden" name="key" value={b.key} />
                    <input
                      type="hidden"
                      name="action"
                      value={b.enabled ? "disable" : "enable"}
                    />
                    <button
                      type="submit"
                      className={`cursor-pointer border px-4 py-1.5 text-[10px] font-medium tracking-[0.2em] uppercase transition-colors ${
                        b.enabled
                          ? "border-[color:var(--color-ink)] bg-[color:var(--color-ink)] text-white hover:bg-[color:var(--color-accent-deep)]"
                          : "border-[color:var(--color-line)] bg-white text-[color:var(--color-ink-muted)] hover:border-[color:var(--color-ink)]"
                      }`}
                      style={{ borderRadius: "var(--radius-xs)" }}
                    >
                      {b.enabled ? "Aktif" : "Pasif"}
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {mock && (
        <div
          className="bg-iridescent-soft p-5 text-xs text-[color:var(--color-ink)]"
          style={{ borderRadius: "var(--radius-md)" }}
        >
          <p className="font-medium tracking-[0.15em] uppercase">
            Geliştirme Modu
          </p>
          <p className="mt-1">
            BIN ile eşleşmeyen ya da banka pasif olduğu için mock adapter
            kullanılır. Test kartları:
          </p>
          <ul className="mt-2 list-inside list-disc">
            <li>
              <code className="tabular">4242 4242 4242 4242</code> — başarılı
            </li>
            <li>
              <code className="tabular">5555 5555 5555 4444</code> — 3D Secure
              yönlendirme
            </li>
            <li>
              <code className="tabular">4111 1111 1111 1111</code> — yetersiz
              bakiye
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
