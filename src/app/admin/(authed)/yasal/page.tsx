import Link from "next/link";
import { listLegalDocs } from "@/lib/admin/legal-store";

export const dynamic = "force-dynamic";

function dateFmt(iso: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export default async function AdminLegalPage() {
  const docs = await listLegalDocs();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
          Yasal · {docs.length} belge
        </p>
        <h1 className="font-[family-name:var(--font-bodoni)] mt-1 text-3xl text-[color:var(--color-ink)] md:text-4xl">
          Yasal Metinler
        </h1>
        <p className="mt-1 text-sm text-[color:var(--color-ink-muted)]">
          KVKK, mesafeli satış, iade ve gizlilik metinlerini buradan
          düzenleyin. Değişiklikler site footer'ı üzerinden yayına girer.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {docs.map((d) => (
          <Link
            key={d.slug}
            href={`/admin/yasal/${d.slug}`}
            className="group block bg-white p-6 transition-shadow hover:shadow-sm"
            style={{ borderRadius: "var(--radius-md)" }}
          >
            <div className="flex items-baseline justify-between">
              <h2 className="font-[family-name:var(--font-bodoni)] text-xl text-[color:var(--color-ink)] group-hover:text-[color:var(--color-accent-deep)]">
                {d.title.tr}
              </h2>
              <span className="text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
                /yasal/{d.slug}
              </span>
            </div>
            <p className="mt-3 line-clamp-3 text-sm text-[color:var(--color-ink-muted)]">
              {d.body.tr.slice(0, 220)}…
            </p>
            <p className="mt-4 text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
              Son güncelleme · {dateFmt(d.updatedAt)}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
