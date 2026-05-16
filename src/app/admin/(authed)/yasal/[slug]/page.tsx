import { notFound } from "next/navigation";
import Link from "next/link";
import { getLegalDoc, LEGAL_SLUGS, type LegalSlug } from "@/lib/admin/legal-store";
import { LegalEditor } from "./legal-editor";

export const dynamic = "force-dynamic";

export default async function AdminLegalEditPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ ok?: string }>;
}) {
  const { slug } = await params;
  const { ok } = await searchParams;
  if (!LEGAL_SLUGS.includes(slug as LegalSlug)) notFound();
  const doc = await getLegalDoc(slug as LegalSlug);
  if (!doc) notFound();

  return (
    <div className="space-y-6">
      <Link
        href="/admin/yasal"
        className="inline-flex items-center gap-1 text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase hover:text-[color:var(--color-ink)]"
      >
        ← Yasal Metinler
      </Link>

      <div>
        <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
          Yasal Belge
        </p>
        <h1 className="font-[family-name:var(--font-bodoni)] mt-1 text-3xl text-[color:var(--color-ink)] md:text-4xl">
          {doc.title.tr}
        </h1>
        <p className="mt-1 text-xs text-[color:var(--color-ink-muted)]">
          /yasal/{doc.slug}
        </p>
      </div>

      <LegalEditor
        slug={doc.slug}
        titleTr={doc.title.tr}
        initialTr={doc.body.tr}
        initialEn={doc.body.en}
        ok={ok === "1"}
      />
    </div>
  );
}
