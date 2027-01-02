import type { Metadata } from "next";

import { UNDER_MORE } from "@/components/menu";
import { PlaceList } from "@/components/place-list";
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
      <h1 className="text-4xl">{pick(lang, { en: "More", bn: "আরও" })}</h1>
      {UNDER_MORE.map((group) => {
        const items = group.items.filter((item) => !settings.hidden?.includes(item.href));
        return (
          items.length > 0 && (
            <section key={group.key} className="mt-7">
              <h2 className="mb-2 text-2xl">{pick(lang, group.name)}</h2>
              <PlaceList lang={lang} items={items.map((item) => ({ ...item, name: item.text }))} />
            </section>
          )
        );
      })}
    </div>
  );
}
