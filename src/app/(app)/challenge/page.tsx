import type { Metadata } from "next";

import { Bi } from "@/components/bi";
import { getChallenge, getStreak } from "@/features/challenge/queries";
import { QuickPractice } from "@/features/labs/quick-practice";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { appToday } from "@/lib/dates";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Daily Challenge" };

export default async function ChallengePage() {
  const user = await requireUser();
  const today = appToday();
  const [lang, exercises, streak, results] = await Promise.all([
    getLang(),
    getChallenge(user.id),
    getStreak(user.id),
    getResults(user.id, "challenge"),
  ]);
  const last = results.get(today);

  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl font-bold">Daily Challenge</h1>
      <p className="mt-3 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "Five new questions every day, in about five minutes. On a day when you have no time for the plan, do at least these.",
            bn: "প্রতিদিন পাঁচটা নতুন প্রশ্ন, প্রায় পাঁচ মিনিটে। যেদিন plan-এর সময় নেই, সেদিন অন্তত এটুকু করুন।",
          }}
        />
      </p>
      <p className="mt-5 text-2xl font-bold">
        {streak.days === 0
          ? pick(lang, { en: "Start a row today", bn: "আজ থেকে শুরু করুন" })
          : pick(lang, {
              en: `${streak.days} ${streak.days === 1 ? "day" : "days"} in a row`,
              bn: `টানা ${num("bn", streak.days)} দিন`,
            })}
      </p>
      {last && (
        <p className="mt-1">
          {pick(lang, {
            en: `Today: ${last.last} of ${last.total} right. New questions come tomorrow.`,
            bn: `আজ: ${num("bn", last.total)}টার মধ্যে ${num("bn", last.last)}টা ঠিক। নতুন প্রশ্ন আসবে কাল।`,
          })}
        </p>
      )}
      <QuickPractice
        // A new day brings new questions.
        key={today}
        lang={lang}
        kind="challenge"
        practiceKey={today}
        exercises={exercises}
        start={
          last
            ? { en: "Do the same five again", bn: "একই পাঁচটা আবার করুন" }
            : { en: "Start today's five", bn: "আজকের পাঁচটা শুরু করুন" }
        }
        back={{ href: "/", text: { en: "Back to Today", bn: "আজকের পাতায় ফিরুন" } }}
      >
        {null}
      </QuickPractice>
    </div>
  );
}
