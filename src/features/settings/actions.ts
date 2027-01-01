"use server";

import { eq, sql } from "drizzle-orm";
import { refresh } from "next/cache";
import { cookies } from "next/headers";

import { getDb } from "@/db";
import { users } from "@/db/schema";
import type { FormState } from "@/features/plan/actions";
import { requireUser } from "@/lib/auth/session";
import { isLang } from "@/lib/i18n";
import { isTheme, LANG_COOKIE, THEME_COOKIE } from "@/lib/prefs";

import { readSettings } from "./form";

const PREFERENCE = { path: "/", maxAge: 365 * 86_400, sameSite: "lax" } as const;

/** Also used on the sign-in page, so it needs no session. It only sets a cookie. */
export async function setLang(form: FormData): Promise<void> {
  const lang = form.get("lang");
  if (isLang(lang)) (await cookies()).set(LANG_COOKIE, lang, PREFERENCE);
}

export async function setTheme(form: FormData): Promise<void> {
  const theme = form.get("theme");
  if (isTheme(theme)) (await cookies()).set(THEME_COOKIE, theme, PREFERENCE);
}

export async function saveSettings(_previous: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  const settings = readSettings(form);
  if ("error" in settings) return settings;
  await getDb()
    .update(users)
    .set({ settings: sql`${users.settings} || ${JSON.stringify(settings.value)}::jsonb` })
    .where(eq(users.id, user.id));
  refresh();
  return { saved: true };
}
