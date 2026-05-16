import "server-only";
import { DEMO_PRODUCTS, type DemoProduct } from "./demo-products";
import { listAdminProducts, type AdminProduct } from "./admin/store";

export type PublicProduct = {
  id: string;
  slug: string;
  title: Record<string, string>;
  description?: Record<string, string>;
  category: string;
  basePrice: number;
  compareAtPrice?: number;
  imageUrl: string;
  karat?: string;
  stoneType?: string;
  isNew?: boolean;
  isFeatured?: boolean;
  isDemo?: boolean;
};

function fromAdmin(p: AdminProduct): PublicProduct {
  return {
    id: p.id,
    slug: p.slug,
    title: p.title,
    description: p.description,
    category: p.category,
    basePrice: p.basePrice,
    compareAtPrice: p.compareAtPrice,
    imageUrl: p.imageUrl,
    karat: p.karat,
    stoneType: p.stoneType,
    isNew: p.isNew,
    isFeatured: p.isFeatured,
    isDemo: false,
  };
}

function fromDemo(p: DemoProduct): PublicProduct {
  return {
    id: p.id,
    slug: p.slug,
    title: p.title,
    category: p.category,
    basePrice: p.basePrice,
    compareAtPrice: p.compareAtPrice,
    imageUrl: p.imageUrl,
    karat: p.karat,
    stoneType: p.stoneType,
    isNew: p.isNew,
    isFeatured: p.isFeatured,
    isDemo: true,
  };
}

export async function getAllProducts(): Promise<PublicProduct[]> {
  const admin = (await listAdminProducts()).filter((p) => p.isActive);
  return [...admin.map(fromAdmin), ...DEMO_PRODUCTS.map(fromDemo)];
}

export async function getProductBySlug(slug: string) {
  const all = await getAllProducts();
  return all.find((p) => p.slug === slug);
}

export async function getProductsByCategory(categorySlug: string) {
  const all = await getAllProducts();
  return all.filter((p) => p.category === categorySlug);
}

export async function getFeaturedProducts() {
  const all = await getAllProducts();
  return all.filter((p) => p.isFeatured);
}

export async function getNewProducts() {
  const all = await getAllProducts();
  return all.filter((p) => p.isNew);
}
