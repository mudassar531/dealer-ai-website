import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Minimal password login for the /admin lead inbox.
 * The password lives in the ADMIN_PASSWORD environment variable (Vercel → Settings → Environment Variables).
 * Sessions are signed with that password, so changing it signs everyone out.
 */

export const SESSION_COOKIE = "admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

const secret = () => process.env.ADMIN_PASSWORD ?? "";

export function adminConfigured() {
  return secret().length >= 8;
}

function sign(exp: number) {
  return createHmac("sha256", secret()).update(`admin-session:${exp}`).digest("hex");
}

export function createSessionValue() {
  const exp = Date.now() + SESSION_MAX_AGE * 1000;
  return `${exp}.${sign(exp)}`;
}

export function verifySessionValue(value: string | undefined) {
  if (!adminConfigured() || !value) return false;
  const [expStr, sig] = value.split(".");
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Date.now() || !sig) return false;
  const expected = Buffer.from(sign(exp));
  const given = Buffer.from(sig);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

export function checkPassword(input: string) {
  if (!adminConfigured()) return false;
  const digest = (v: string) => createHmac("sha256", "admin-password-check").update(v).digest();
  return timingSafeEqual(digest(input), digest(secret()));
}

export async function isAdmin() {
  const jar = await cookies();
  return verifySessionValue(jar.get(SESSION_COOKIE)?.value);
}
