import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SubmitButton } from "@/components/submit-button";
import { startRun } from "@/features/mock/actions";
import { ScreenNote } from "@/features/mock/screen-note";
import { examOf } from "@/features/settings/types";
import { isShown, versionOf } from "@/features/tests/mock";
import { getTests } from "@/features/tests/queries";
import { secondsAllowed } from "@/features/tests/timing";
import { requireUser } from "@/lib/auth/session";
import { num, pick, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ test: string }> };

export const metadata: Metadata = { title: "Mock Test" };

const READY: Text[] = [
  { en: "Headphones on, and the volume tried", bn: "Headphone লাগানো, volume দেখে নেওয়া" },
  { en: "The phone is on silent, or calls are off if you take it on the phone", bn: "Phone silent-এ, বা phone-এই দিলে call বন্ধ" },
  { en: "Nearly three hours in which nobody needs you", bn: "প্রায় তিন ঘণ্টা কেউ ডাকবে না" },
  { en: "A pencil and one sheet of paper for notes. No dictionary, no translation, no chat", bn: "Note-এর জন্য pencil আর এক পাতা কাগজ। Dictionary, translation বা chat নয়" },
];

export default async function CoverPage({ params }: Props) {
  const user = await requireUser();
  const [lang, tests, { test: id }] = await Promise.all([getLang(), getTests(), params]);
  const test = tests.find((one) => one.id === id && one.kind === "full");
  if (!test) notFound();
  const exam = examOf(user.settings);
  const minutes = (skill: "listening" | "reading") =>
    Math.round((secondsAllowed(skill, "test", test.sections.filter((section) => section.skill === skill && isShown(test, section, exam))) ?? 0) / 60);
  const papers: [string, Text][] = [
    ["Listening", { en: `${minutes("listening")} minutes, 40 questions`, bn: `${num("bn", minutes("listening"))} মিনিট, ৪০টা প্রশ্ন` }],
    ["Reading", { en: `${minutes("reading")} minutes, 40 questions`, bn: `${num("bn", minutes("reading"))} মিনিট, ৪০টা প্রশ্ন` }],
    ["Writing", { en: "60 minutes, 2 tasks", bn: "৬০ মিনিট, ২টা task" }],
    ["Speaking", { en: "11 to 14 minutes. Today, or within a week, as in the exam", bn: "১১ থেকে ১৪ মিনিট। আজই, বা পরীক্ষার মতো এক সপ্তাহের মধ্যে" }],
  ];

  return (
    <div className="max-w-3xl">
      <Link href="/mock" className="link">
        Mock Test
      </Link>
      <h1 className="mt-2 text-4xl">{pick(lang, test.title)}</h1>
      <p className="mt-1 text-soft">
        {exam === "general" && versionOf(test, "reading", exam) === "academic"
          ? pick(lang, { en: "This test has Academic Reading only.", bn: "এই test-এ শুধু Academic Reading আছে।" })
          : exam === "general"
            ? "General Training"
            : "Academic"}
      </p>

      <dl className="mt-6 divide-y divide-line border-y border-line">
        {papers.map(([name, about]) => (
          <div key={name} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-x-3 py-2.5">
            <dt className="font-semibold">{name}</dt>
            <dd>{pick(lang, about)}</dd>
          </div>
        ))}
      </dl>

      <ScreenNote lang={lang} />

      <h2 className="mt-8 text-2xl">{pick(lang, { en: "Before you start", bn: "শুরুর আগে" })}</h2>
      <ul className="mt-2 grid gap-1">
        {READY.map((line) => (
          <li key={line.en}>
            <label className="flex min-h-11 items-center gap-3">
              <input type="checkbox" className="size-5 shrink-0 accent-brand" />
              <span>{pick(lang, line)}</span>
            </label>
          </li>
        ))}
      </ul>
      <p className="mt-4 max-w-prose">
        {pick(lang, {
          en: "Everything on the screen is in English from here on. Do not stop the clock, do not look anything up. A true score helps you more than a good one.",
          bn: "এখান থেকে পর্দার সবকিছু English-এ। ঘড়ি থামাবেন না, কিছু খুঁজে দেখবেন না। ভালো score-এর চেয়ে সত্যি score বেশি কাজে লাগে।",
        })}
      </p>
      <form action={startRun} className="mt-5">
        <input type="hidden" name="testId" value={test.id} />
        <SubmitButton className="button button-main max-sm:w-full">{pick(lang, { en: "Begin with Listening", bn: "Listening দিয়ে শুরু করুন" })}</SubmitButton>
      </form>
    </div>
  );
}
