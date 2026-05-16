"use client";

import { useState } from "react";
import { saveLegalDoc } from "@/lib/admin/actions";

type Props = {
  slug: string;
  titleTr: string;
  initialTr: string;
  initialEn: string;
  ok?: boolean;
};

export function LegalEditor({ slug, titleTr, initialTr, initialEn, ok }: Props) {
  const [tab, setTab] = useState<"tr" | "en">("tr");
  const [tr, setTr] = useState(initialTr);
  const [en, setEn] = useState(initialEn);

  return (
    <form action={saveLegalDoc} className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <input type="hidden" name="slug" value={slug} />

      <div className="space-y-4">
        {ok && (
          <div
            className="border border-[color:var(--color-accent)] bg-white px-4 py-3 text-xs"
            style={{ borderRadius: "var(--radius-xs)" }}
          >
            Belge kaydedildi — site footer'ı üzerinden yayında.
          </div>
        )}

        <div className="flex gap-1 border-b border-[color:var(--color-line)]">
          <TabButton active={tab === "tr"} onClick={() => setTab("tr")}>
            Türkçe
          </TabButton>
          <TabButton active={tab === "en"} onClick={() => setTab("en")}>
            English
          </TabButton>
        </div>

        <div
          className="bg-white p-6"
          style={{ borderRadius: "var(--radius-md)" }}
        >
          {tab === "tr" ? (
            <textarea
              name="bodyTr"
              value={tr}
              onChange={(e) => setTr(e.currentTarget.value)}
              rows={28}
              className="font-[family-name:var(--font-mono)] w-full resize-y border border-[color:var(--color-line)] bg-[color:var(--color-paper-warm)] px-4 py-3 text-sm leading-relaxed focus:border-[color:var(--color-ink)] focus:outline-none"
              style={{ borderRadius: "var(--radius-xs)" }}
            />
          ) : (
            <textarea
              name="bodyEn"
              value={en}
              onChange={(e) => setEn(e.currentTarget.value)}
              rows={28}
              className="font-[family-name:var(--font-mono)] w-full resize-y border border-[color:var(--color-line)] bg-[color:var(--color-paper-warm)] px-4 py-3 text-sm leading-relaxed focus:border-[color:var(--color-ink)] focus:outline-none"
              style={{ borderRadius: "var(--radius-xs)" }}
            />
          )}

          {/* Aktif olmayan sekmeyi de gönderebilmek için gizli mirror */}
          {tab === "tr" && (
            <input type="hidden" name="bodyEn" value={en} />
          )}
          {tab === "en" && (
            <input type="hidden" name="bodyTr" value={tr} />
          )}
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="cursor-pointer bg-[color:var(--color-ink)] px-8 py-3 text-xs font-medium tracking-[0.25em] text-white uppercase transition-colors hover:bg-[color:var(--color-accent-deep)]"
            style={{ borderRadius: "var(--radius-xs)" }}
          >
            Kaydet ve Yayına Al
          </button>
          <a
            href={`/yasal/${slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer border border-[color:var(--color-line)] bg-white px-8 py-3 text-xs tracking-[0.25em] uppercase transition-colors hover:border-[color:var(--color-ink)]"
            style={{ borderRadius: "var(--radius-xs)" }}
          >
            Sitede Görüntüle ↗
          </a>
        </div>
      </div>

      <aside
        className="h-fit bg-white p-6 lg:sticky lg:top-6"
        style={{ borderRadius: "var(--radius-md)" }}
      >
        <p className="text-[10px] tracking-[0.25em] text-[color:var(--color-ink-muted)] uppercase">
          Önizleme
        </p>
        <h3 className="font-[family-name:var(--font-bodoni)] mt-2 text-lg text-[color:var(--color-ink)]">
          {titleTr}
        </h3>
        <div className="mt-4 max-h-96 overflow-y-auto pr-2 text-xs leading-relaxed whitespace-pre-wrap text-[color:var(--color-ink-muted)]">
          {tab === "tr" ? tr : en}
        </div>
      </aside>
    </form>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer border-b-2 px-4 py-2 text-xs tracking-[0.2em] uppercase transition-colors ${
        active
          ? "border-[color:var(--color-ink)] text-[color:var(--color-ink)]"
          : "border-transparent text-[color:var(--color-ink-muted)] hover:text-[color:var(--color-ink)]"
      }`}
    >
      {children}
    </button>
  );
}
