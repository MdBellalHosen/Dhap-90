import "server-only";

import { cookies } from "next/headers";

import { isLang, type Lang } from "./i18n";

/* Language and theme belong to the device, so they live in cookies. */

export const LANG_COOKIE = "dhap_lang";
export const THEME_COOKIE = "dhap_theme";

export const THEMES = ["system", "light", "dark", "contrast"] as const;
export type Theme = (typeof THEMES)[number];

export function isTheme(value: unknown): value is Theme {
  return THEMES.includes(value as Theme);
}

export async function getLang(): Promise<Lang> {
  const value = (await cookies()).get(LANG_COOKIE)?.value;
  return isLang(value) ? value : "both";
}

export async function getTheme(): Promise<Theme> {
  const value = (await cookies()).get(THEME_COOKIE)?.value;
  return isTheme(value) ? value : "system";
}
