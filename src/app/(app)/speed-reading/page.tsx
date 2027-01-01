import { SPEED_TEXTS } from "@content/labs/speed";
import type { Metadata } from "next";

import { Bi } from "@/components/bi";
import { SetList } from "@/features/labs/list";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Speed reading" };

export default async function SpeedReadingPage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "speed")]);
  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl font-bold">{pick(lang, { en: "Speed reading", bn: "দ্রুত পড়া" })}</h1>
      <p className="mt-3 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "Read one text against the clock, then answer questions without looking back. Go faster only while you still understand. The easiest text comes first.",
            bn: "ঘড়ি ধরে একটা লেখা পড়ুন, তারপর না দেখে প্রশ্নের উত্তর দিন। যতক্ষণ বুঝছেন ততক্ষণই গতি বাড়ান। সবচেয়ে সহজটা আগে।",
          }}
        />
      </p>
      <SetList
        lang={lang}
        items={SPEED_TEXTS.map((text) => {
          const result = results.get(text.id);
          const words = text.paragraphs.join(" ").split(/\s+/).length;
          return {
            href: `/speed-reading/${text.id}`,
            title: text.title,
            about: `${text.level}, ${pick(lang, { en: `${words} words`, bn: `${num("bn", words)}টা শব্দ` })}`,
            result,
            note: result?.speed
              ? pick(lang, { en: `${result.speed} words a minute`, bn: `মিনিটে ${num("bn", result.speed)} শব্দ` })
              : undefined,
          };
        })}
      />
    </div>
  );
}
