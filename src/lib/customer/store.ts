import "server-only";
import { pbkdf2Sync, randomBytes, timingSafeEqual } from "node:crypto";
import { readJsonStore, writeJsonStore } from "../file-store";

export type CustomerAddress = {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  district: string;
  postcode?: string;
  isDefault?: boolean;
};

export type Customer = {
  id: string;
  email: string;
  passwordHash: string;
  passwordSalt: string;
  name: string;
  phone: string;
  addresses: CustomerAddress[];
  createdAt: string;
  emailVerifiedAt?: string;
};

const FILENAME = "customers.json";

const ITERATIONS = 100_000;
const KEYLEN = 32;
const DIGEST = "sha256";

function hashPassword(password: string, salt: string): string {
  return pbkdf2Sync(password, salt, ITERATIONS, KEYLEN, DIGEST).toString("hex");
}

export function createHash(password: string) {
  const salt = randomBytes(16).toString("hex");
  return { salt, hash: hashPassword(password, salt) };
}

export function verifyPassword(
  password: string,
  hash: string,
  salt: string
): boolean {
  try {
    const candidate = hashPassword(password, salt);
    return timingSafeEqual(Buffer.from(candidate), Buffer.from(hash));
  } catch {
    return false;
  }
}

async function read(): Promise<Customer[]> {
  return readJsonStore<Customer[]>(FILENAME, []);
}

async function write(items: Customer[]) {
  await writeJsonStore(FILENAME, items);
}

export async function findCustomerByEmail(email: string) {
  const all = await read();
  return all.find((c) => c.email.toLowerCase() === email.toLowerCase());
}

export async function findCustomerById(id: string) {
  const all = await read();
  return all.find((c) => c.id === id);
}

export async function createCustomer(input: {
  email: string;
  password: string;
  name: string;
  phone: string;
}): Promise<Customer> {
  const existing = await findCustomerByEmail(input.email);
  if (existing) throw new Error("Bu e-posta ile zaten bir hesap var.");
  const { salt, hash } = createHash(input.password);
  const customer: Customer = {
    id: `cust-${Date.now().toString(36)}-${Math.random()
      .toString(36)
      .slice(2, 6)}`,
    email: input.email.toLowerCase().trim(),
    passwordHash: hash,
    passwordSalt: salt,
    name: input.name.trim(),
    phone: input.phone.trim(),
    addresses: [],
    createdAt: new Date().toISOString(),
  };
  const all = await read();
  all.push(customer);
  await write(all);
  return customer;
}

export async function updateCustomer(
  id: string,
  patch: Partial<Pick<Customer, "name" | "phone">>
) {
  const all = await read();
  const idx = all.findIndex((c) => c.id === id);
  if (idx < 0) throw new Error("Müşteri bulunamadı");
  all[idx] = { ...all[idx], ...patch };
  await write(all);
  return all[idx];
}

export async function upsertCustomerAddress(
  customerId: string,
  addr: Omit<CustomerAddress, "id"> & { id?: string }
) {
  const all = await read();
  const idx = all.findIndex((c) => c.id === customerId);
  if (idx < 0) throw new Error("Müşteri bulunamadı");
  const c = all[idx];
  const id =
    addr.id ?? `addr-${Date.now().toString(36)}-${Math.random()
      .toString(36)
      .slice(2, 5)}`;
  const next: CustomerAddress = { ...addr, id };

  // Eğer default işaretlendiyse diğerlerini sıfırla
  if (next.isDefault) {
    c.addresses = c.addresses.map((a) => ({ ...a, isDefault: false }));
  }

  const existing = c.addresses.findIndex((a) => a.id === id);
  if (existing >= 0) {
    c.addresses[existing] = next;
  } else {
    // İlk adres otomatik default
    if (c.addresses.length === 0) next.isDefault = true;
    c.addresses.push(next);
  }
  all[idx] = c;
  await write(all);
  return next;
}

export async function deleteCustomerAddress(customerId: string, addrId: string) {
  const all = await read();
  const idx = all.findIndex((c) => c.id === customerId);
  if (idx < 0) return;
  all[idx].addresses = all[idx].addresses.filter((a) => a.id !== addrId);
  // Hiç default kalmadıysa ilk olanı default yap
  if (all[idx].addresses.length > 0 && !all[idx].addresses.some((a) => a.isDefault)) {
    all[idx].addresses[0].isDefault = true;
  }
  await write(all);
}

export async function changeCustomerPassword(
  id: string,
  currentPassword: string,
  newPassword: string
) {
  const all = await read();
  const idx = all.findIndex((c) => c.id === id);
  if (idx < 0) throw new Error("Müşteri bulunamadı");
  const c = all[idx];
  if (!verifyPassword(currentPassword, c.passwordHash, c.passwordSalt)) {
    throw new Error("Mevcut şifre hatalı.");
  }
  const { salt, hash } = createHash(newPassword);
  all[idx] = { ...c, passwordHash: hash, passwordSalt: salt };
  await write(all);
}
