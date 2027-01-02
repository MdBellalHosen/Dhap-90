"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { type Lang, num, pick } from "@/lib/i18n";

import { GROUPS, type MenuItem, PLACES, TABS } from "./menu";
import { Mark } from "./weave";

/** Pages that belong to another place in the menu. */
const HOME: [string, string][] = [
  ["/attempts/", "/mock"],
  ["/review", "/"],
  ["/challenge", "/"],
  ["/dictation", "/listening"],
  ["/numbers", "/listening"],
  ["/speed-reading", "/reading"],
  ["/collocations", "/words"],
  ["/common-mistakes", "/grammar"],
  ["/typing", "/practice"],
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

const SKILLS = GROUPS.find((group) => group.key === "skills")!.items.filter((item) => item.href !== "/words");

const isInside = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

function Icon({ item, className }: { item: MenuItem; className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`shrink-0 fill-none stroke-current ${item.href === "/more" ? "stroke-4" : "stroke-2"} ${className}`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={item.icon} />
    </svg>
  );
}

/** Groups at the side of a wide screen, five tabs at the bottom of a phone. */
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
  const counts: Record<string, number> = { "/words": due.words, "/mistakes": due.mistakes };
  const name = pick(lang, { en: "Main", bn: "প্রধান menu" });

  // A page without a tab of its own lights up the one it is reached from.
  const tab =
    TABS.find((item) => isInside(here, item.href))?.href ??
    (SKILLS.some((item) => isInside(here, item.href)) ? "/skills" : PLACES.some((item) => isInside(here, item.href)) ? "/more" : null);

  const count = (item: MenuItem, className: string) =>
    (counts[item.href] ?? 0) > 0 && (
      <span className={`rounded-sm bg-accent px-1 text-sm leading-5 font-semibold text-on-accent ${className}`}>
        {num(lang, counts[item.href]!)}
        <span className="sr-only">{pick(lang, { en: " to do today", bn: "টা আজ করার" })}</span>
      </span>
    );

  return (
    <>
      <nav
        aria-label={name}
        className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-sheet pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className="grid grid-cols-5">
          {TABS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={tab === item.href ? "page" : undefined}
                className="relative flex min-h-15 flex-col items-center justify-center gap-0.5 text-[0.9375rem] leading-tight text-soft aria-[current=page]:font-semibold aria-[current=page]:text-brand aria-[current=page]:before:absolute aria-[current=page]:before:inset-x-3 aria-[current=page]:before:top-0 aria-[current=page]:before:h-0.75 aria-[current=page]:before:bg-brand"
              >
                <Icon item={item} className="size-6" />
                <span>{pick(lang, item.text)}</span>
                {count(item, "absolute top-1 left-1/2 ml-2")}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav aria-label={name} className="sticky top-0 hidden max-h-dvh self-start overflow-y-auto py-5 pr-1 md:block">
        <Link href="/" className="mb-5 flex items-center gap-2.5 px-3 font-wide text-2xl">
          <Mark className="size-6 text-brand" />
          {lang === "bn" ? "ধাপ ৯০" : "Dhap 90"}
        </Link>
        {GROUPS.map((group) => {
          const items = group.items.filter((item) => !hidden.includes(item.href));
          return (
            items.length > 0 && (
              <section key={group.key} className="mb-4">
                <h2 className="mb-0.5 px-3 font-sans text-[0.9375rem] text-soft">{pick(lang, group.name)}</h2>
                <ul>
                  {items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isInside(here, item.href) ? "page" : undefined}
                        className="flex min-h-9 items-center gap-3 rounded-md px-3 aria-[current=page]:bg-brand-wash aria-[current=page]:font-semibold aria-[current=page]:text-brand hover:bg-brand-wash"
                      >
                        <Icon item={item} className="size-5" />
                        <span className="grow">{pick(lang, item.text)}</span>
                        {count(item, "")}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )
          );
        })}
      </nav>
    </>
  );
}
