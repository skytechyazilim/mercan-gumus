import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Price } from "./price";
import type { PublicProduct } from "@/lib/products";

type Props = {
  product: PublicProduct;
  locale: string;
};

export function ProductCard({ product, locale }: Props) {
  const title = product.title[locale] ?? product.title.tr;

  return (
    <Link
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      href={`/urun/${product.slug}` as any}
      className="group block"
    >
      <div
        className="relative aspect-[3/4] overflow-hidden bg-[color:var(--color-paper-warm)]"
        style={{ borderRadius: "var(--radius-sm)" }}
      >
        <Image
          src={product.imageUrl}
          alt={title}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Rozetler */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span
              className="bg-[color:var(--color-ink)] px-2 py-0.5 text-[10px] font-medium tracking-[0.2em] text-white uppercase"
              style={{ borderRadius: "var(--radius-xs)" }}
            >
              Yeni
            </span>
          )}
          {product.compareAtPrice && (
            <span
              className="bg-[color:var(--color-iris-pink)] text-[color:var(--color-ink)] px-2 py-0.5 text-[10px] font-medium tracking-[0.2em] uppercase"
              style={{ borderRadius: "var(--radius-xs)" }}
            >
              İndirim
            </span>
          )}
        </div>
      </div>

      <div className="mt-3 space-y-1">
        <h3 className="text-[color:var(--color-ink)] line-clamp-2 text-sm font-medium">
          {title}
        </h3>
        {product.karat && (
          <p className="text-[color:var(--color-ink-muted)] text-[10px] tracking-[0.2em] uppercase">
            {product.karat} Ayar
            {product.stoneType ? ` · ${product.stoneType}` : ""}
          </p>
        )}
        <Price
          amount={product.basePrice}
          compareAt={product.compareAtPrice}
          locale={locale}
          size="sm"
        />
      </div>
    </Link>
  );
}
