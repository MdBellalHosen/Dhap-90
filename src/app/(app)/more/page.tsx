import type { Metadata } from "next";
import Link from "next/link";

import { MORE } from "@/components/menu";
import { Bi } from "@/components/bi";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "More" };

/** On a phone: everything that has no tab of its own. */
export default async function MorePage() {
  const { settings } = await requireUser();
  const lang = await getLang();
  return (
    <div className="max-w-xl">
      <h1 className="text-4xl font-bold">{pick(lang, { en: "More", bn: "আরও" })}</h1>
      <ul className="mt-5 divide-y divide-line border-y border-line">
        {MORE.filter((item) => !settings.hidden?.includes(item.href)).map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="block py-4">
              <span className="text-xl font-semibold text-petrol">{pick(lang, item.text)}</span>
              <span className="block">
                <Bi lang={lang} text={item.about} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
