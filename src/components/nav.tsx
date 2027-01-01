"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { type Lang, pick } from "@/lib/i18n";

const ITEMS = [
  {
    href: "/",
    text: { en: "Today", bn: "আজ" },
    icon: "M5 4h14M5 9h14M5 14h9M5 19h6",
  },
  {
    href: "/plan",
    text: { en: "Plan", bn: "Plan" },
    icon: "M4 5h16v15H4zM4 10h16M9 10v10M15 10v10",
  },
  {
    href: "/settings",
    text: { en: "Settings", bn: "Settings" },
    icon: "M4 7h9M17 7h3M15 5v4M4 17h3M11 17h9M9 15v4",
  },
];

/** A column on wide screens, tabs at the bottom on a phone. */
export function Nav({ lang }: { lang: Lang }) {
  const path = usePathname();
  return (
    <nav
      aria-label={pick(lang, { en: "Main", bn: "প্রধান menu" })}
      className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-sheet pb-[env(safe-area-inset-bottom)] md:static md:border-0 md:bg-transparent md:pt-5"
    >
      <span className="mb-6 hidden px-3 text-2xl font-bold md:block">{lang === "bn" ? "ধাপ ৯০" : "Dhap 90"}</span>
      <ul className="grid grid-cols-3 md:grid-cols-1 md:gap-1">
        {ITEMS.map((item) => {
          const current = item.href === "/" ? path === "/" : path.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className="flex min-h-14 flex-col items-center justify-center text-[0.9375rem] text-soft aria-[current=page]:font-semibold aria-[current=page]:text-petrol md:min-h-11 md:flex-row md:justify-start md:gap-3 md:rounded-lg md:px-3 md:text-base md:aria-[current=page]:bg-petrol-wash"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-5 fill-none stroke-current stroke-2"
                  strokeLinecap="round"
                >
                  <path d={item.icon} />
                </svg>
                {pick(lang, item.text)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
