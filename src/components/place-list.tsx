import Link from "next/link";

import { type Lang, pick, type Text } from "@/lib/i18n";

/** Places to go, each with a line about it. Used wherever a page leads on to others. */
export function PlaceList({
  lang,
  items,
}: {
  lang: Lang;
  items: { href: string; name: Text; about: Text; icon?: string; /** What the learner has done there. */ note?: string }[];
}) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className="group flex items-start gap-4 py-3.5">
            {item.icon && (
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="mt-1 size-6 shrink-0 fill-none stroke-brand stroke-2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={item.icon} />
              </svg>
            )}
            <span className="min-w-0 grow">
              <span className="text-lg font-semibold text-brand underline-offset-4 group-hover:underline">{pick(lang, item.name)}</span>
              <span className="block text-soft">{pick(lang, item.about)}</span>
            </span>
            {item.note && <span className="shrink-0 pt-0.5 text-right font-semibold">{item.note}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
