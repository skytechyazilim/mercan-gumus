"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  upsertAdminProduct,
  deleteAdminProduct,
  slugify,
} from "./store";
import { getSession } from "./auth";
import {
  updateOrderStatusInStore,
  type OrderStatus,
} from "./orders-store";
import { saveLegalDocInStore, type LegalSlug } from "./legal-store";
import {
  upsertAdminCategory,
  deleteAdminCategory,
} from "./categories-store";
import {
  updateProviderSetting,
} from "@/lib/payments/provider-settings";
import type { ProviderKey } from "@/lib/payments/types";

async function requireAdmin() {
  const { authenticated } = await getSession();
  if (!authenticated) redirect("/admin/giris");
}

function num(v: FormDataEntryValue | null, fallback = 0) {
  const n = Number(v ?? "");
  return Number.isFinite(n) ? n : fallback;
}

function str(v: FormDataEntryValue | null) {
  return String(v ?? "").trim();
}

function bool(v: FormDataEntryValue | null) {
  return v === "on" || v === "true" || v === "1";
}

export async function saveProduct(formData: FormData) {
  await requireAdmin();

  const id = str(formData.get("id")) || undefined;
  const titleTr = str(formData.get("titleTr"));
  const titleEn = str(formData.get("titleEn")) || titleTr;
  const descTr = str(formData.get("descTr"));
  const descEn = str(formData.get("descEn"));
  const category = str(formData.get("category"));
  const basePrice = num(formData.get("basePrice"));
  const compareAt = num(formData.get("compareAtPrice"), 0);
  const imageUrl = str(formData.get("imageUrl"));
  const karat = str(formData.get("karat")) || "925";
  const stoneType = str(formData.get("stoneType")) || undefined;
  const stock = num(formData.get("stock"), 0);
  const isActive = bool(formData.get("isActive"));
  const isFeatured = bool(formData.get("isFeatured"));
  const isNew = bool(formData.get("isNew"));
  const customSlug = str(formData.get("slug"));
  const slug = customSlug ? slugify(customSlug) : slugify(titleTr);

  if (!titleTr || !category || basePrice <= 0 || !imageUrl) {
    redirect(
      `/admin/urunler/${id ?? "yeni"}?error=${encodeURIComponent(
        "Zorunlu alanlar eksik (başlık, kategori, fiyat, görsel)."
      )}`
    );
  }

  await upsertAdminProduct({
    id,
    slug,
    title: { tr: titleTr, en: titleEn },
    description:
      descTr || descEn ? { tr: descTr, en: descEn || descTr } : undefined,
    category,
    basePrice,
    compareAtPrice: compareAt > 0 ? compareAt : undefined,
    imageUrl,
    karat,
    stoneType,
    stock,
    isActive,
    isFeatured,
    isNew,
  });

  revalidatePath("/", "layout");
  redirect("/admin/urunler?ok=1");
}

export async function removeProduct(formData: FormData) {
  await requireAdmin();
  const id = str(formData.get("id"));
  if (id) {
    await deleteAdminProduct(id);
    revalidatePath("/", "layout");
  }
  redirect("/admin/urunler?ok=del");
}

export async function changeOrderStatus(formData: FormData) {
  await requireAdmin();
  const id = str(formData.get("id"));
  const status = str(formData.get("status")) as OrderStatus;
  const note = str(formData.get("note")) || undefined;
  if (!id || !status) {
    redirect("/admin/siparisler?error=missing");
  }
  try {
    await updateOrderStatusInStore(id, status, note);
    revalidatePath(`/admin/siparisler/${id}`);
    revalidatePath("/admin/siparisler");
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Hata";
    redirect(
      `/admin/siparisler/${id}?error=${encodeURIComponent(msg)}`
    );
  }
  redirect(`/admin/siparisler/${id}?ok=1`);
}

export async function saveCategory(formData: FormData) {
  await requireAdmin();
  const id = str(formData.get("id")) || undefined;
  const parent = str(formData.get("parent"));
  const nameTr = str(formData.get("nameTr"));
  const nameEn = str(formData.get("nameEn")) || nameTr;
  const customSlug = str(formData.get("slug"));
  const slug = customSlug ? slugify(customSlug) : slugify(nameTr);

  if (!parent || !nameTr) {
    redirect("/admin/kategoriler?error=missing");
  }
  await upsertAdminCategory({
    id,
    parent,
    slug,
    name: { tr: nameTr, en: nameEn },
  });
  revalidatePath("/", "layout");
  redirect("/admin/kategoriler?ok=1");
}

export async function removeCategory(formData: FormData) {
  await requireAdmin();
  const id = str(formData.get("id"));
  if (id) {
    await deleteAdminCategory(id);
    revalidatePath("/", "layout");
  }
  redirect("/admin/kategoriler?ok=del");
}

export async function toggleProvider(formData: FormData) {
  await requireAdmin();
  const key = str(formData.get("key")) as ProviderKey;
  const action = str(formData.get("action"));
  if (!key) redirect("/admin/odeme");
  if (action === "enable") {
    await updateProviderSetting(key, { enabled: true });
  } else if (action === "disable") {
    await updateProviderSetting(key, { enabled: false });
  } else if (action === "testOn") {
    await updateProviderSetting(key, { testMode: true });
  } else if (action === "testOff") {
    await updateProviderSetting(key, { testMode: false });
  }
  revalidatePath("/admin/odeme");
  redirect("/admin/odeme?ok=1");
}

export async function saveLegalDoc(formData: FormData) {
  await requireAdmin();
  const slug = str(formData.get("slug")) as LegalSlug;
  const tr = str(formData.get("bodyTr"));
  const en = str(formData.get("bodyEn"));
  if (!slug || !tr) {
    redirect(`/admin/yasal/${slug}?error=missing`);
  }
  await saveLegalDocInStore(slug, { tr, en });
  revalidatePath("/", "layout");
  redirect(`/admin/yasal/${slug}?ok=1`);
}
