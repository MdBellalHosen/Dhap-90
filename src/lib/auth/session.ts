import "server-only";

import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

import { getDb } from "@/db";
import { users } from "@/db/schema";
import { DEFAULT_SETTINGS, type UserSettings } from "@/features/settings/types";
import { sessionSecret } from "@/lib/env";

import { createToken, readToken, SESSION_COOKIE, SESSION_DAYS } from "./token";

export type User = { id: number; email: string; settings: UserSettings };

/** The signed-in admin, or null. Reads the cookie, then the database. */
export const getUser = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const secret = sessionSecret();
  const uid = secret ? readToken(token, secret) : null;
  if (uid === null) return null;

  const [row] = await getDb().select().from(users).where(eq(users.id, uid));
  if (!row) return null;
  return { id: row.id, email: row.email, settings: { ...DEFAULT_SETTINGS, ...row.settings } };
});

/** Every page and every action calls this itself. The proxy is only a shortcut. */
export async function requireUser(): Promise<User> {
  return (await getUser()) ?? redirect("/login");
}

export async function startSession(uid: number, secret: string) {
  (await cookies()).set(SESSION_COOKIE, createToken(uid, secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 86_400,
  });
}

export async function endSession() {
  (await cookies()).delete(SESSION_COOKIE);
}
