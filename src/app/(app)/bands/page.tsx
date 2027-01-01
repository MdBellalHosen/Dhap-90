import type { Metadata } from "next";

import { Overall, RawToBand, TargetPlanner } from "@/features/scores/band-tools";
import { getScores, latestBand } from "@/features/scores/queries";
import { getBandRows } from "@/features/tests/queries";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Bands and target" };

export default async function BandsPage() {
  const user = await requireUser();
  const [lang, rows, scores] = await Promise.all([getLang(), getBandRows(), getScores(user.id)]);
  const now = (skill: Parameters<typeof latestBand>[1]) => Math.max(4, latestBand(scores, skill) ?? 6);

  return (
    <div className="grid max-w-3xl gap-12">
      <h1 className="text-4xl font-bold">{pick(lang, { en: "Bands and target", bn: "Band ও লক্ষ্য" })}</h1>
      <TargetPlanner lang={lang} rows={rows} target={user.settings.targetBand} />
      <RawToBand lang={lang} rows={rows} />
      <Overall
        lang={lang}
        start={{
          listening: now("listening"),
          reading: now("reading"),
          writing: now("writing"),
          speaking: now("speaking"),
        }}
      />
    </div>
  );
}
