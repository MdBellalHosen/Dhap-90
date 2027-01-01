import type { Metadata } from "next";
import Link from "next/link";

import { countWordsDue, getDueWords, getOtherMeanings } from "@/features/words/queries";
import { Review } from "@/features/words/review";
import { requireUser } from "@/lib/auth/session";
import { appToday, daysBetween } from "@/lib/dates";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Word review" };

export default async function WordReviewPage() {
  const user = await requireUser();
  const [lang, words, due] = await Promise.all([getLang(), getDueWords(user.id), countWordsDue(user.id)]);
  const others = await getOtherMeanings(words.map((word) => word.id));

  return (
    <div>
      <Link href="/review" className="link">
        {pick(lang, { en: "Review", bn: "Review" })}
      </Link>
      <h1 className="mt-2 mb-5 text-3xl font-bold">{pick(lang, { en: "Old words", bn: "আগের শব্দ" })}</h1>
      <Review
        lang={lang}
        words={words}
        others={others}
        seed={daysBetween("2026-01-01", appToday()) * 31 + due}
        more={due - words.length}
        next={{ href: "/review", text: { en: "Back to review", bn: "Review-তে ফিরুন" } }}
      >
        <p>
          {pick(lang, { en: "No words are due today.", bn: "আজ কোনো শব্দ বাকি নেই।" })}{" "}
          <Link href="/words" className="link">
            {pick(lang, { en: "All words", bn: "সব শব্দ" })}
          </Link>
        </p>
      </Review>
    </div>
  );
}
