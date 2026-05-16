import { setRequestLocale } from "next-intl/server";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const whatsApp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "905555555555";

  return (
    <>
      <section className="bg-iridescent-soft border-b border-[color:var(--color-line)] px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
            İletişim
          </p>
          <h1 className="font-[family-name:var(--font-bodoni)] mt-2 text-4xl text-[color:var(--color-ink)] md:text-6xl">
            Yanınızdayız.
          </h1>
          <p className="font-[family-name:var(--font-italic)] mt-4 text-lg italic text-[color:var(--color-ink-muted)]">
            Sorunuz, isteğiniz, geri bildiriminiz için kapımız hep açık.
          </p>
        </div>
      </section>

      <section className="px-6 py-14">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:gap-16">
          {/* Sol — bilgiler */}
          <div className="space-y-6">
            <ContactCard
              icon={
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M2 5l8 6 8-6M2 5v10h16V5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                </svg>
              }
              title="E-posta"
              detail="info@mercangumus.com"
              href="mailto:info@mercangumus.com"
            />
            <ContactCard
              icon={
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M10 1.5C5.4 1.5 1.5 5.4 1.5 10c0 1.5.4 2.9 1 4.1L1.5 18.5l4.5-1c1.2.6 2.5.9 4 .9 4.6 0 8.5-3.9 8.5-8.5S14.6 1.5 10 1.5z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                </svg>
              }
              title="WhatsApp"
              detail={`+${whatsApp}`}
              href={`https://wa.me/${whatsApp}`}
            />
            <ContactCard
              icon={
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M10 18s-6-5.5-6-10a6 6 0 0112 0c0 4.5-6 10-6 10z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              }
              title="Atölye"
              detail="İzmir, Türkiye"
            />
            <ContactCard
              icon={
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle
                    cx="10"
                    cy="10"
                    r="8.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M10 5v5l3 2"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              }
              title="Çalışma Saatleri"
              detail="Pzt–Cmt · 10:00 – 19:00"
            />
          </div>

          {/* Sağ — form (mailto fallback) */}
          <form
            action={`mailto:info@mercangumus.com`}
            method="post"
            encType="text/plain"
            className="space-y-4 self-start bg-white p-8"
            style={{ borderRadius: "var(--radius-md)" }}
          >
            <h2 className="font-[family-name:var(--font-bodoni)] text-2xl text-[color:var(--color-ink)]">
              Mesaj Bırakın
            </h2>
            <p className="text-xs text-[color:var(--color-ink-muted)]">
              Mesajınız e-posta uygulamanız üzerinden iletilecektir.
            </p>
            <label className="block">
              <span className="mb-1.5 block text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
                Ad Soyad
              </span>
              <input
                name="name"
                required
                className="w-full border border-[color:var(--color-line)] bg-white px-4 py-3 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
                style={{ borderRadius: "var(--radius-xs)" }}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
                E-posta
              </span>
              <input
                name="email"
                type="email"
                required
                className="w-full border border-[color:var(--color-line)] bg-white px-4 py-3 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
                style={{ borderRadius: "var(--radius-xs)" }}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
                Mesaj
              </span>
              <textarea
                name="message"
                rows={5}
                required
                className="w-full border border-[color:var(--color-line)] bg-white px-4 py-3 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
                style={{ borderRadius: "var(--radius-xs)" }}
              />
            </label>
            <button
              type="submit"
              className="w-full cursor-pointer bg-[color:var(--color-ink)] px-6 py-3 text-xs font-medium tracking-[0.25em] text-white uppercase transition-colors hover:bg-[color:var(--color-accent-deep)]"
              style={{ borderRadius: "var(--radius-xs)" }}
            >
              Gönder
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

function ContactCard({
  icon,
  title,
  detail,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  detail: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-center gap-4">
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center bg-[color:var(--color-paper-warm)] text-[color:var(--color-ink)]"
        style={{ borderRadius: "var(--radius-sm)" }}
      >
        {icon}
      </div>
      <div>
        <p className="text-[10px] tracking-[0.25em] text-[color:var(--color-ink-muted)] uppercase">
          {title}
        </p>
        <p className="font-medium text-[color:var(--color-ink)]">{detail}</p>
      </div>
    </div>
  );
  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="block cursor-pointer rounded-md transition-colors hover:bg-[color:var(--color-paper-warm)]/50"
      >
        {inner}
      </a>
    );
  }
  return <div>{inner}</div>;
}
