import type { Text } from "@/lib/i18n";

/** One stage on the way to the exam, with things to tick off. */
export type GuideStep = { id: string; title: Text; about: Text; items: { id: string; text: Text }[] };

export type Resource = { href: string; name: string; about: Text };
export type ResourceGroup = { id: string; title: Text; about: Text; links: Resource[] };
