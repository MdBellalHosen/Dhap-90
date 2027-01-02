import Link from "next/link";

import type { PracticeSummary } from "@/features/results/queries";
import { type Lang, num, pick, type Text } from "@/lib/i18n";

/** Sets to choose from, with the last result of each. */
export function SetList({
  lang,
  items,
}: {
  lang: Lang;
  items: { href: string; title: Text; about: string; result?: PracticeSummary; note?: string }[];
}) {
  return (
    <ul className="mt-3 divide-y divide-line border-y border-line">
      {items.map((item) => (
        <li key={item.href} className="grid grid-cols-[1fr_auto] items-center gap-4 py-2.5">
          <span>
            <Link href={item.href} className="link">
              {pick(lang, item.title)}
            </Link>
            <span className="block text-soft">{item.about}</span>
          </span>
          {(item.result || item.note) && (
            <span className="text-right font-semibold tabular-nums">
              {item.result && `${num(lang, item.result.last)} / ${num(lang, item.result.total)}`}
              {item.note && <span className={item.result ? "block font-normal text-soft" : ""}>{item.note}</span>}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
