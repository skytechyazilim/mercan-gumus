import "server-only";
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE = "mercan_admin";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 gün

function secret() {
  return process.env.ADMIN_SECRET ?? "mercan-dev-secret-CHANGE-IN-PROD";
}

export function adminPassword() {
  return process.env.ADMIN_PASSWORD ?? "mercan2026";
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

function verify(payload: string, sig: string) {
  const expected = sign(payload);
  try {
    return timingSafeEqual(Buffer.from(expected), Buffer.from(sig));
  } catch {
    return false;
  }
}

export function makeToken() {
  const payload = String(Date.now());
  return `${payload}.${sign(payload)}`;
}

export function isTokenValid(token: string | undefined) {
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  if (!verify(payload, sig)) return false;
  const issuedAt = Number(payload);
  if (!issuedAt || Date.now() - issuedAt > MAX_AGE * 1000) return false;
  return true;
}

export async function getSession() {
  const c = await cookies();
  const token = c.get(COOKIE)?.value;
  return { authenticated: isTokenValid(token) };
}

export async function setSession() {
  const c = await cookies();
  c.set(COOKIE, makeToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: MAX_AGE,
  });
}

export async function clearSession() {
  const c = await cookies();
  c.set(COOKIE, "", { path: "/admin", maxAge: 0 });
}
