import { ProductForm } from "../product-form";

export default async function NewProductPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
          Katalog · Yeni
        </p>
        <h1 className="font-[family-name:var(--font-bodoni)] mt-1 text-3xl text-[color:var(--color-ink)] md:text-4xl">
          Yeni Ürün
        </h1>
        <p className="mt-1 text-sm text-[color:var(--color-ink-muted)]">
          Bilgileri doldurun — kaydettiğinizde site anında güncellenir.
        </p>
      </div>
      <ProductForm error={error} />
    </div>
  );
}
