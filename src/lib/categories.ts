// Kategori tanımları — Sprint 2'de statik veri olarak kullanılır.
// Admin panel + DB hazır olunca Prisma'dan çekilecek.

export type CategoryDef = {
  slug: string;
  name: Record<string, string>;
  hero?: string; // demo görsel için
  parent?: string;
  description?: Record<string, string>;
};

export const ROOT_CATEGORIES: CategoryDef[] = [
  {
    slug: "kadin",
    name: {
      tr: "Kadın",
      en: "Women",
      es: "Mujer",
      ru: "Женщинам",
      de: "Damen",
    },
  },
  {
    slug: "erkek",
    name: {
      tr: "Erkek",
      en: "Men",
      es: "Hombre",
      ru: "Мужчинам",
      de: "Herren",
    },
  },
  {
    slug: "koleksiyonlar",
    name: {
      tr: "Koleksiyonlar",
      en: "Collections",
      es: "Colecciones",
      ru: "Коллекции",
      de: "Kollektionen",
    },
  },
];

export const SUB_CATEGORIES: CategoryDef[] = [
  // Kadın
  { parent: "kadin", slug: "yuzuk", name: { tr: "Yüzük", en: "Rings", es: "Anillos", ru: "Кольца", de: "Ringe" } },
  { parent: "kadin", slug: "kolye", name: { tr: "Kolye", en: "Necklaces", es: "Collares", ru: "Колье", de: "Halsketten" } },
  { parent: "kadin", slug: "kupe", name: { tr: "Küpe", en: "Earrings", es: "Pendientes", ru: "Серьги", de: "Ohrringe" } },
  { parent: "kadin", slug: "bileklik", name: { tr: "Bileklik", en: "Bracelets", es: "Pulseras", ru: "Браслеты", de: "Armbänder" } },
  { parent: "kadin", slug: "halhal", name: { tr: "Halhal", en: "Anklets", es: "Tobilleras", ru: "Анклеты", de: "Fußkettchen" } },
  { parent: "kadin", slug: "set", name: { tr: "Set Takılar", en: "Sets", es: "Conjuntos", ru: "Комплекты", de: "Sets" } },

  // Erkek
  { parent: "erkek", slug: "erkek-yuzuk", name: { tr: "Yüzük", en: "Rings", es: "Anillos", ru: "Кольца", de: "Ringe" } },
  { parent: "erkek", slug: "erkek-kolye", name: { tr: "Kolye", en: "Necklaces", es: "Collares", ru: "Цепочки", de: "Halsketten" } },
  { parent: "erkek", slug: "erkek-bileklik", name: { tr: "Bileklik", en: "Bracelets", es: "Pulseras", ru: "Браслеты", de: "Armbänder" } },
  { parent: "erkek", slug: "kunye", name: { tr: "Künye", en: "ID Bracelet", es: "Brazalete ID", ru: "Жетон", de: "ID-Armband" } },

  // Koleksiyonlar
  { parent: "koleksiyonlar", slug: "yeni-sezon", name: { tr: "Yeni Sezon", en: "New Season", es: "Nueva Temporada", ru: "Новый сезон", de: "Neue Saison" } },
  { parent: "koleksiyonlar", slug: "sevgililer", name: { tr: "Sevgililer", en: "Valentine", es: "San Valentín", ru: "День Святого Валентина", de: "Valentinstag" } },
  { parent: "koleksiyonlar", slug: "dogum-taslari", name: { tr: "Doğum Taşları", en: "Birthstones", es: "Piedras de Nacimiento", ru: "Камни рождения", de: "Geburtssteine" } },
  { parent: "koleksiyonlar", slug: "hediye-rehberi", name: { tr: "Hediye Rehberi", en: "Gift Guide", es: "Guía de Regalos", ru: "Гид по подаркам", de: "Geschenkführer" } },
];

export function getCategoryName(slug: string, locale: string): string {
  const all = [...ROOT_CATEGORIES, ...SUB_CATEGORIES];
  const cat = all.find((c) => c.slug === slug);
  return cat?.name[locale] ?? cat?.name.tr ?? slug;
}

export function getSubCategories(parentSlug: string): CategoryDef[] {
  return SUB_CATEGORIES.filter((c) => c.parent === parentSlug);
}
