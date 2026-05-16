import "server-only";
import { readJsonStore, writeJsonStore } from "../file-store";

export type LegalSlug = "kvkk" | "mesafeli-satis" | "iade" | "gizlilik";

export const LEGAL_SLUGS: LegalSlug[] = [
  "kvkk",
  "mesafeli-satis",
  "iade",
  "gizlilik",
];

export const LEGAL_LABELS: Record<LegalSlug, { tr: string; en: string }> = {
  kvkk: { tr: "KVKK Aydınlatma Metni", en: "Data Protection Notice" },
  "mesafeli-satis": {
    tr: "Mesafeli Satış Sözleşmesi",
    en: "Distance Sales Agreement",
  },
  iade: { tr: "İade ve Cayma Hakkı", en: "Returns & Refunds" },
  gizlilik: { tr: "Gizlilik Politikası", en: "Privacy Policy" },
};

export type LegalDoc = {
  slug: LegalSlug;
  title: { tr: string; en: string };
  body: { tr: string; en: string };
  updatedAt: string;
};

const FILENAME = "legal.json";

const KVKK_TR = `Mercan Gümüş ("Şirket") olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") kapsamında veri sorumlusu sıfatıyla, web sitemiz üzerinden topladığımız kişisel verilerinizi aşağıdaki şekilde işliyoruz.

1. İşlenen kişisel veriler:
Ad, soyad, e-posta, telefon, teslimat adresi, sipariş geçmişi, IP adresi ve site kullanım istatistikleri.

2. İşlenme amacı:
Siparişlerinizin alınması, hazırlanması ve teslim edilmesi; fatura düzenlenmesi; müşteri destek hizmetlerinin sunulması; yasal yükümlülüklerin yerine getirilmesi.

3. Aktarılan üçüncü kişiler:
Kargo firmaları (teslimat); e-fatura entegratörü (yasal); ödeme altyapı sağlayıcıları (kart/havale doğrulama).

4. Saklama süresi:
Sipariş verileri 10 yıl (Vergi Usul Kanunu); pazarlama verileri açık rızanız geri alınana kadar.

5. Haklarınız:
KVKK m.11 gereği bilgi alma, düzeltme, silme ve veri taşınabilirliği haklarınızı kullanabilirsiniz. Talepleriniz için: info@mercangumus.com

Bu metin Sprint 5'te düzenlenebilir hale getirilmiştir — gerçek hukuki dosyalama öncesi avukat onayı alınması önerilir.`;

const KVKK_EN = `Mercan Silver ("Company") processes the personal data collected through our website as a data controller under Turkey's Personal Data Protection Law (KVKK No. 6698).

1. Data collected:
Name, surname, email, phone, delivery address, order history, IP address, browsing statistics.

2. Purpose:
Order processing, fulfillment, invoicing, customer support, legal compliance.

3. Third-party transfers:
Courier companies (delivery), e-invoice integrator (legal), payment infrastructure providers.

4. Retention:
Order records 10 years (Tax Procedure Law); marketing data until consent is withdrawn.

5. Your rights:
Under KVKK Art.11 you may request access, correction, deletion, and portability. Contact: info@mercangumus.com

This is a Sprint 5 placeholder — please have your lawyer review before publication.`;

const SEED: LegalDoc[] = [
  {
    slug: "kvkk",
    title: LEGAL_LABELS.kvkk,
    body: { tr: KVKK_TR, en: KVKK_EN },
    updatedAt: "2026-05-15T00:00:00.000Z",
  },
  {
    slug: "mesafeli-satis",
    title: LEGAL_LABELS["mesafeli-satis"],
    body: {
      tr: `MESAFELİ SATIŞ SÖZLEŞMESİ\n\n1. Taraflar:\nSatıcı: Mercan Gümüş — İzmir, Türkiye\nAlıcı: Web sitemizden sipariş veren müşteri.\n\n2. Konu:\nBu sözleşme, alıcının satıcıya ait web sitesi üzerinden elektronik ortamda sipariş verdiği ürünlerin satışı ve teslimi ile ilgili tarafların hak ve yükümlülüklerini düzenler.\n\n3. Cayma hakkı:\nAlıcı, ürünü teslim aldığı tarihten itibaren 14 gün içinde herhangi bir gerekçe göstermeksizin sözleşmeden cayma hakkına sahiptir.\n\n4. İade koşulları:\nÜrün kullanılmamış, orijinal ambalajında ve fatura ile birlikte iade edilmelidir.\n\nBu metin örnek niteliğindedir — yayın öncesi avukat onayı alınmalıdır.`,
      en: `DISTANCE SALES AGREEMENT\n\n1. Parties:\nSeller: Mercan Silver — İzmir, Turkey\nBuyer: Customer placing an order on our website.\n\n2. Subject:\nThis agreement governs the rights and obligations of parties regarding electronic orders.\n\n3. Right of withdrawal:\nThe buyer has the right to withdraw within 14 days from delivery without reason.\n\n4. Return conditions:\nProduct must be unused, in original packaging, returned with invoice.\n\nPlaceholder — please have your lawyer review before publication.`,
    },
    updatedAt: "2026-05-15T00:00:00.000Z",
  },
  {
    slug: "iade",
    title: LEGAL_LABELS.iade,
    body: {
      tr: `İADE VE CAYMA HAKKI\n\n• Ürünlerimizi teslim aldığınız tarihten itibaren 14 gün içinde koşulsuz iade edebilirsiniz.\n• İade edeceğiniz ürün kullanılmamış, hijyenik koşullarını korumuş, orijinal ambalajında ve fatura ile birlikte olmalıdır.\n• Kişiselleştirilmiş ürünler (isim/tarih kazıması yapılan parçalar) iade kapsamı dışındadır.\n• İade kargo ücreti tarafımızca karşılanır.\n\nİade başvurusu için: info@mercangumus.com veya WhatsApp Destek.`,
      en: `RETURNS & REFUNDS\n\n• You may return any product unconditionally within 14 days of delivery.\n• Returned products must be unused, hygienic, in original packaging, with invoice.\n• Personalized items (engraved with name/date) are non-returnable.\n• Return shipping is covered by us.\n\nContact: info@mercangumus.com or WhatsApp Support.`,
    },
    updatedAt: "2026-05-15T00:00:00.000Z",
  },
  {
    slug: "gizlilik",
    title: LEGAL_LABELS.gizlilik,
    body: {
      tr: `GİZLİLİK POLİTİKASI\n\nKişisel verileriniz Mercan Gümüş tarafından güvenli sunucularda saklanır. Üçüncü taraflarla yalnızca yasal zorunluluk veya hizmet ifası (kargo, ödeme) durumunda paylaşılır.\n\nÇerez politikası:\n• Zorunlu çerezler (oturum yönetimi)\n• Analitik çerezler (anonim trafik analizi)\n• Pazarlama çerezleri (açık rızanız ile)\n\nDetaylı bilgi: [KVKK Metni](/yasal/kvkk)`,
      en: `PRIVACY POLICY\n\nYour personal data is stored on secure servers by Mercan Silver. Shared with third parties only for legal compliance or service delivery (shipping, payment).\n\nCookies:\n• Essential (session management)\n• Analytics (anonymous traffic)\n• Marketing (with your explicit consent)\n\nDetails: [Data Protection Notice](/yasal/kvkk)`,
    },
    updatedAt: "2026-05-15T00:00:00.000Z",
  },
];

async function read(): Promise<LegalDoc[]> {
  return readJsonStore<LegalDoc[]>(FILENAME, []);
}

async function write(docs: LegalDoc[]) {
  await writeJsonStore(FILENAME, docs);
}

async function ensureSeed() {
  const existing = await read();
  if (existing.length > 0) return existing;
  await write(SEED);
  return SEED;
}

export async function listLegalDocs() {
  return ensureSeed();
}

export async function getLegalDoc(slug: LegalSlug) {
  const all = await ensureSeed();
  return all.find((d) => d.slug === slug);
}

export async function saveLegalDocInStore(
  slug: LegalSlug,
  body: { tr: string; en: string }
) {
  const all = await ensureSeed();
  const idx = all.findIndex((d) => d.slug === slug);
  if (idx < 0) throw new Error("Doc not found");
  all[idx] = { ...all[idx], body, updatedAt: new Date().toISOString() };
  await write(all);
  return all[idx];
}
