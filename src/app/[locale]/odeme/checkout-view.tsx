"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart, selectSubtotal } from "@/lib/cart/store";
import { Link } from "@/i18n/navigation";
import { formatPrice } from "@/lib/utils";

type PaymentMethod = "whatsapp" | "transfer" | "card";

const WHATSAPP_NUMBER = "905555555555"; // Sprint 8'de gerçek numara

// BIN prefix → banka adı (UI ipucu için)
const BANK_HINTS: Array<[RegExp, string]> = [
  [/^(402275|402276|454360|418342|488533)/, "Vakıfbank"],
  [/^(454359|486064|486065|552096)/, "TEB"],
  [/^(454671|458790|464221|464222|527571)/, "QNB Finansbank"],
  [/^(435508|404308|557959|557960|419053)/, "Akbank"],
  [/^(428170|428171|405055|535118)/, "Garanti BBVA"],
  [/^(454379|455116|406281|528208)/, "İş Bankası"],
];

function detectBank(num: string): string | null {
  const clean = num.replace(/\D/g, "").slice(0, 6);
  if (clean.length < 6) return null;
  for (const [r, name] of BANK_HINTS) {
    if (r.test(clean)) return name;
  }
  return null;
}

type Prefill = {
  email?: string;
  name?: string;
  phone?: string;
  address?: string;
  city?: string;
  district?: string;
  postcode?: string;
};

export function CheckoutView({
  locale,
  prefill,
}: {
  locale: string;
  prefill?: Prefill;
}) {
  const hydrated = useCart((s) => s.hydrated);
  const items = useCart((s) => s.items);
  const subtotal = useCart(selectSubtotal);
  const clear = useCart((s) => s.clear);

  const [method, setMethod] = useState<PaymentMethod>("whatsapp");
  const [submitting, setSubmitting] = useState(false);
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [cardError, setCardError] = useState<string | null>(null);
  const [cardNumber, setCardNumber] = useState("");
  const detectedBank = detectBank(cardNumber);

  const shipping = subtotal >= 1500 || subtotal === 0 ? 0 : 49.9;
  const total = subtotal + shipping;

  if (hydrated && items.length === 0 && !orderRef) {
    return (
      <section className="px-6 py-24">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-[family-name:var(--font-italic)] text-2xl text-[color:var(--color-ink)] italic">
            Ödenecek bir şey yok.
          </p>
          <p className="mt-2 text-[color:var(--color-ink-muted)]">
            Önce sepetinize bir parça ekleyin.
          </p>
          <Link
            href="/kategori/kadin"
            className="mt-8 inline-block cursor-pointer bg-[color:var(--color-ink)] px-10 py-4 text-xs tracking-[0.25em] text-white uppercase transition-colors hover:bg-[color:var(--color-accent-deep)]"
            style={{ borderRadius: "var(--radius-xs)" }}
          >
            Koleksiyonu Keşfet
          </Link>
        </div>
      </section>
    );
  }

  if (orderRef) {
    return (
      <section className="px-6 py-20">
        <div
          className="bg-iridescent-soft mx-auto max-w-xl p-10 text-center"
          style={{ borderRadius: "var(--radius-md)" }}
        >
          <div
            className="bg-pearl mx-auto h-20 w-20 rounded-full"
            aria-hidden
          />
          <h2 className="font-[family-name:var(--font-bodoni)] mt-6 text-3xl text-[color:var(--color-ink)]">
            Siparişiniz alındı
          </h2>
          <p className="mt-2 text-sm text-[color:var(--color-ink-muted)]">
            Sipariş No · {orderRef}
          </p>
          <p className="font-[family-name:var(--font-italic)] mt-6 text-[color:var(--color-ink)] italic">
            {method === "whatsapp"
              ? "Ekibimiz WhatsApp üzerinden sizinle iletişime geçecek."
              : method === "card"
              ? "Ödemeniz alındı — sipariş hazırlığı başladı."
              : "Havale bilgileri e-postanıza gönderildi."}
          </p>
          <Link
            href="/"
            className="mt-10 inline-block cursor-pointer border-b border-[color:var(--color-ink)] pb-1 text-xs tracking-[0.25em] uppercase transition-colors hover:text-[color:var(--color-accent-deep)] hover:border-[color:var(--color-accent-deep)]"
          >
            Anasayfaya Dön
          </Link>
        </div>
      </section>
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setCardError(null);
    setSubmitting(true);

    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "");
    const phone = String(fd.get("phone") ?? "");
    const email = String(fd.get("email") ?? "");
    const ref = `MG-${Date.now().toString().slice(-6)}`;

    try {
      if (method === "card") {
        const res = await fetch("/api/payment/init", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId: ref,
            amount: total,
            currency: "TRY",
            card: {
              number: cardNumber,
              holder: String(fd.get("cardHolder") ?? ""),
              expMonth: String(fd.get("cardExpMonth") ?? ""),
              expYear: String(fd.get("cardExpYear") ?? ""),
              cvc: String(fd.get("cardCvc") ?? ""),
            },
            customer: { name, email, phone },
            returnUrl:
              typeof window !== "undefined"
                ? `${window.location.origin}/odeme/sonuc`
                : "",
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          setCardError(
            data.errorMessage ??
              data.error ??
              "Ödeme alınamadı, kart bilgilerini kontrol edin."
          );
          setSubmitting(false);
          return;
        }
        if (data.requires3DS && data.redirectUrl) {
          if (typeof window !== "undefined") {
            window.location.href = data.redirectUrl;
          }
          return;
        }
      } else if (method === "whatsapp") {
        const summary = items
          .map(
            (i) =>
              `• ${i.title}${i.size ? ` (${i.size})` : ""} × ${i.qty} — ${formatPrice(
                i.unitPrice * i.qty,
                locale,
                "TRY"
              )}`
          )
          .join("\n");
        const msg = `Mercan Gümüş — Yeni Sipariş\nNo: ${ref}\nAd: ${name}\nTel: ${phone}\n\n${summary}\n\nToplam: ${formatPrice(
          total,
          locale,
          "TRY"
        )}`;
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          msg
        )}`;
        if (typeof window !== "undefined") window.open(url, "_blank");
      }

      setOrderRef(ref);
      clear();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="px-6 py-12">
      <form
        onSubmit={handleSubmit}
        className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_400px] lg:gap-14"
      >
        {/* Sol — form */}
        <div className="space-y-10">
          {/* İletişim */}
          <fieldset className="space-y-5">
            <legend className="font-[family-name:var(--font-bodoni)] mb-1 text-2xl text-[color:var(--color-ink)]">
              İletişim
            </legend>
            <p className="text-xs text-[color:var(--color-ink-muted)]">
              Siparişinizle ilgili güncellemeleri buradan alacaksınız.
            </p>
            <Field
              name="email"
              type="email"
              label="E-posta"
              required
              defaultValue={prefill?.email}
            />
            <div className="grid gap-5 md:grid-cols-2">
              <Field
                name="name"
                label="Ad Soyad"
                required
                autoComplete="name"
                defaultValue={prefill?.name}
              />
              <Field
                name="phone"
                type="tel"
                label="Telefon"
                required
                autoComplete="tel"
                placeholder="+90 5__ ___ __ __"
                defaultValue={prefill?.phone}
              />
            </div>
          </fieldset>

          {/* Adres */}
          <fieldset className="space-y-5">
            <legend className="font-[family-name:var(--font-bodoni)] mb-1 text-2xl text-[color:var(--color-ink)]">
              Teslimat Adresi
            </legend>
            <Field
              name="address"
              label="Adres"
              required
              textarea
              defaultValue={prefill?.address}
            />
            <div className="grid gap-5 md:grid-cols-3">
              <Field
                name="city"
                label="Şehir"
                required
                defaultValue={prefill?.city}
              />
              <Field
                name="district"
                label="İlçe"
                required
                defaultValue={prefill?.district}
              />
              <Field
                name="postcode"
                label="Posta Kodu"
                defaultValue={prefill?.postcode}
              />
            </div>
            <Field name="note" label="Sipariş Notu (opsiyonel)" textarea />
          </fieldset>

          {/* Ödeme yöntemi */}
          <fieldset className="space-y-3">
            <legend className="font-[family-name:var(--font-bodoni)] mb-3 text-2xl text-[color:var(--color-ink)]">
              Ödeme Yöntemi
            </legend>
            <PaymentOption
              checked={method === "card"}
              onChange={() => setMethod("card")}
              title="Kredi / Banka Kartı"
              desc="6 banka POS'u — kartın bankası BIN ile otomatik tespit edilir. 3D Secure korumalı."
              icon={
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <rect
                    x="1.5"
                    y="3.5"
                    width="15"
                    height="11"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  />
                  <path d="M1.5 7h15" stroke="currentColor" strokeWidth="1.3" />
                </svg>
              }
            />
            {method === "card" && (
              <div
                className="bg-[color:var(--color-paper-warm)] p-5"
                style={{ borderRadius: "var(--radius-sm)" }}
              >
                <div className="grid gap-4">
                  <label className="block">
                    <span className="mb-1 block text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
                      Kart Numarası
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      value={cardNumber}
                      onChange={(e) =>
                        setCardNumber(
                          e.currentTarget.value
                            .replace(/[^0-9 ]/g, "")
                            .slice(0, 19)
                        )
                      }
                      placeholder="0000 0000 0000 0000"
                      required={method === "card"}
                      className="tabular w-full border border-[color:var(--color-line)] bg-white px-4 py-3 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
                      style={{ borderRadius: "var(--radius-xs)" }}
                    />
                    {detectedBank && (
                      <p className="font-[family-name:var(--font-italic)] mt-1 text-xs italic text-[color:var(--color-accent-deep)]">
                        {detectedBank} kartı algılandı
                      </p>
                    )}
                  </label>

                  <Field
                    label="Kart Üzerindeki Ad Soyad"
                    name="cardHolder"
                    required={method === "card"}
                    autoComplete="cc-name"
                    placeholder="AYŞE DEMİR"
                  />

                  <div className="grid grid-cols-3 gap-3">
                    <Field
                      label="Ay"
                      name="cardExpMonth"
                      required={method === "card"}
                      placeholder="MM"
                    />
                    <Field
                      label="Yıl"
                      name="cardExpYear"
                      required={method === "card"}
                      placeholder="YY"
                    />
                    <Field
                      label="CVC"
                      name="cardCvc"
                      required={method === "card"}
                      placeholder="123"
                    />
                  </div>
                </div>
                {cardError && (
                  <p className="mt-3 border-l-2 border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">
                    {cardError}
                  </p>
                )}
                <p className="mt-4 text-[10px] tracking-[0.15em] text-[color:var(--color-ink-muted)] uppercase">
                  Test kartı · 4242 4242 4242 4242 (CVC 123, herhangi tarih)
                </p>
              </div>
            )}

            <PaymentOption
              checked={method === "whatsapp"}
              onChange={() => setMethod("whatsapp")}
              title="WhatsApp ile Onay"
              desc="Siparişiniz ekibimize iletilir, ödeme bağlantısı WhatsApp'tan paylaşılır."
              icon={
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path
                    d="M9 1.5C4.86 1.5 1.5 4.86 1.5 9c0 1.32.35 2.55.95 3.62L1.5 16.5l3.95-1c1.05.58 2.25.92 3.55.92 4.14 0 7.5-3.36 7.5-7.5S13.14 1.5 9 1.5z"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinejoin="round"
                  />
                </svg>
              }
            />
            <PaymentOption
              checked={method === "transfer"}
              onChange={() => setMethod("transfer")}
              title="Banka Havalesi / EFT"
              desc="Hesap bilgilerimiz onay e-postası ile gönderilir. %3 indirim."
              icon={
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path
                    d="M2 7l7-4 7 4v1H2V7zM3 9v5h2V9M8 9v5h2V9M13 9v5h2V9M1.5 15h15"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              }
            />
          </fieldset>

          {/* KVKK onay */}
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="kvkk"
              required
              className="mt-1 h-4 w-4 cursor-pointer accent-[color:var(--color-ink)]"
            />
            <span className="text-xs text-[color:var(--color-ink-muted)]">
              <Link
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                href={"/yasal/kvkk" as any}
                className="text-[color:var(--color-ink)] underline hover:text-[color:var(--color-accent-deep)]"
              >
                KVKK Aydınlatma Metni
              </Link>
              {" "}ve{" "}
              <Link
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                href={"/yasal/mesafeli-satis" as any}
                className="text-[color:var(--color-ink)] underline hover:text-[color:var(--color-accent-deep)]"
              >
                Mesafeli Satış Sözleşmesi
              </Link>
              'ni okudum ve onaylıyorum.
            </span>
          </label>
        </div>

        {/* Sağ — özet */}
        <aside className="h-fit lg:sticky lg:top-32">
          <div
            className="bg-[color:var(--color-paper-warm)] p-7"
            style={{ borderRadius: "var(--radius-md)" }}
          >
            <h2 className="font-[family-name:var(--font-bodoni)] text-2xl text-[color:var(--color-ink)]">
              Siparişiniz
            </h2>

            {hydrated && (
              <ul className="mt-5 max-h-80 space-y-4 overflow-y-auto pr-1">
                {items.map((line) => (
                  <li
                    key={`${line.productId}-${line.size ?? ""}`}
                    className="flex gap-3"
                  >
                    <div
                      className="relative aspect-square h-16 w-16 shrink-0 overflow-hidden bg-white"
                      style={{ borderRadius: "var(--radius-xs)" }}
                    >
                      <Image
                        src={line.imageUrl}
                        alt={line.title}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                      <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[color:var(--color-ink)] px-1 text-[10px] font-medium text-white">
                        {line.qty}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <p className="line-clamp-2 text-xs text-[color:var(--color-ink)]">
                        {line.title}
                      </p>
                      <p className="tabular text-xs font-medium text-[color:var(--color-ink)]">
                        {formatPrice(line.unitPrice * line.qty, locale, "TRY")}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="my-5 h-px bg-[color:var(--color-line)]" />

            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-[color:var(--color-ink-muted)]">
                  Ara toplam
                </dt>
                <dd className="tabular">
                  {formatPrice(subtotal, locale, "TRY")}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[color:var(--color-ink-muted)]">Kargo</dt>
                <dd className="tabular">
                  {shipping === 0 ? (
                    <span className="font-[family-name:var(--font-italic)] text-[color:var(--color-accent-deep)] italic">
                      Ücretsiz
                    </span>
                  ) : (
                    formatPrice(shipping, locale, "TRY")
                  )}
                </dd>
              </div>
            </dl>

            <div className="my-4 h-px bg-[color:var(--color-line)]" />

            <div className="flex items-baseline justify-between">
              <span className="text-xs tracking-[0.25em] text-[color:var(--color-ink-muted)] uppercase">
                Toplam
              </span>
              <span className="tabular font-[family-name:var(--font-bodoni)] text-2xl text-[color:var(--color-ink)]">
                {formatPrice(total, locale, "TRY")}
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting || !hydrated || items.length === 0}
              className="mt-7 flex w-full cursor-pointer items-center justify-center gap-2 bg-[color:var(--color-ink)] px-6 py-4 text-xs font-medium tracking-[0.25em] text-white uppercase transition-colors duration-200 hover:bg-[color:var(--color-accent-deep)] disabled:opacity-60"
              style={{ borderRadius: "var(--radius-xs)" }}
            >
              {submitting
                ? "Gönderiliyor..."
                : method === "whatsapp"
                ? "WhatsApp ile Tamamla"
                : method === "card"
                ? `${formatPrice(total, locale, "TRY")} · Güvenli Öde`
                : "Siparişi Onayla"}
            </button>

            <p className="mt-3 text-center text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
              SSL · 14 Gün İade · KVKK
            </p>
          </div>
        </aside>
      </form>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  autoComplete,
  placeholder,
  textarea,
  defaultValue,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  textarea?: boolean;
  defaultValue?: string;
}) {
  const baseClass =
    "w-full border border-[color:var(--color-line)] bg-white px-4 py-3 text-sm text-[color:var(--color-ink)] transition-colors placeholder:text-[color:var(--color-ink-muted)]/60 focus:border-[color:var(--color-ink)] focus:outline-none";
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
        {label}
        {required && <span className="ml-1 text-[color:var(--color-ink)]">*</span>}
      </span>
      {textarea ? (
        <textarea
          name={name}
          required={required}
          rows={3}
          placeholder={placeholder}
          defaultValue={defaultValue}
          className={baseClass}
          style={{ borderRadius: "var(--radius-xs)" }}
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          autoComplete={autoComplete}
          placeholder={placeholder}
          defaultValue={defaultValue}
          className={baseClass}
          style={{ borderRadius: "var(--radius-xs)" }}
        />
      )}
    </label>
  );
}

function PaymentOption({
  checked,
  onChange,
  title,
  desc,
  icon,
}: {
  checked: boolean;
  onChange: () => void;
  title: string;
  desc: string;
  icon: React.ReactNode;
}) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-4 border bg-white p-5 transition-all ${
        checked
          ? "border-[color:var(--color-ink)] shadow-sm"
          : "border-[color:var(--color-line)] hover:border-[color:var(--color-ink-muted)]"
      }`}
      style={{ borderRadius: "var(--radius-sm)" }}
    >
      <input
        type="radio"
        name="paymentMethod"
        checked={checked}
        onChange={onChange}
        className="mt-1 h-4 w-4 cursor-pointer accent-[color:var(--color-ink)]"
      />
      <div className="flex-1">
        <div className="flex items-center gap-2 text-[color:var(--color-ink)]">
          {icon}
          <span className="text-sm font-medium tracking-wide">{title}</span>
        </div>
        <p className="mt-1 text-xs text-[color:var(--color-ink-muted)]">{desc}</p>
      </div>
    </label>
  );
}
