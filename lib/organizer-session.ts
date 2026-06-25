import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "momentos_organizer";
const DAY_MS = 24 * 60 * 60 * 1000;

function sign(payload: string): string {
  const secret = process.env.SESSION_SECRET!;
  return createHmac("sha256", secret).update(payload).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

// Token format: "<expiresAtMs>.<hmac(expiresAtMs)>" — there's no organizer
// identity to encode (one shared PIN, not a multi-user system), so the only
// thing worth signing is the expiry, to stop a guest from forging/extending it.
function buildToken(expiresAtMs: number): string {
  const payload = String(expiresAtMs);
  return `${payload}.${sign(payload)}`;
}

function verifyToken(token: string | undefined): boolean {
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  if (!safeEqual(sign(payload), signature)) return false;
  const expiresAtMs = Number(payload);
  if (!Number.isFinite(expiresAtMs)) return false;
  return Date.now() < expiresAtMs;
}

export async function createOrganizerSession(): Promise<void> {
  const expiresAtMs = Date.now() + DAY_MS;
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, buildToken(expiresAtMs), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24,
  });
}

export async function isOrganizerSession(): Promise<boolean> {
  const cookieStore = await cookies();
  return verifyToken(cookieStore.get(COOKIE_NAME)?.value);
}
