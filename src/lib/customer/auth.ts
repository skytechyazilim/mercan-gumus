import "server-only";
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";
import {
  findCustomerByEmail,
  findCustomerById,
  verifyPassword,
} from "./store";

const COOKIE = "mercan_customer";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 gün

function secret() {
  return (
    process.env.CUSTOMER_SECRET ??
    process.env.ADMIN_SECRET ??
    "mercan-dev-customer-secret"
  );
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

function verify(payload: string, sig: string) {
  try {
    return timingSafeEqual(Buffer.from(sign(payload)), Buffer.from(sig));
  } catch {
    return false;
  }
}

function makeToken(customerId: string) {
  const payload = `${customerId}.${Date.now()}`;
  return `${payload}.${sign(payload)}`;
}

function parseToken(token: string): string | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [id, ts, sig] = parts;
  if (!id || !ts || !sig) return null;
  if (!verify(`${id}.${ts}`, sig)) return null;
  const issuedAt = Number(ts);
  if (!issuedAt || Date.now() - issuedAt > MAX_AGE * 1000) return null;
  return id;
}

export async function getCustomerSession() {
  const c = await cookies();
  const token = c.get(COOKIE)?.value;
  if (!token) return null;
  const id = parseToken(token);
  if (!id) return null;
  const customer = await findCustomerById(id);
  if (!customer) return null;
  // Hassas alanları döndürme — sayfada gösterilecek olanlar
  return {
    id: customer.id,
    email: customer.email,
    name: customer.name,
    phone: customer.phone,
    addresses: customer.addresses,
    createdAt: customer.createdAt,
  };
}

export async function setCustomerSession(customerId: string) {
  const c = await cookies();
  c.set(COOKIE, makeToken(customerId), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function clearCustomerSession() {
  const c = await cookies();
  c.set(COOKIE, "", { path: "/", maxAge: 0 });
}

export async function loginWithCredentials(email: string, password: string) {
  const customer = await findCustomerByEmail(email);
  if (!customer) return null;
  if (!verifyPassword(password, customer.passwordHash, customer.passwordSalt)) {
    return null;
  }
  return customer;
}
