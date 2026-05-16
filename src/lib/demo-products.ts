// Demo ürün verisi — Sprint 2 görsel doğrulama için.
// Görseller Unsplash'ten (lisans temiz). Gerçek üretimde DB'den gelecek.
// Tüm görseller isDemo:true flag'i ile işaretlidir.

export type DemoProduct = {
  id: string;
  slug: string;
  title: Record<string, string>;
  category: string;
  basePrice: number; // TL
  compareAtPrice?: number;
  imageUrl: string;
  imageHoverUrl?: string;
  isNew?: boolean;
  isFeatured?: boolean;
  isDemo: true;
  karat?: string;
  stoneType?: string;
};

const t = (tr: string, en: string) => ({
  tr,
  en,
  es: en,
  ru: en,
  de: en,
});

export const DEMO_PRODUCTS: DemoProduct[] = [
  {
    id: "p1",
    slug: "incili-pirlanta-yuzuk",
    title: t("İncili Pırlanta Yüzük", "Pearl Diamond Ring"),
    category: "yuzuk",
    basePrice: 2450,
    compareAtPrice: 2890,
    imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80",
    isFeatured: true,
    isNew: true,
    isDemo: true,
    karat: "925",
    stoneType: "İnci + Zirkon",
  },
  {
    id: "p2",
    slug: "minimal-altin-kaplama-kolye",
    title: t("Minimal Altın Kaplama Kolye", "Minimal Gold Plated Necklace"),
    category: "kolye",
    basePrice: 1290,
    imageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80",
    isFeatured: true,
    isDemo: true,
    karat: "925",
  },
  {
    id: "p3",
    slug: "zirkon-tasli-kupe",
    title: t("Zirkon Taşlı Damla Küpe", "Zircon Drop Earrings"),
    category: "kupe",
    basePrice: 890,
    imageUrl: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=800&q=80",
    isNew: true,
    isFeatured: true,
    isDemo: true,
    karat: "925",
    stoneType: "Zirkon",
  },
  {
    id: "p4",
    slug: "rose-kaplama-bileklik",
    title: t("Rose Kaplama İnce Bileklik", "Rose Plated Slim Bracelet"),
    category: "bileklik",
    basePrice: 1450,
    imageUrl: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80",
    isFeatured: true,
    isDemo: true,
    karat: "925",
  },
  {
    id: "p5",
    slug: "klasik-tas-yuzuk",
    title: t("Klasik Tek Taş Yüzük", "Classic Solitaire Ring"),
    category: "yuzuk",
    basePrice: 3200,
    imageUrl: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80",
    isDemo: true,
    karat: "925",
    stoneType: "Zirkon",
  },
  {
    id: "p6",
    slug: "kalp-kolye",
    title: t("Sevgililer Kalp Kolye", "Valentine Heart Necklace"),
    category: "kolye",
    basePrice: 990,
    compareAtPrice: 1190,
    imageUrl: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80",
    isNew: true,
    isDemo: true,
    karat: "925",
  },
  {
    id: "p7",
    slug: "halka-kupe",
    title: t("Klasik Halka Küpe", "Classic Hoop Earrings"),
    category: "kupe",
    basePrice: 750,
    imageUrl: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&q=80",
    isDemo: true,
    karat: "925",
  },
  {
    id: "p8",
    slug: "set-takilar-3lu",
    title: t("3'lü Set — Kolye Küpe Bileklik", "3-Piece Set — Necklace Earrings Bracelet"),
    category: "set",
    basePrice: 3890,
    compareAtPrice: 4490,
    imageUrl: "https://images.unsplash.com/photo-1620656798932-902bd1eea1ec?w=800&q=80",
    isFeatured: true,
    isDemo: true,
    karat: "925",
  },
];

export function getFeaturedProducts() {
  return DEMO_PRODUCTS.filter((p) => p.isFeatured);
}

export function getNewProducts() {
  return DEMO_PRODUCTS.filter((p) => p.isNew);
}

export function getProductsByCategory(categorySlug: string) {
  return DEMO_PRODUCTS.filter((p) => p.category === categorySlug);
}

export function getProductBySlug(slug: string) {
  return DEMO_PRODUCTS.find((p) => p.slug === slug);
}
