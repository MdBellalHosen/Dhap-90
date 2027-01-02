import type { Text } from "@/lib/i18n";

/** One stage on the way to the exam, with things to tick off. */
export type GuideStep = { id: string; title: Text; about: Text; items: { id: string; text: Text }[] };

export type Resource = { href: string; name: string; about: Text };
export type ResourceGroup = { id: string; title: Text; about: Text; links: Resource[] };

/** One rule of a skill. `dont` and `do` are English, as they would be said or written. */
export type Rule = { title: Text; text: Text; dont?: string; do?: string; /** Supported by a study, and not only by practice. */ study?: boolean };

export type SkillGuide = {
  rules: { name: Text; rules: Rule[] }[];
  /** From one band to the next: what stands in the way, what to do, and how to know that it works. */
  steps: { from: Text; block: Text; work: { href: string; name: Text; minutes: number }[]; sign: Text }[];
  week: Text[];
};
