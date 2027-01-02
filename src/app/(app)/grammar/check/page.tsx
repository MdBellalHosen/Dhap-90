import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { buildCheck } from "@/features/grammar/check";
import { LevelCheck } from "@/features/grammar/level-check";
import { getGrammarExercises, getLessons } from "@/features/lessons/queries";
import { getResults } from "@/features/results/queries";
import { examOf } from "@/features/settings/types";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Grammar level" };

export default async function GrammarCheckPage() {
  const user = await requireUser();
  const [lang, exercises, lessons, results] = await Promise.all([
    getLang(),
    getGrammarExercises(),
    getLessons(examOf(user.settings)),
    getResults(user.id, "grammar_check"),
  ]);
  const levels = buildCheck(exercises, ((results.get("level")?.times ?? 0) + 1) * 6151);

  return (
    <div>
      <Link href="/grammar" className="link">
        Grammar
      </Link>
      <h1 className="mt-2 text-3xl">{pick(lang, { en: "Find your grammar level", bn: "নিজের grammar level দেখুন" })}</h1>
      <p className="mt-2 mb-6 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "Eight questions at a time. It starts at B1 and goes up or down until your level is clear. Most people need about 20 questions.",
            bn: "একবারে আটটা প্রশ্ন। B1 থেকে শুরু, তারপর ওপরে বা নিচে যায়, যতক্ষণ level পরিষ্কার না হয়। বেশির ভাগের প্রায় ২০টা প্রশ্ন লাগে।",
          }}
        />
      </p>
      {levels.every((level) => level.questions.length > 0) && (
        <LevelCheck lang={lang} levels={levels} titles={Object.fromEntries(lessons.map((lesson) => [lesson.id, lesson.title]))} />
      )}
    </div>
  );
}
