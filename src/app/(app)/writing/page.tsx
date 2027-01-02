import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { StartWork } from "@/features/prompts/start";
import { getBank } from "@/features/prompts/queries";
import { FORM_NAMES, LETTER_FORMS, type Prompt, TASK1_FORMS, TASK2_FORMS, TOPICS } from "@/features/prompts/types";
import { bandRange, scoreBand } from "@/features/scoring/feedback-view";
import { getEssays } from "@/features/scoring/queries";
import { examOf } from "@/features/settings/types";
import { requireUser } from "@/lib/auth/session";
import { type Lang, num, pick, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Writing" };

type Helper = { href: string; name: Text; about: Text };

const LETTER_LAB: Helper = {
  href: "/letters",
  name: { en: "Letter Lab", bn: "Letter Lab" },
  about: { en: "Formal or friendly: openings, endings and phrases for letters.", bn: "Formal না বন্ধুসুলভ: চিঠির শুরু, শেষ আর phrase।" },
};

const HELPERS: Helper[] = [
  {
    href: "/chart-lab",
    name: { en: "Chart Lab", bn: "Chart Lab" },
    about: { en: "Find the overview of a chart, a map or a process.", bn: "Chart, map বা process-এর overview খুঁজে বের করা।" },
  },
  {
    href: "/ideas",
    name: { en: "Idea Bank", bn: "Idea Bank" },
    about: { en: "Arguments and examples for the usual Task 2 topics.", bn: "Task 2-এর চেনা topic-এর যুক্তি আর উদাহরণ।" },
  },
  {
    href: "/models",
    name: { en: "Model answers", bn: "নমুনা উত্তর" },
    about: { en: "The same question answered at band 6, 7 and 8.", bn: "একই প্রশ্নে band 6, 7 ও 8-এর উত্তর।" },
  },
  {
    href: "/paraphrase",
    name: { en: "Paraphrase Trainer", bn: "Paraphrase Trainer" },
    about: { en: "Say the same thing in other words.", bn: "একই কথা অন্য শব্দে বলা।" },
  },
  {
    href: "/bangla-to-english",
    name: { en: "Bangla to English", bn: "বাংলা থেকে English" },
    about: { en: "Think in Bangla, then build the English step by step.", bn: "আগে বাংলায় ভাবুন, তারপর ধাপে ধাপে English।" },
  },
];

export default async function WritingPage() {
  const user = await requireUser();
  const [lang, bank, essays] = await Promise.all([getLang(), getBank("writing"), getEssays(user.id)]);
  const done = new Set(essays.map((essay) => essay.work.promptId));
  const general = examOf(user.settings) === "general";
  const own = bank.filter((prompt) => prompt.part === 2 || isLetter(prompt) === general);
  const next = (part: 1 | 2) => own.find((prompt) => prompt.part === part && !done.has(prompt.id)) ?? own.find((prompt) => prompt.part === part);
  // Letters replace charts in General Training.
  const helpers = general ? [LETTER_LAB, ...HELPERS.filter((item) => item.href !== "/chart-lab")] : HELPERS;
  const [first, second] = [next(1), next(2)];

  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-12">
      <div>
        <h1 className="text-4xl font-bold">Writing</h1>
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "Choose a question, write, and see what to correct. Then write the same essay again: that is where a band is won.",
              bn: "একটা প্রশ্ন বাছুন, লিখুন, কী ঠিক করতে হবে দেখুন। তারপর একই essay আবার লিখুন: band বাড়ে সেখানেই।",
            }}
          />
        </p>
        {first && second && (
          <div className="mt-5">
            <StartWork paper="writing" mode="test" prompts={[first.id, second.id]}>
              {pick(lang, { en: "Both tasks in 60 minutes", bn: "৬০ মিনিটে দুটো task" })}
            </StartWork>
          </div>
        )}
      </div>

      {essays.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Your essays", bn: "আপনার লেখা" })}</h2>
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-xl border border-line bg-sheet">
            {essays.slice(0, 12).map(({ work, title, part, versions }) => {
              const band = work.score && scoreBand(work.score);
              return (
                <li key={work.id}>
                  <Link href={`/essays/${work.id}`} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 p-4 hover:bg-petrol-wash sm:px-5">
                    <span>
                      <span className="font-semibold text-petrol">{pick(lang, title)}</span>
                      <span className="block text-soft">
                        Task {num(lang, part)}
                        {pick(lang, { en: `, ${work.wordCount} words`, bn: `, ${num("bn", work.wordCount)} শব্দ` })}
                        {versions > 1 && pick(lang, { en: `, ${versions} versions`, bn: `, ${num("bn", versions)}টা version` })}
                      </span>
                    </span>
                    <span className="font-semibold">
                      {band ? bandRange(lang, band) : pick(lang, { en: "No score yet", bn: "এখনও score নেই" })}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <Questions lang={lang} bank={own} part={2} done={done} />
      <Questions lang={lang} bank={own} part={1} done={done} general={general} />

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Help with writing", bn: "লেখার সাহায্য" })}</h2>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {helpers.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="block py-3">
                <span className="text-lg font-semibold text-petrol">{pick(lang, item.name)}</span>
                <span className="block">
                  <Bi lang={lang} text={item.about} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const isLetter = (prompt: Prompt) => prompt.body.kind === "writing" && prompt.body.letter !== undefined;

type ListProps = { lang: Lang; bank: Prompt[]; part: 1 | 2; done: Set<string | null>; general?: boolean };

function Questions({ lang, bank, part, done, general = false }: ListProps) {
  const forms = part === 2 ? TASK2_FORMS : general ? LETTER_FORMS : TASK1_FORMS;
  return (
    <section>
      <h2 className="text-2xl font-bold">
        {part === 1 && general
          ? pick(lang, { en: "Task 1: write a letter", bn: "Task 1: চিঠি লেখা" })
          : part === 1
          ? pick(lang, { en: "Task 1: describe a picture", bn: "Task 1: ছবি বর্ণনা" })
          : pick(lang, { en: "Task 2: write an essay", bn: "Task 2: essay লেখা" })}
      </h2>
      <div className="mt-3 divide-y divide-line border-y border-line">
        {forms.map((form) => {
          const list = bank.filter((prompt) => prompt.part === part && prompt.form === form);
          if (list.length === 0) return null;
          const count = list.filter((prompt) => done.has(prompt.id)).length;
          return (
            <details key={form}>
              <summary className="flex min-h-13 items-center justify-between gap-4 py-2">
                <span className="text-lg font-semibold">{pick(lang, FORM_NAMES[form])}</span>
                <span className="text-soft tabular-nums">
                  {num(lang, count)} / {num(lang, list.length)}
                </span>
              </summary>
              <ul className="grid pb-3">
                {list.map((prompt) => (
                  <li key={prompt.id}>
                    <Link href={`/writing/${prompt.id}`} className="flex min-h-11 flex-wrap items-baseline justify-between gap-x-4 py-1.5">
                      <span className="link">{pick(lang, prompt.title)}</span>
                      <span className="text-soft">
                        {done.has(prompt.id) ? pick(lang, { en: "Written", bn: "লেখা হয়েছে" }) : pick(lang, TOPICS[prompt.topic]!)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
      </div>
    </section>
  );
}
