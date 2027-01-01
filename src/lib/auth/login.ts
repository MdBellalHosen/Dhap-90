import "server-only";

import { createHash, createHmac, timingSafeEqual } from "node:crypto";

import { and, asc, desc, eq, gt, lt, sql } from "drizzle-orm";

import { getDb } from "@/db";
import { loginAttempts, users } from "@/db/schema";
import { authEnv } from "@/lib/env";

import { verifyPassword } from "./password";
import { lockedUntil, MAX_FAILURES } from "./throttle";

export type LoginResult =
  | { ok: true; uid: number; secret: string }
  | { ok: false; reason: "wrong" }
  | { ok: false; reason: "locked"; minutes: number };

function sameText(a: string, b: string): boolean {
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(a), digest(b));
}

export async function login(email: string, password: string, ip: string): Promise<LoginResult> {
  const env = authEnv();
  const db = getDb();
  const ipHash = createHmac("sha256", env.secret).update(ip).digest("hex").slice(0, 32);

  // Count this try as a failure before checking it, one try at a time per
  // address, so a burst of parallel requests cannot slip past the limit.
  const attempt = await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${ipHash}))`);

    const [lastSuccess] = await tx
      .select({ at: loginAttempts.at })
      .from(loginAttempts)
      .where(and(eq(loginAttempts.ipHash, ipHash), eq(loginAttempts.ok, true)))
      .orderBy(desc(loginAttempts.at))
      .limit(1);

    const failures = await tx
      .select({ at: loginAttempts.at })
      .from(loginAttempts)
      .where(
        and(
          eq(loginAttempts.ipHash, ipHash),
          eq(loginAttempts.ok, false),
          lastSuccess ? gt(loginAttempts.at, lastSuccess.at) : undefined,
        ),
      )
      .orderBy(desc(loginAttempts.at))
      .limit(MAX_FAILURES);

    const now = new Date();
    const until = lockedUntil(failures.map((row) => row.at), now);
    if (until) return { locked: Math.ceil((until.getTime() - now.getTime()) / 60_000) };

    const [row] = await tx
      .insert(loginAttempts)
      .values({ ipHash, at: now })
      .returning({ id: loginAttempts.id });
    return { id: row!.id };
  });
  if ("locked" in attempt) return { ok: false, reason: "locked", minutes: attempt.locked! };

  // Check both every time, so the answer takes equally long either way.
  const passwordOk = await verifyPassword(password, env.passwordHash);
  const emailOk = sameText(email.trim().toLowerCase(), env.email);
  if (!passwordOk || !emailOk) return { ok: false, reason: "wrong" };

  await db.update(loginAttempts).set({ ok: true }).where(eq(loginAttempts.id, attempt.id!));
  await db.delete(loginAttempts).where(lt(loginAttempts.at, sql`now() - interval '1 day'`));

  return { ok: true, uid: await adminId(env.email), secret: env.secret };
}

/** There is one account. A new ADMIN_EMAIL renames it, so progress is kept. */
async function adminId(email: string): Promise<number> {
  const db = getDb();
  const [existing] = await db.select().from(users).orderBy(asc(users.id)).limit(1);
  if (existing) {
    if (existing.email !== email) await db.update(users).set({ email }).where(eq(users.id, existing.id));
    return existing.id;
  }
  const [created] = await db.insert(users).values({ email }).returning({ id: users.id });
  return created!.id;
}
