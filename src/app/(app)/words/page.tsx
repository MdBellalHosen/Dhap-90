import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { SubmitButton } from "@/components/submit-button";
import { getPlan } from "@/features/plan/queries";
import { situationOn } from "@/features/plan/schedule";
import { removeWord, setKnown } from "@/features/words/actions";
import { DeckList } from "@/features/words/deck-list";
import { readSet } from "@/features/words/decks";
import { AddWord, ImportWords } from "@/features/words/own-words";
import {
  countWordsDue,
  findWords,
  type FoundWord,
  getWordCounts,
  getWordDays,
  getWordSets,
  PAGE_SIZE,
  type Show,
  SHOWS,
} from "@/features/words/queries";
import { TOO_MANY_DUE } from "@/features/words/schedule";
import { WordRows } from "@/features/words/word-rows";
import { requireUser } from "@/lib/auth/session";
import { appToday, formatDate } from "@/lib/dates";
import { type Lang, num, pick, singleLang, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Words" };

const SHOW_NAMES: Record<Show, Text> = {
  all: { en: "All words", bn: "সব শব্দ" },
  learning: { en: "Learning now", bn: "এখন শিখছি" },
  known: { en: "Firm", bn: "পাকা" },
  new: { en: "Not started", bn: "শুরু হয়নি" },
  hard: { en: "Hard for me", bn: "আমার জন্য কঠিন" },
  own: { en: "My own words", bn: "আমার নিজের শব্দ" },
  tests: { en: "Words from tests and texts", bn: "Test আর লেখা থেকে পাওয়া" },
};

type Props = { searchParams: Promise<{ q?: string | string[]; show?: string | string[]; page?: string | string[] }> };

export default async function WordsPage({ searchParams }: Props) {
  const user = await requireUser();
  const params = await searchParams;
  const search = String(params.q ?? "").trim().slice(0, 60);
  const show = SHOWS.find((one) => one === params.show) ?? "all";
  const page = Math.min(Math.max(Number.parseInt(String(params.page ?? "1"), 10) || 1, 1), 1000);
  const searching = Boolean(params.q !== undefined || params.show || params.page);
  const [lang, due, days, sets, counts, found, plan] = await Promise.all([
    getLang(),
    countWordsDue(user.id),
    getWordDays(user.id),
    getWordSets(user.id),
    getWordCounts(user.id),
    findWords(user.id, search, show, page),
    getPlan(user.id),
  ]);

  // The day to learn: today's, or the first one that is not finished.
  const situation = situationOn(plan, appToday());
  const today = situation.kind === "today" || situation.kind === "missed" ? situation.today[0] : undefined;
  const open = days.filter((day) => day.learnt < day.total);
  const next = open.find((day) => day.dayNo === today) ?? open[0];
  const pages = Math.ceil(found.total / PAGE_SIZE);
  const href = (to: number) => `/words?${new URLSearchParams({ q: search, show, page: String(to) })}#list`;

  return (
    <div className="grid max-w-3xl gap-12">
      <div>
        <h1 className="text-4xl">{pick(lang, { en: "Words", bn: "শব্দ" })}</h1>
        {/* One bar for all words: firm, on their way, and not started. */}
        <div aria-hidden="true" className="stepped mt-4 flex h-4 overflow-hidden rounded-md bg-line">
          <span className="bg-brand" style={{ width: `${(counts.known / counts.all) * 100}%` }} />
          <span className="bg-accent" style={{ width: `${(counts.learning / counts.all) * 100}%` }} />
        </div>
        <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
          <Count lang={lang} colour="bg-brand" value={counts.known} name={{ en: "firm, still there after a month", bn: "পাকা, এক মাস পরও মনে আছে" }} />
          <Count lang={lang} colour="bg-accent" value={counts.learning} name={{ en: "on their way", bn: "শেখা চলছে" }} />
          <Count lang={lang} colour="bg-line" value={counts.all - counts.known - counts.learning} name={{ en: "not started", bn: "শুরু হয়নি" }} />
        </dl>
        {!searching && (
          <div className="mt-6 flex flex-wrap gap-3">
            {due > 0 && (
              <Link href="/words/review" className="button button-main max-sm:w-full">
                {pick(lang, { en: `Review ${due} words`, bn: `${num("bn", due)}টা শব্দ ঝালাই করুন` })}
              </Link>
            )}
            {next && (
              <Link href={`/words/day/${next.dayNo}`} className={`button max-sm:w-full ${due > 0 ? "button-plain" : "button-main"}`}>
                {next.dayNo === today
                  ? pick(lang, {
                      en: `Learn today's ${next.total - next.learnt} words`,
                      bn: `আজকের ${num("bn", next.total - next.learnt)}টা শব্দ শিখুন`,
                    })
                  : pick(lang, {
                      en: `Learn the words for Day ${next.dayNo}`,
                      bn: `দিন ${num("bn", next.dayNo)}-এর শব্দ শিখুন`,
                    })}
              </Link>
            )}
            <Link href="/words/radio" className="button button-plain max-sm:w-full">
              Word Radio
            </Link>
          </div>
        )}
        {due > TOO_MANY_DUE && (
          <p className="mt-4 max-w-prose border-l-4 border-accent pl-4">
            {pick(lang, {
              en: `${due} old words are waiting. Learn no new ones today: first bring these back, 30 at a time.`,
              bn: `${num("bn", due)}টা পুরোনো শব্দ অপেক্ষায়। আজ নতুন শব্দ শিখবেন না: আগে এগুলো ঝালাই করুন, একবারে ৩০টা করে।`,
            })}
          </p>
        )}
        <p className="mt-4 max-w-prose text-soft">
          <Bi
            lang={lang}
            text={{
              en: "Every word comes back after 1, 3, 7, 14, 30 and 60 days, just before you would forget it. 3,000 words are a strong base; readers at band 8 know many more, so read and listen every day as well.",
              bn: "প্রতিটা শব্দ ১, ৩, ৭, ১৪, ৩০ আর ৬০ দিন পর ফিরে আসে, ঠিক ভুলে যাওয়ার আগে। ৩,০০০ শব্দ শক্ত ভিত্তি; band 8-এর পাঠক আরও অনেক শব্দ জানেন, তাই রোজ পড়া আর শোনাও চালিয়ে যান।",
            }}
          />
        </p>
      </div>

      {!searching && (
        <section>
          <h2 className="text-2xl">{pick(lang, { en: "Words by topic", bn: "বিষয় ধরে শব্দ" })}</h2>
          <p className="mt-1 mb-3 max-w-prose">
            {pick(lang, {
              en: `${num("en", sets.reduce((sum, one) => sum + one.total, 0))} words outside the 90 days, 20 in each set. One set a day beside the plan, easiest first.`,
              bn: `৯০ দিনের বাইরে আরও ${num("bn", sets.reduce((sum, one) => sum + one.total, 0))}টা শব্দ, প্রতি set-এ ২০টা। Plan-এর পাশে দিনে একটা set, সহজ থেকে শুরু।`,
            })}
          </p>
          <DeckList lang={lang} sets={sets} />
        </section>
      )}

      <section id="list" className="scroll-mt-4">
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Find a word", bn: "শব্দ খুঁজুন" })}</h2>
        <form action="/words#list" className="mt-3 flex flex-wrap items-end gap-3">
          <label className="grid grow basis-52 gap-1">
            {pick(lang, { en: "English or Bangla", bn: "ইংরেজি বা বাংলা" })}
            <input type="search" name="q" defaultValue={search} maxLength={60} className="field" />
          </label>
          <label className="grid grow basis-44 gap-1">
            {pick(lang, { en: "Show", bn: "দেখান" })}
            <select name="show" defaultValue={show} className="field">
              {SHOWS.map((one) => (
                <option key={one} value={one}>
                  {pick(lang, SHOW_NAMES[one])}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="button button-plain">
            {pick(lang, { en: "Search", bn: "খুঁজুন" })}
          </button>
        </form>
        <p className="my-3 text-soft" role="status">
          {found.total === 0
            ? pick(lang, { en: "No words found.", bn: "কোনো শব্দ পাওয়া যায়নি।" })
            : pick(lang, { en: found.total === 1 ? "1 word" : `${num("en", found.total)} words`, bn: `${num("bn", found.total)}টা শব্দ` })}
        </p>
        {found.rows.length > 0 && (
          <WordRows lang={lang} words={found.rows}>
            {(_, i) => <Details lang={lang} word={found.rows[i]!} />}
          </WordRows>
        )}
        {pages > 1 && (
          <nav aria-label={pick(lang, { en: "Pages", bn: "পৃষ্ঠা" })} className="mt-4 flex items-center justify-between gap-4">
            {page > 1 ? (
              <Link href={href(page - 1)} className="link">
                {pick(lang, { en: "Earlier words", bn: "আগের শব্দ" })}
              </Link>
            ) : (
              <span />
            )}
            <span className="text-soft">
              {num(lang, page)} / {num(lang, pages)}
            </span>
            {page < pages ? (
              <Link href={href(page + 1)} className="link">
                {pick(lang, { en: "More words", bn: "আরও শব্দ" })}
              </Link>
            ) : (
              <span />
            )}
          </nav>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Add your own word", bn: "নিজের শব্দ যোগ করুন" })}</h2>
        <p className="mt-1 mb-4">
          <Bi
            lang={lang}
            text={{
              en: "From a book, a film or a test. It joins your review.",
              bn: "বই, film বা test থেকে। আপনার review-তে যোগ হবে।",
            }}
          />
        </p>
        <AddWord lang={lang} />
        <details className="mt-6">
          <summary className="link min-h-10">
            {pick(lang, { en: "Many words at once, from a CSV file", bn: "CSV file থেকে একসাথে অনেক শব্দ" })}
          </summary>
          <div className="mt-3">
            <ImportWords lang={lang} own={counts.own} />
          </div>
        </details>
      </section>
    </div>
  );
}

function Details({ lang, word }: { lang: Lang; word: FoundWord }) {
  const learning = word.reviewId !== null && word.dueOn !== null;
  const known = word.reviewId !== null && word.dueOn === null;
  const set = word.setId ? readSet(word.setId) : null;
  return (
    <div className="mt-1">
      {word.sentence && (
        <p lang="en" className="border-l-4 border-brand pl-3">
          {word.sentence}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-4 text-soft">
        <span>
          {[
            word.source && pick(lang, { en: `from ${word.source}`, bn: `${word.source} থেকে` }),
            learning &&
              pick(lang, {
                en: `comes back on ${formatDate(word.dueOn!, "en")}`,
                bn: `${formatDate(word.dueOn!, singleLang(lang))} আসবে`,
              }),
            known && pick(lang, { en: "known", bn: "জানা" }),
            word.reviewId === null && word.dayNo !== null && pick(lang, { en: `Day ${word.dayNo}`, bn: `দিন ${num("bn", word.dayNo)}` }),
            word.reviewId === null && set && pick(lang, { en: `${set.deck.name.en}, set ${set.set}`, bn: `${set.deck.name.bn}, set ${num("bn", set.set)}` }),
          ]
            .filter(Boolean)
            .join(", ")}
        </span>
        <form action={setKnown}>
          <input type="hidden" name="id" value={word.id} />
          <input type="hidden" name="known" value={known ? "no" : "yes"} />
          <SubmitButton className="link min-h-9 font-normal">
            {known ? pick(lang, { en: "Learn it again", bn: "আবার শিখব" }) : pick(lang, { en: "I know this", bn: "এটা জানি" })}
            <span className="sr-only">: {word.en}</span>
          </SubmitButton>
        </form>
        {word.own && (
          <form action={removeWord}>
            <input type="hidden" name="id" value={word.id} />
            <SubmitButton className="link min-h-9 font-normal">
              {pick(lang, { en: "Remove", bn: "মুছুন" })}
              <span className="sr-only">: {word.en}</span>
            </SubmitButton>
          </form>
        )}
      </div>
    </div>
  );
}

function Count({ lang, colour, value, name }: { lang: Lang; colour: string; value: number; name: Text }) {
  return (
    <div className="flex items-baseline gap-2">
      <span aria-hidden="true" className={`size-3 self-center rounded-sm ${colour}`} />
      <dt className="order-2 text-soft">{pick(lang, name)}</dt>
      <dd className="order-1 text-xl font-bold tabular-nums">{num(lang, value)}</dd>
    </div>
  );
}
