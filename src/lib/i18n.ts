/** What the learner wants to read: English, Bangla, or both together. */
export const LANGS = ["en", "bn", "both"] as const;
export type Lang = (typeof LANGS)[number];

export type Text = { en: string; bn: string };

export function isLang(value: unknown): value is Lang {
  return LANGS.includes(value as Lang);
}

/** Keeps an ending beside its word: "Reading-এর" must not break after the hyphen on a narrow phone. */
export const tied = (bn: string): string => bn.replace(/-(?=[\u0980-\u09ff])/g, "-\u2060");

/** For short labels and buttons, where two languages would not fit. */
export function pick(lang: Lang, text: Text): string {
  return lang === "bn" ? tied(text.bn) : text.en;
}

export function singleLang(lang: Lang): "en" | "bn" {
  return lang === "bn" ? "bn" : "en";
}

export function num(lang: Lang, value: number): string {
  return new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-GB").format(value);
}

export function band(lang: Lang, value: number): string {
  return new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-GB", {
    minimumFractionDigits: 1,
  }).format(value);
}
