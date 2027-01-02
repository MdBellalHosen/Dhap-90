"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { type Lang, num, pick } from "@/lib/i18n";

import { MORE, MORE_TAB, type MenuItem, TABS } from "./menu";

/** Pages that belong to another place in the menu. */
const HOME: [string, string][] = [
  ["/attempts/", "/tests"],
  ["/review", "/"],
  ["/dictation", "/practice"],
  ["/speed-reading", "/practice"],
  ["/collocations", "/practice"],
  ["/common-mistakes", "/practice"],
  ["/typing", "/practice"],
  ["/challenge", "/"],
  ["/essays", "/writing"],
  ["/letters", "/writing"],
  ["/chart-lab", "/writing"],
  ["/ideas", "/writing"],
  ["/models", "/writing"],
  ["/paraphrase", "/writing"],
  ["/bangla-to-english", "/writing"],
  ["/pronunciation", "/speaking"],
  ["/shadowing", "/speaking"],
  ["/talk", "/speaking"],
  ["/report", "/progress"],
];

function isInside(path: string, href: string): boolean {
  return href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);
}

/** A column on wide screens, five tabs at the bottom on a phone. */
export function Nav({
  lang,
  due,
  hidden,
}: {
  lang: Lang;
  due: { words: number; mistakes: number };
  /** Places the learner does not want to see. */
  hidden: string[];
}) {
  const path = usePathname();
  const here = HOME.find(([start]) => path.startsWith(start))?.[1] ?? path;
  const inMore = here === "/more" || MORE.some((item) => isInside(here, item.href));
  const counts: Record<string, number> = { "/words": due.words, "/mistakes": due.mistakes };

  const link = (item: MenuItem, current: boolean, className = "") => (
    <li key={item.href} className={className}>
      <Link
        href={item.href}
        aria-current={current ? "page" : undefined}
        className="flex min-h-14 flex-col items-center justify-center text-[0.9375rem] text-soft aria-[current=page]:font-semibold aria-[current=page]:text-petrol md:min-h-11 md:flex-row md:justify-start md:gap-3 md:rounded-lg md:px-3 md:text-base md:aria-[current=page]:bg-petrol-wash"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`size-5 shrink-0 fill-none stroke-current ${item === MORE_TAB ? "stroke-4" : "stroke-2"}`}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={item.icon} />
        </svg>
        <span>
          {pick(lang, item.text)}
          {(counts[item.href] ?? 0) > 0 && (
            <span className="ml-1.5 inline-block rounded-full bg-petrol px-1.5 text-sm font-semibold text-on-petrol">
              {num(lang, counts[item.href]!)}
              <span className="sr-only">{pick(lang, { en: " to do today", bn: "টা আজ করার" })}</span>
            </span>
          )}
        </span>
      </Link>
    </li>
  );

  return (
    <nav
      aria-label={pick(lang, { en: "Main", bn: "প্রধান menu" })}
      className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-sheet pb-[env(safe-area-inset-bottom)] md:static md:border-0 md:bg-transparent md:pt-5"
    >
      <span className="mb-6 hidden px-3 text-2xl font-bold md:block">{lang === "bn" ? "ধাপ ৯০" : "Dhap 90"}</span>
      <ul className="grid grid-cols-5 md:grid-cols-1 md:gap-1">
        {TABS.map((item) => link(item, isInside(here, item.href)))}
        {link(MORE_TAB, inMore, "md:hidden")}
        {MORE.filter((item) => !hidden.includes(item.href)).map((item) => link(item, isInside(here, item.href), "hidden md:block"))}
      </ul>
    </nav>
  );
}
