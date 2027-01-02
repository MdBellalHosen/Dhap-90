import type { Metadata } from "next";

import { GROUPS } from "@/components/menu";
import { PlaceList } from "@/components/place-list";
import { getScores, latestBand } from "@/features/scores/queries";
import { requireUser } from "@/lib/auth/session";
import { band, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Skills" };

const PAPERS = ["listening", "reading", "writing", "speaking"] as const;

/** The six things to get better at, with the newest band of each paper. */
export default async function SkillsPage() {
  const user = await requireUser();
  const [lang, scores] = await Promise.all([getLang(), getScores(user.id)]);
  const items = GROUPS.find((group) => group.key === "skills")!.items.filter((item) => !user.settings.hidden?.includes(item.href));
  return (
    <div className="max-w-xl">
      <h1 className="text-4xl">{pick(lang, { en: "Skills", bn: "Skill" })}</h1>
      <p className="mt-3 mb-5">
        {pick(lang, {
          en: "Each has its rules, the way to get better, and its own exercises.",
          bn: "প্রতিটার নিজের নিয়ম, ভালো করার পথ আর exercise আছে।",
        })}
      </p>
      <PlaceList
        lang={lang}
        items={items.map((item) => {
          const paper = PAPERS.find((one) => item.href === `/${one}`);
          const now = paper ? latestBand(scores, paper) : null;
          return { ...item, name: item.text, note: now === null ? undefined : `Band ${band(lang, now)}` };
        })}
      />
    </div>
  );
}
