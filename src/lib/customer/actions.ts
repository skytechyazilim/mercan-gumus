"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  createCustomer,
  updateCustomer,
  upsertCustomerAddress,
  deleteCustomerAddress,
  changeCustomerPassword,
} from "./store";
import {
  setCustomerSession,
  clearCustomerSession,
  loginWithCredentials,
  getCustomerSession,
} from "./auth";

function str(v: FormDataEntryValue | null) {
  return String(v ?? "").trim();
}
function bool(v: FormDataEntryValue | null) {
  return v === "on" || v === "true" || v === "1";
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function registerCustomer(formData: FormData) {
  const email = str(formData.get("email")).toLowerCase();
  const password = str(formData.get("password"));
  const name = str(formData.get("name"));
  const phone = str(formData.get("phone"));
  const kvkk = bool(formData.get("kvkk"));
  const next = str(formData.get("next")) || "/hesabim";

  if (!EMAIL.test(email)) {
    redirect(
      `/uye-ol?error=${encodeURIComponent("Geçerli bir e-posta girin.")}&next=${encodeURIComponent(next)}`
    );
  }
  if (password.length < 8) {
    redirect(
      `/uye-ol?error=${encodeURIComponent("Şifre en az 8 karakter olmalı.")}&next=${encodeURIComponent(next)}`
    );
  }
  if (!name || !phone) {
    redirect(
      `/uye-ol?error=${encodeURIComponent("Ad ve telefon zorunlu.")}&next=${encodeURIComponent(next)}`
    );
  }
  if (!kvkk) {
    redirect(
      `/uye-ol?error=${encodeURIComponent("KVKK onayı zorunlu.")}&next=${encodeURIComponent(next)}`
    );
  }

  try {
    const c = await createCustomer({ email, password, name, phone });
    await setCustomerSession(c.id);
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Kayıt başarısız";
    redirect(`/uye-ol?error=${encodeURIComponent(msg)}&next=${encodeURIComponent(next)}`);
  }
  revalidatePath("/", "layout");
  redirect(next);
}

export async function loginCustomer(formData: FormData) {
  const email = str(formData.get("email")).toLowerCase();
  const password = str(formData.get("password"));
  const next = str(formData.get("next")) || "/hesabim";

  if (!EMAIL.test(email) || !password) {
    redirect(
      `/giris?error=${encodeURIComponent("E-posta veya şifre eksik.")}&next=${encodeURIComponent(next)}`
    );
  }

  const c = await loginWithCredentials(email, password);
  if (!c) {
    redirect(
      `/giris?error=${encodeURIComponent("E-posta veya şifre hatalı.")}&next=${encodeURIComponent(next)}`
    );
  }
  await setCustomerSession(c!.id);
  revalidatePath("/", "layout");
  redirect(next);
}

export async function logoutCustomer() {
  await clearCustomerSession();
  revalidatePath("/", "layout");
  redirect("/");
}

async function requireCustomer() {
  const session = await getCustomerSession();
  if (!session) redirect("/giris");
  return session;
}

export async function updateProfile(formData: FormData) {
  const session = await requireCustomer();
  const name = str(formData.get("name"));
  const phone = str(formData.get("phone"));
  if (!name || !phone) {
    redirect(`/hesabim?error=${encodeURIComponent("Ad ve telefon boş bırakılamaz.")}`);
  }
  await updateCustomer(session.id, { name, phone });
  revalidatePath("/hesabim");
  redirect("/hesabim?ok=profil");
}

export async function saveAddress(formData: FormData) {
  const session = await requireCustomer();
  const id = str(formData.get("id")) || undefined;
  const label = str(formData.get("label")) || "Adresim";
  const fullName = str(formData.get("fullName"));
  const phone = str(formData.get("phone"));
  const address = str(formData.get("address"));
  const city = str(formData.get("city"));
  const district = str(formData.get("district"));
  const postcode = str(formData.get("postcode")) || undefined;
  const isDefault = bool(formData.get("isDefault"));

  if (!fullName || !address || !city || !district) {
    redirect("/hesabim/adresler?error=missing");
  }

  await upsertCustomerAddress(session.id, {
    id,
    label,
    fullName,
    phone,
    address,
    city,
    district,
    postcode,
    isDefault,
  });
  revalidatePath("/hesabim/adresler");
  redirect("/hesabim/adresler?ok=1");
}

export async function removeAddress(formData: FormData) {
  const session = await requireCustomer();
  const id = str(formData.get("id"));
  if (id) {
    await deleteCustomerAddress(session.id, id);
    revalidatePath("/hesabim/adresler");
  }
  redirect("/hesabim/adresler?ok=del");
}

export async function changePassword(formData: FormData) {
  const session = await requireCustomer();
  const current = str(formData.get("current"));
  const next = str(formData.get("next"));
  if (next.length < 8) {
    redirect(
      `/hesabim?error=${encodeURIComponent("Yeni şifre en az 8 karakter olmalı.")}`
    );
  }
  try {
    await changeCustomerPassword(session.id, current, next);
  } catch (e) {
    const msg = e instanceof Error ? e.message : "İşlem başarısız";
    redirect(`/hesabim?error=${encodeURIComponent(msg)}`);
  }
  redirect("/hesabim?ok=sifre");
}
