# Mercan Gümüş

925 ayar gümüş takı e-ticaret platformu. İzmir, Türkiye.

**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind v4 · Prisma · next-intl · Zustand · Vercel

---

## Vercel Demo Deploy

1. Bu repo'yu GitHub'a push et.
2. Vercel dashboard → **Add New… → Project** → GitHub repo'yu import et. Next.js otomatik tespit edilir.
3. **Storage** sekmesinden bir **Blob Store** oluştur, `BLOB_READ_WRITE_TOKEN`'ı kopyala.
4. Aşağıdaki env vars'ı **Project Settings → Environment Variables**'a ekle:

   | Var | Değer |
   |---|---|
   | `ADMIN_PASSWORD` | `mercan2026` (demo) |
   | `ADMIN_SECRET` | 32+ karakter rastgele string |
   | `NEXT_PUBLIC_SITE_URL` | Vercel preview URL'i (örn. `https://mercan-gumus.vercel.app`) |
   | `NEXT_PUBLIC_BRAND_NAME` | `Mercan Gümüş` |
   | `NEXT_PUBLIC_WHATSAPP_NUMBER` | `905555555555` (placeholder) |
   | `BLOB_READ_WRITE_TOKEN` | 3. adımdan kopyaladığın token |

5. **Deploy**'a bas. ~1 dk sonra preview URL hazır.

**Demo sınırları:** Admin değişiklikleri Lambda yaşam süresince kalır, cold start'ta seed'e döner. Ödemeler mock (gerçek tahsilat yok). E-fatura ve kupon sistemi demo dışında.

Production'a geçiş için: Neon Postgres provisioning + Prisma migration + gerçek banka SDK'ları gerekir.

---

## Hızlı Başlangıç

```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000
```

Admin paneli: <http://localhost:3000/admin/giris> (varsayılan şifre `mercan2026`).

## Tamamlanan Sprint'ler

- ✅ **Sprint 1** — Proje iskeleti, tema token'ları, i18n routing, Prisma şeması
- ✅ **Sprint 2** — Anasayfa, kategori, ürün detay (5 dil)
- ✅ **Sprint 3** — Sepet drawer + sepet sayfası + checkout (WhatsApp/Havale)
- ✅ **Sprint 4** — Admin: auth + dashboard + ürün CRUD
- ✅ **Sprint 5** — Admin: sipariş yönetimi, müşteri profilleri, yasal metin editörü
- ✅ **Sprint 6** — Görsel yükleme (local/Vercel Blob) + kategori CRUD
- ✅ **Sprint 7** — 6 banka POS adapter pattern + BIN routing + checkout kart akışı
- ✅ **Sprint 8** — SEO (sitemap/robots/OG), README, .env.example

## Dizin Yapısı

```
src/
├── app/
│   ├── layout.tsx              # Root <html><body> + fonts
│   ├── [locale]/               # 5 dil public site (TR/EN/ES/RU/DE)
│   │   ├── page.tsx            # Anasayfa
│   │   ├── kategori/[slug]/    # Kategori listeleme
│   │   ├── urun/[slug]/        # Ürün detay
│   │   ├── sepet/              # Sepet
│   │   ├── odeme/              # Checkout (kart/WhatsApp/havale)
│   │   └── yasal/[slug]/       # KVKK / Mesafeli Satış / İade / Gizlilik
│   ├── admin/                  # Yönetim paneli (locale yok)
│   │   ├── giris/              # Login
│   │   ├── dev-login/          # Dev shortcut (production'da 404)
│   │   ├── cikis/              # Logout
│   │   └── (authed)/           # Auth-gated route group
│   │       ├── page.tsx        # Dashboard
│   │       ├── urunler/        # Ürün CRUD
│   │       ├── kategoriler/    # Kategori CRUD
│   │       ├── siparisler/     # Sipariş yönetimi + durum geçişleri
│   │       ├── musteriler/     # Müşteri profilleri
│   │       ├── odeme/          # Banka POS sağlayıcı yönetimi
│   │       └── yasal/          # Yasal metin editörü
│   ├── api/
│   │   ├── admin/upload/       # Görsel yükleme (Blob veya local)
│   │   └── payment/init/       # Kart ödeme orchestrator
│   ├── sitemap.ts              # /sitemap.xml
│   ├── robots.ts               # /robots.txt
│   └── opengraph-image.tsx     # Default OG image (holografik gradient)
├── components/                 # UI bileşenleri (cart/admin/product/layout)
├── lib/
│   ├── admin/                  # auth, store, actions, customers
│   ├── cart/                   # Zustand sepet store
│   ├── payments/               # 6 banka adapter + BIN router + mock
│   ├── categories.ts           # Statik kategori tanımları
│   ├── demo-products.ts        # Seed ürün verisi
│   └── products.ts             # Demo + admin ürün merger
├── i18n/                       # next-intl yapılandırma
├── messages/                   # 5 dil JSON
└── proxy.ts                    # next-intl middleware (Next 16 rename)

prisma/schema.prisma            # PostgreSQL şeması
.data/                          # JSON persistence (production'da DB ile değişir)
public/uploads/                 # Local görsel yüklemeleri (Vercel Blob fallback)
```

## Marka Tasarım Dili

**Estetik:** Modern lüks · holografik/sedefli pastel.

**Palet:**
- Holografik gradient: pembe `#F8C8DC` → mavi `#C7E0F4` → lavanta `#E1D5F2` → krem `#F4E1B8`
- Gümüş tonları: `#D9D9DD` → `#F0F0F2`
- Metin: `#1A1A1A` · Zemin: `#FAFAFA`

**Tipografi:**
- Başlık: **Bodoni Moda**
- Gövde: **Inter**
- Vurgu: **Cormorant** italic

## Çoklu Dil

- 5 dil: TR (varsayılan) / EN / ES / RU / DE
- URL prefix `as-needed`: TR için prefix yok, diğerleri `/en/...`, `/es/...` vs.
- Tarayıcı dilinden otomatik algılama + manuel değiştirme (header dropdown)

## Persistence Modeli

İki aşamalı:

1. **Dev / Preview** (şu an) — Veri `.data/*.json` dosyalarında. Veritabanı kurulumu gerektirmez.
2. **Production** — Aynı arayüzler arkasında Prisma + Neon Postgres'e geçilir. Şema `prisma/schema.prisma`'da hazır.

## Banka POS Adapter'ları

6 banka için `src/lib/payments/adapters/` altında stub'lar. BIN'e göre yönlendirme `src/lib/payments/bin-router.ts`.

**Üretim entegrasyonu:**
1. Banka ile sözleşme + test ortamı bilgileri
2. `.env`'ye merchant id / terminal id / store key
3. İlgili adapter'da `init()` metodunu banka SDK'sıyla doldur
4. `/admin/odeme`'den "Canlı" moda al

**Test kartları (mock adapter):**
- `4242 4242 4242 4242` — başarılı
- `5555 5555 5555 4444` — 3D Secure yönlendirme
- `4111 1111 1111 1111` — yetersiz bakiye

## Ortam Değişkenleri

`.env.example` dosyasına bakın. Üretim için zorunlu:
- `ADMIN_PASSWORD`, `ADMIN_SECRET`
- `DATABASE_URL` (Neon)
- `BLOB_READ_WRITE_TOKEN` (görsel)
- `NEXT_PUBLIC_WHATSAPP_NUMBER`
- Her banka için credentials

## Çalıştırma Komutları

```bash
npm run dev          # Turbopack ile geliştirme sunucusu
npm run build        # Üretim build
npm run start        # Production sunucusu
npm run lint         # ESLint
npm run db:generate  # Prisma client üret
npm run db:push      # Şemayı DB'ye gönder (dev)
npm run db:migrate   # Migration oluştur
npm run db:studio    # Prisma Studio
```

## Lisans

Müşteriye (Mercan Gümüş) özel olarak hazırlanmıştır.
