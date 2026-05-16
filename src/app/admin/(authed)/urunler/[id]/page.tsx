import { notFound } from "next/navigation";
import { getAdminProduct } from "@/lib/admin/store";
import { ProductForm } from "../product-form";

export default async function EditProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const p = await getAdminProduct(id);
  if (!p) notFound();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
          Katalog · Düzenle
        </p>
        <h1 className="font-[family-name:var(--font-bodoni)] mt-1 text-3xl text-[color:var(--color-ink)] md:text-4xl">
          {p.title.tr}
        </h1>
      </div>
      <ProductForm
        error={error}
        initial={{
          id: p.id,
          slug: p.slug,
          titleTr: p.title.tr,
          titleEn: p.title.en,
          descTr: p.description?.tr,
          descEn: p.description?.en,
          category: p.category,
          basePrice: p.basePrice,
          compareAtPrice: p.compareAtPrice,
          imageUrl: p.imageUrl,
          karat: p.karat,
          stoneType: p.stoneType,
          stock: p.stock,
          isActive: p.isActive,
          isFeatured: p.isFeatured,
          isNew: p.isNew,
        }}
      />
    </div>
  );
}
