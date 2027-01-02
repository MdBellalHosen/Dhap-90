import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { STRATEGIES } from "@/features/practice/strategies";
import { percent } from "@/features/tests/labels";
import { getAccuracy } from "@/features/tests/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Practice" };

const SHORT: { href: string; name: Text; about: Text }[] = [
  {
    href: "/challenge",
    name: { en: "Daily Challenge", bn: "Daily Challenge" },
    about: { en: "Five new questions every day. 5 minutes.", bn: "প্রতিদিন পাঁচটা নতুন প্রশ্ন। ৫ মিনিট।" },
  },
  {
    href: "/dictation",
    name: { en: "Dictation", bn: "Dictation" },
    about: { en: "Listen and write: sentences, names and numbers. 5 minutes.", bn: "শুনুন আর লিখুন: sentence, নাম, সংখ্যা। ৫ মিনিট।" },
  },
  {
    href: "/speed-reading",
    name: { en: "Speed reading", bn: "দ্রুত পড়া" },
    about: { en: "Read against the clock and still understand. 5 minutes.", bn: "ঘড়ি ধরে পড়ুন, বুঝেও নিন। ৫ মিনিট।" },
  },
  {
    href: "/collocations",
    name: { en: "Collocations", bn: "Collocation" },
    about: { en: "Words that belong together, by topic. 5 minutes.", bn: "যে শব্দগুলো একসাথে বসে, বিষয় ধরে। ৫ মিনিট।" },
  },
  {
    href: "/common-mistakes",
    name: { en: "What Bangla speakers often get wrong", bn: "বাংলাভাষীরা যা প্রায়ই ভুল করেন" },
    about: { en: "Correct ten sentences. 5 minutes.", bn: "দশটা sentence ঠিক করুন। ৫ মিনিট।" },
  },
  {
    href: "/typing",
    name: { en: "Typing Trainer", bn: "Typing Trainer" },
    about: { en: "Type faster, with fewer mistakes, for the computer test. 5 minutes.", bn: "Computer test-এর জন্য দ্রুত, কম ভুলে type করা। ৫ মিনিট।" },
  },
];

export default async function PracticePage() {
  const user = await requireUser();
  const [lang, accuracy] = await Promise.all([getLang(), getAccuracy(user.id)]);

  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl font-bold">{pick(lang, { en: "Practice", bn: "Practice" })}</h1>
      <h2 className="mt-6 text-2xl font-bold">{pick(lang, { en: "Short practice", bn: "ছোট practice" })}</h2>
      <ul className="mt-2 divide-y divide-line border-y border-line">
        {SHORT.map((item) => (
          <li key={item.href} className="py-2.5">
            <Link href={item.href} className="link">
              {pick(lang, item.name)}
            </Link>
            <span className="block text-soft">{pick(lang, item.about)}</span>
          </li>
        ))}
      </ul>
      <h2 className="mt-12 text-2xl font-bold">{pick(lang, { en: "Question types", bn: "প্রশ্নের ধরন" })}</h2>
      <p className="mt-3 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "There are only 16 kinds of question in Listening and Reading. Learn how each one works, then drill the ones you get wrong. The first in the list bring the most marks.",
            bn: "Listening আর Reading-এ প্রশ্নের ধরন মাত্র ১৬টা। প্রতিটা কীভাবে কাজ করে শিখুন, তারপর যেগুলো ভুল হয় সেগুলো drill করুন। তালিকার শুরুরগুলোতে সবচেয়ে বেশি নম্বর।",
          }}
        />
      </p>

      <table className="mt-6 w-full text-left max-[24rem]:text-[0.9375rem]">
        <thead>
          <tr className="border-b-2 border-line align-bottom text-soft">
            <th scope="col" className="py-2 font-normal">
              {pick(lang, { en: "Type", bn: "ধরন" })}
            </th>
            <th scope="col" className="px-2 py-2 text-right font-normal">
              Listening
            </th>
            <th scope="col" className="px-2 py-2 text-right font-normal">
              Reading
            </th>
            <th scope="col" className="py-2 pl-2 text-right font-normal">
              {pick(lang, { en: "You", bn: "আপনি" })}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {[...STRATEGIES]
            .sort((a, b) => share(b.share) - share(a.share))
            .map((strategy) => {
              const mine = accuracy.filter((row) => strategy.types.includes(row.type));
              const total = mine.reduce((sum, row) => sum + row.total, 0);
              const right = mine.reduce((sum, row) => sum + row.right, 0);
              return (
                <tr key={strategy.types[0]}>
                  <th scope="row" className="py-2 font-normal">
                    <Link href={`/practice/${strategy.types[0]}`} className="link inline-flex min-h-10 items-center">
                      {pick(lang, strategy.name)}
                    </Link>
                  </th>
                  <td className="px-2 py-2 text-right tabular-nums">{portion(lang, strategy.share.listening)}</td>
                  <td className="px-2 py-2 text-right tabular-nums">{portion(lang, strategy.share.reading)}</td>
                  <td className="py-2 pl-2 text-right font-semibold tabular-nums">
                    {total === 0 ? (
                      <span className="font-normal text-soft">{pick(lang, { en: "not tried", bn: "করা হয়নি" })}</span>
                    ) : (
                      `${num(lang, percent(right, total))}%`
                    )}
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
      <p className="mt-4 max-w-prose text-soft">
        <Bi
          lang={lang}
          text={{
            en: "Listening and Reading show how much of each paper the type makes up, counted over 36 recent practice tests. You is your share of right answers.",
            bn: "Listening আর Reading-এর ঘরে আছে ওই paper-এর কতটা এই ধরনের, সাম্প্রতিক ৩৬টা practice test গুনে। \"আপনি\" ঘরে আপনার ঠিক উত্তরের হার।",
          }}
        />
      </p>
    </div>
  );
}

function share(of: { listening?: number; reading?: number }): number {
  return (of.listening ?? 0) + (of.reading ?? 0);
}

function portion(lang: Parameters<typeof num>[0], value?: number): string {
  return value === undefined ? "" : `${num(lang, value)}%`;
}
