import { type Lang, pick } from "@/lib/i18n";

import type { Resource } from "./types";

/** Pages outside the app. They open beside it. */
export function Links({ lang, links }: { lang: Lang; links: Resource[] }) {
  return (
    <ul className="mt-3 divide-y divide-line border-y border-line">
      {links.map((link) => (
        <li key={link.href} className="py-2.5">
          <a href={link.href} target="_blank" rel="noreferrer" className="link">
            {link.name}
            <span className="sr-only">{pick(lang, { en: " (opens a new tab)", bn: " (নতুন tab-এ খোলে)" })}</span>
          </a>
          <span className="block text-soft">{pick(lang, link.about)}</span>
        </li>
      ))}
    </ul>
  );
}
