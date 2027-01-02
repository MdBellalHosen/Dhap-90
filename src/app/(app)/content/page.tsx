import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { SubmitButton } from "@/components/submit-button";
import { bringBack, putAway, removeAnswer, toOriginal } from "@/features/content/actions";
import { type Changed, countContent, getChanged, getOwnItems, type Item } from "@/features/content/queries";
import { requireUser } from "@/lib/auth/session";
import { type Lang, num, pick, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Content" };

const NAMES: Record<Item["type"] | Changed["type"], Text> = {
  lesson: { en: "Lesson", bn: "Lesson" },
  test: { en: "Test", bn: "Test" },
  word: { en: "Word", bn: "শব্দ" },
  question: { en: "Question", bn: "প্রশ্ন" },
};

export default async function ContentPage() {
  const user = await requireUser();
  const [lang, counts, own, changed] = await Promise.all([getLang(), countContent(), getOwnItems(user.id), getChanged()]);
  const here = own.filter((one) => !one.away);
  const away = own.filter((one) => one.away);
  const facts: [Text, number][] = [
    [{ en: "Lessons", bn: "Lesson" }, counts.lessons],
    [{ en: "Words", bn: "শব্দ" }, counts.words],
    [{ en: "Tests and drills", bn: "Test ও drill" }, counts.tests],
    [{ en: "Questions in them", bn: "তাতে প্রশ্ন" }, counts.questions],
    [{ en: "Writing and Speaking tasks", bn: "Writing ও Speaking task" }, counts.tasks],
  ];

  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-12">
      <div>
        <h1 className="text-4xl font-bold">{pick(lang, { en: "Content", bn: "Content" })}</h1>
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "What is in the app, what you added, and what you changed. To make something new, ask in the chat: “Write a lesson about articles” or “Make a reading about tea”.",
              bn: "App-এ কী আছে, আপনি কী যোগ করেছেন, আর কী বদলেছেন। নতুন কিছু বানাতে chat-এ বলুন: “Article নিয়ে একটা lesson লেখো” বা “চা নিয়ে একটা reading বানাও”।",
            }}
          />
        </p>
        <dl className="mt-5 divide-y divide-line border-y border-line">
          {facts.map(([name, value]) => (
            <div key={name.en} className="flex justify-between gap-6 py-2.5">
              <dt>{pick(lang, name)}</dt>
              <dd className="font-semibold tabular-nums">{num(lang, value)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Check the answers", bn: "উত্তর মিলিয়ে দেখা" })}</h2>
        <p className="mt-2 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "A sheet for every test that a teacher can solve on paper, and a place to note what has been checked.",
              bn: "প্রতিটা test-এর একটা sheet, যা একজন শিক্ষক কাগজে সমাধান করতে পারেন, আর কোনটা মেলানো হয়েছে তা লিখে রাখার জায়গা।",
            }}
          />
        </p>
        <Link href="/content/check" className="button button-plain mt-4">
          {pick(lang, { en: "Open the sheets", bn: "Sheet-গুলো খুলুন" })}
        </Link>
      </section>

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Made by you", bn: "আপনার তৈরি" })}</h2>
        {here.length === 0 ? (
          <p className="mt-2">{pick(lang, { en: "No lessons or tests of your own yet.", bn: "এখনও নিজের কোনো lesson বা test নেই।" })}</p>
        ) : (
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {here.map((one) => (
              <Line key={one.id} lang={lang} one={one}>
                <ItemForm action={putAway} one={one} label={pick(lang, { en: "Put away", bn: "সরিয়ে রাখুন" })} name={pick(lang, one.title)} />
              </Line>
            ))}
          </ul>
        )}
        <p className="mt-3">
          <Link href="/words?show=own" className="link">
            {pick(lang, { en: "Your own words", bn: "আপনার নিজের শব্দ" })}
          </Link>
        </p>
      </section>

      {away.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Put away", bn: "সরিয়ে রাখা" })}</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {away.map((one) => (
              <Line key={one.id} lang={lang} one={one}>
                <ItemForm action={bringBack} one={one} label={pick(lang, { en: "Bring back", bn: "ফিরিয়ে আনুন" })} name={pick(lang, one.title)} />
              </Line>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Changed by you", bn: "আপনার বদলানো" })}</h2>
        {changed.length === 0 ? (
          <p className="mt-2 max-w-prose">
            {pick(lang, {
              en: "Everything is as it came. Corrections you make in the chat, and answers you mark as also right, appear here.",
              bn: "সব আগের মতোই আছে। Chat-এ করা সংশোধন, আর যে উত্তরগুলো আপনি “এটাও ঠিক” বলেছেন, এখানে দেখা যাবে।",
            })}
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {changed.map((one) => (
              <Line key={`${one.type} ${one.id}`} lang={lang} one={one}>
                <div className="grid justify-items-end">
                  {one.also.map((value) => (
                    <form key={value} action={removeAnswer} className="flex items-center gap-3">
                      <input type="hidden" name="id" value={one.id} />
                      <input type="hidden" name="value" value={value} />
                      <span lang="en">{value}</span>
                      <SubmitButton className="link min-h-9">{pick(lang, { en: "No longer right", bn: "আর ঠিক ধরব না" })}</SubmitButton>
                    </form>
                  ))}
                  {one.edited && (
                    <ItemForm action={toOriginal} one={one} label={pick(lang, { en: "Back to the original", bn: "আগের মতো করুন" })} name={pick(lang, one.title)} />
                  )}
                </div>
              </Line>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Line({ lang, one, children }: { lang: Lang; one: Item | Changed; children: React.ReactNode }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3">
      <span>
        {one.href ? (
          <Link href={one.href} className="link">
            {pick(lang, one.title)}
          </Link>
        ) : (
          <span className="font-semibold">{pick(lang, one.title)}</span>
        )}
        <span className="block text-soft">{pick(lang, NAMES[one.type])}</span>
      </span>
      {children}
    </li>
  );
}

function ItemForm({
  action,
  one,
  label,
  name,
}: {
  action: (form: FormData) => Promise<void>;
  one: Item | Changed;
  label: string;
  name: string;
}) {
  return (
    <form action={action}>
      <input type="hidden" name="type" value={one.type} />
      <input type="hidden" name="id" value={one.id} />
      <SubmitButton className="link min-h-9">
        {label}
        <span className="sr-only"> {name}</span>
      </SubmitButton>
    </form>
  );
}
