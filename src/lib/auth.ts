import { createHmac, scryptSync, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

/**
 * Admin authentication helpers (Node runtime only).
 * - The admin password is never stored in plain text: .env.local holds
 *   ADMIN_PASSWORD_HASH as "saltHex:hashHex" (scrypt).
 * - Sessions are stateless signed tokens: "v1.<expMs>.<hmac>" in an
 *   httpOnly cookie, signed with SESSION_SECRET, valid for 7 days.
 */

export const SESSION_COOKIE = "admin_session";
const SESSION_TTL_MS = 7 * 24 * 3600 * 1000;

function sessionSecret(): string {
  return process.env.SESSION_SECRET || "";
}

export function verifyPassword(password: string): boolean {
  const stored = process.env.ADMIN_PASSWORD_HASH || "";
  const sep = stored.indexOf(":");
  if (sep < 0) return false;
  const salt = Buffer.from(stored.slice(0, sep), "hex");
  const expected = Buffer.from(stored.slice(sep + 1), "hex");
  if (salt.length === 0 || expected.length === 0) return false;
  const actual = scryptSync(password, salt, expected.length);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function createSessionToken(): string {
  const payload = "v1." + (Date.now() + SESSION_TTL_MS);
  const sig = createHmac("sha256", sessionSecret()).update(payload).digest("base64url");
  return payload + "." + sig;
}

export function verifySessionToken(token: string | undefined | null): boolean {
  if (!token || !sessionSecret()) return false;
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return false;
  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const payload = parts[0] + "." + parts[1];
  const expected = createHmac("sha256", sessionSecret()).update(payload).digest();
  let actual: Buffer;
  try {
    actual = Buffer.from(parts[2], "base64url");
  } catch {
    return false;
  }
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

export const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/",
  maxAge: SESSION_TTL_MS / 1000,
};
