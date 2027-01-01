import { createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "dhap_session";
export const SESSION_DAYS = 30;

type Payload = { uid: number; exp: number };

function signature(body: string, secret: string): Buffer {
  return createHmac("sha256", secret).update(body).digest();
}

export function createToken(uid: number, secret: string, now = Date.now()): string {
  const payload: Payload = { uid, exp: now + SESSION_DAYS * 86_400_000 };
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${signature(body, secret).toString("base64url")}`;
}

/** Returns the user id, or null if the token is missing, changed or expired. */
export function readToken(token: string | undefined, secret: string, now = Date.now()): number | null {
  const [body, mac, extra] = token?.split(".") ?? [];
  if (!body || !mac || extra !== undefined) return null;

  const given = Buffer.from(mac, "base64url");
  const expected = signature(body, secret);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;

  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString()) as Payload;
    return Number.isInteger(payload.uid) && payload.exp > now ? payload.uid : null;
  } catch {
    return null;
  }
}
