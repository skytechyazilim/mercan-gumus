import { setRequestLocale } from "next-intl/server";
import { CheckoutView } from "./checkout-view";
import { getCustomerSession } from "@/lib/customer/auth";
import { Link } from "@/i18n/navigation";

export const dynamic = "force-dynamic";

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await getCustomerSession();
  const defaultAddr = session?.addresses.find((a) => a.isDefault) ?? session?.addresses[0];
  const prefill = session
    ? {
        email: session.email,
        name: session.name,
        phone: session.phone,
        address: defaultAddr?.address,
        city: defaultAddr?.city,
        district: defaultAddr?.district,
        postcode: defaultAddr?.postcode,
      }
    : undefined;

  return (
    <>
      <section className="bg-iridescent-soft border-b border-[color:var(--color-line)] px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
            Ödeme · Adım 2/2
          </p>
          <h1 className="font-[family-name:var(--font-bodoni)] mt-2 text-4xl text-[color:var(--color-ink)] md:text-5xl">
            Sipariş Onayı
          </h1>
          <p className="font-[family-name:var(--font-italic)] mt-2 max-w-xl text-[color:var(--color-ink-muted)] italic">
            Bilgileriniz şifrelenmiş bağlantı üzerinden iletilir.
          </p>
        </div>
      </section>

      {!session && (
        <section className="bg-[color:var(--color-paper-warm)] border-b border-[color:var(--color-line)] px-6 py-4">
          <div className="mx-auto max-w-7xl text-xs text-[color:var(--color-ink-muted)]">
            Üyeyseniz hızlı doldurun:{" "}
            <Link
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              href={"/giris?next=/odeme" as any}
              className="text-[color:var(--color-ink)] underline hover:text-[color:var(--color-accent-deep)]"
            >
              Giriş yap
            </Link>{" "}
            ·{" "}
            <Link
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              href={"/uye-ol?next=/odeme" as any}
              className="text-[color:var(--color-ink)] underline hover:text-[color:var(--color-accent-deep)]"
            >
              Üye ol
            </Link>
            . Üye olmadan da devam edebilirsiniz.
          </div>
        </section>
      )}

      <CheckoutView locale={locale} prefill={prefill} />
    </>
  );
}
