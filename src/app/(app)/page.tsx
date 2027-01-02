import type { Metadata } from "next";
import Link from "next/link";

import { BandRail } from "@/components/band-rail";
import { Bi } from "@/components/bi";
import { SubmitButton } from "@/components/submit-button";
import { WEEK_GOAL } from "@/features/challenge/challenge";
import { getWeek } from "@/features/challenge/queries";
import { BackupButton } from "@/features/backup/backup-button";
import { backupAge } from "@/features/backup/file";
import { getLessons, type LessonSummary } from "@/features/lessons/queries";
import { countDue } from "@/features/mistakes/queries";
import { doBothToday, movePlanToToday } from "@/features/plan/actions";
import { DayView } from "@/features/plan/day-view";
import { Hero } from "@/features/plan/hero";
import { getPlan, type PlanEntry } from "@/features/plan/queries";
import { canCatchUp, type Situation, situationOn } from "@/features/plan/schedule";
import { StartForm } from "@/features/plan/start-form";
import { getResults } from "@/features/results/queries";
import { getScores, latestBand } from "@/features/scores/queries";
import { examOf, type UserSettings } from "@/features/settings/types";
import { countWordsDue } from "@/features/words/queries";
import { requireUser } from "@/lib/auth/session";
import { appToday, daysBetween, formatDate } from "@/lib/dates";
import { type Lang, num, pick, singleLang } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Today" };

export default async function TodayPage() {
  const user = await requireUser();
  const [lang, plan, lessons, results] = await Promise.all([
    getLang(),
    getPlan(user.id),
    getLessons(examOf(user.settings)),
    getResults(user.id, "lesson"),
  ]);
  const intro = lessons.filter((lesson) => lesson.kind === "intro");
  const introDone = intro.filter((lesson) => results.has(lesson.id)).length;
  // Until the level is known: first what the exam is, then the Placement Test.
  const first = user.settings.track ? null : introDone < intro.length ? (
    <StartHere lang={lang} next={intro.find((lesson) => !results.has(lesson.id))!} done={introDone} all={intro.length} />
  ) : (
    <FindLevel lang={lang} />
  );
  const today = appToday();

  if (plan.length === 0) {
    return (
      <>
        <h1 className="text-4xl font-bold">
          <Bi lang={lang} text={{ en: "Set up your 90 days", bn: "আপনার ৯০ দিন সাজান" }} second="block text-2xl font-semibold" />
        </h1>
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "The target shows where you are heading. It is not a promise: studies found gains of about 0.3 to 0.5 of a band in three months, and you can repeat the plan.",
              bn: "লক্ষ্য মানে কোন দিকে যাচ্ছেন, গ্যারান্টি নয়। গবেষণায় তিন মাসে প্রায় 0.3 থেকে 0.5 band উন্নতি দেখা গেছে, আর plan-টা আবার করা যায়।",
            }}
          />
        </p>
        {first}
        <StartForm lang={lang} today={today} settings={user.settings} />
      </>
    );
  }

  const [scores, mistakesDue, wordsDue, week] = await Promise.all([
    getScores(user.id),
    countDue(user.id),
    countWordsDue(user.id),
    getWeek(user.id),
  ]);
  const bands = {
    listening: latestBand(scores, "listening"),
    reading: latestBand(scores, "reading"),
  };
  const situation = situationOn(plan, today);
  const byNo = (no: number) => plan[no - 1]!;
  const now = situation.kind === "missed" || situation.kind === "today" ? situation.today : [];
  const only = now.length === 1 ? byNo(now[0]!) : null;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem]">
      <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-8">
        <Hero lang={lang} plan={plan} day={only} today={today} lessons={lessons} />
        {situation.kind === "missed" && <Missed lang={lang} situation={situation} />}
        {scores.length === 0 && first}

        {now.map((no) => (
          <DayView
            key={no}
            lang={lang}
            day={byNo(no)}
            lessons={lessons}
            short={user.settings.dayLength === "short" || now.length > 1}
            headless={only !== null}
          />
        ))}

        {situation.kind === "waiting" && (
          <section>
            <h2 className="text-3xl">{pick(lang, { en: "Nothing for today", bn: "আজ কোনো কাজ নেই" })}</h2>
            <p className="mt-3">
              {pick(lang, {
                en: `Day ${situation.next} is on ${formatDate(situation.date, "en")}.`,
                bn: `দিন ${num("bn", situation.next)} শুরু ${formatDate(situation.date, "bn")}।`,
              })}
            </p>
            <Link href={`/plan/${situation.next}`} className="button button-plain mt-4">
              {pick(lang, { en: `Open Day ${situation.next}`, bn: `দিন ${num("bn", situation.next)} খুলুন` })}
            </Link>
          </section>
        )}

        {situation.kind === "finished" && (
          <section>
            <h2 className="text-3xl">{pick(lang, { en: "All 90 days are done", bn: "৯০ দিন শেষ" })}</h2>
            <p className="mt-3 max-w-prose">
              <Bi
                lang={lang}
                text={{
                  en: "Look back through the plan and open any day you want to do again.",
                  bn: "Plan-টা ঘুরে দেখুন, যে দিন আবার করতে চান সেটা খুলুন।",
                }}
              />
            </p>
          </section>
        )}
      </div>

      <Aside
        week={week}
        lang={lang}
        plan={plan}
        settings={user.settings}
        today={today}
        bands={bands}
        mistakesDue={mistakesDue}
        wordsDue={wordsDue}
      />
    </div>
  );
}

function Missed({ lang, situation }: { lang: Lang; situation: Extract<Situation, { kind: "missed" }> }) {
  const { missed } = situation;
  const first = missed[0]!;
  return (
    <section className="rounded-xl border-2 border-accent bg-sheet p-5">
      <h2 className="text-xl font-bold">
        {missed.length === 1
          ? pick(lang, { en: `Day ${first} is not finished`, bn: `দিন ${num("bn", first)} শেষ হয়নি` })
          : pick(lang, {
              en: `${missed.length} days are not finished, from Day ${first}`,
              bn: `দিন ${num("bn", first)} থেকে ${num("bn", missed.length)} দিন শেষ হয়নি`,
            })}
      </h2>
      <p className="mt-1 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "Missing a day is fine. Move the plan, and every day left keeps its order.",
            bn: "এক দিন বাদ যেতেই পারে। Plan পিছিয়ে দিলে বাকি দিনগুলো একই ক্রমে থাকবে।",
          }}
        />
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <form action={movePlanToToday}>
          <SubmitButton>
            {pick(lang, { en: `Do Day ${first} today`, bn: `আজ দিন ${num("bn", first)} করব` })}
          </SubmitButton>
        </form>
        {canCatchUp(situation) && (
          <form action={doBothToday}>
            <SubmitButton className="button button-plain">
              {pick(lang, { en: "Do both today, shorter", bn: "আজ ছোট করে দুটোই করব" })}
            </SubmitButton>
          </form>
        )}
      </div>
    </section>
  );
}

function StartHere({ lang, next, done, all }: { lang: Lang; next: LessonSummary; done: number; all: number }) {
  return (
    <section className="my-6 max-w-2xl border-l-4 border-brand pl-4">
      <h2 className="text-xl font-bold">
        {pick(lang, { en: "New to IELTS? Start here", bn: "IELTS নিয়ে কিছু জানেন না? এখান থেকে শুরু" })}
      </h2>
      <p className="mt-1 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: `${all} short lessons explain the exam, its four papers and the bands. ${done} done.`,
            bn: `${num("bn", all)}টা ছোট lesson-এ পরীক্ষাটা কী, চারটা অংশ আর band বোঝানো আছে। ${num("bn", done)}টা হয়েছে।`,
          }}
        />
      </p>
      <p className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href={`/lessons/${next.id}`} className="button button-main">
          {done === 0 ? pick(lang, { en: "Start the first lesson", bn: "প্রথম lesson শুরু করুন" }) : pick(lang, next.title)}
        </Link>
        <Link href="/tests" className="link py-1">
          {pick(lang, { en: "I know the exam: take the Placement Test", bn: "পরীক্ষাটা চিনি: Placement Test দেব" })}
        </Link>
      </p>
    </section>
  );
}

function FindLevel({ lang }: { lang: Lang }) {
  return (
    <section className="my-6 max-w-2xl border-l-4 border-brand pl-4">
      <h2 className="text-xl font-bold">
        {pick(lang, { en: "Find your level first", bn: "আগে নিজের level জানুন" })}
      </h2>
      <p className="mt-1 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "The Placement Test takes about 25 minutes and tells you how to use these 90 days.",
            bn: "Placement Test-এ প্রায় ২৫ মিনিট লাগে। এই ৯০ দিন কীভাবে কাজে লাগাবেন তা বলে দেবে।",
          }}
        />
      </p>
      <Link href="/tests" className="link mt-2 inline-block py-1">
        {pick(lang, { en: "Go to the Placement Test", bn: "Placement Test-এ যান" })}
      </Link>
    </section>
  );
}

function Aside({
  lang,
  plan,
  settings,
  today,
  bands,
  mistakesDue,
  wordsDue,
  week,
}: {
  lang: Lang;
  plan: PlanEntry[];
  settings: UserSettings;
  today: string;
  bands: { listening: number | null; reading: number | null };
  mistakesDue: number;
  wordsDue: number;
  week: { done: boolean; days: number };
}) {
  const hasBand = bands.listening !== null || bands.reading !== null;
  const mock = plan.find((day) => (day.kind === "full_mock" || day.kind === "final_mock") && !day.done);
  const finished = plan.filter((day) => day.done).length;
  const backupSince = backupAge(settings.backupOn, plan[0]?.date, today);
  const daysLeft = (date: string) => {
    const days = daysBetween(today, date);
    if (days <= 0) return pick(lang, { en: "today", bn: "আজ" });
    if (days === 1) return pick(lang, { en: "tomorrow", bn: "কাল" });
    return pick(lang, { en: `in ${days} days`, bn: `${num("bn", days)} দিন পর` });
  };

  return (
    <aside className="grid content-start gap-6 lg:pt-7">
      <section>
        {hasBand ? (
          <>
            <h2 className="font-semibold">Listening</h2>
            <BandRail lang={lang} target={settings.targetBand} now={bands.listening} />
            <h2 className="mt-4 font-semibold">Reading</h2>
            <BandRail lang={lang} target={settings.targetBand} now={bands.reading} />
            <Link href="/progress" className="link">
              {pick(lang, { en: "See all progress", bn: "পুরো অগ্রগতি দেখুন" })}
            </Link>
          </>
        ) : (
          <>
            <h2 className="font-semibold">{pick(lang, { en: "Your band", bn: "আপনার band" })}</h2>
            <BandRail lang={lang} target={settings.targetBand} />
            <p className="text-[0.9375rem] text-soft">
              <Bi
                lang={lang}
                text={{
                  en: "Your own score will appear here after the first whole test.",
                  bn: "প্রথম পুরো test-এর পর আপনার score এখানে দেখা যাবে।",
                }}
              />
            </p>
          </>
        )}
      </section>
      <dl className="grid gap-3 border-t border-line pt-4">
        <Fact
          name={pick(lang, { en: "Days finished", bn: "শেষ হয়েছে" })}
          value={pick(lang, { en: `${finished} of 90`, bn: `৯০ দিনের ${num("bn", finished)}` })}
        />
        {wordsDue > 0 && (
          <Fact name={pick(lang, { en: "Words to review", bn: "ঝালাই করার শব্দ" })} value={num(lang, wordsDue)} />
        )}
        {mistakesDue > 0 && (
          <Fact name={pick(lang, { en: "Mistakes to redo", bn: "আবার করার ভুল" })} value={num(lang, mistakesDue)} />
        )}
        {mock && mock.date >= today && <Fact name={pick(lang, mock.title)} value={daysLeft(mock.date)} />}
        {settings.examDate && settings.examDate >= today && (
          <Fact
            name={pick(lang, { en: "Exam", bn: "পরীক্ষা" })}
            value={`${daysLeft(settings.examDate)}, ${formatDate(settings.examDate, singleLang(lang))}`}
          />
        )}
      </dl>
      <p className="border-t border-line pt-3">
        <Link href="/report" className="link inline-block py-1">
          {pick(lang, { en: "Report on your week", bn: "আপনার সপ্তাহের রিপোর্ট" })}
        </Link>
      </p>
      <section className="border-t border-line pt-4">
        <h2 className="font-semibold">
          <Link href="/challenge" className="link">
            Daily Challenge
          </Link>
        </h2>
        <p className="mt-1 text-soft">
          {week.done
            ? pick(lang, { en: "Done for today.", bn: "আজকেরটা হয়ে গেছে।" })
            : pick(lang, { en: "Five questions, five minutes.", bn: "পাঁচটা প্রশ্ন, পাঁচ মিনিট।" })}
          {week.days > 0 &&
            ` ${pick(lang, { en: `${week.days} of the last 7 days, the goal is ${WEEK_GOAL}.`, bn: `গত ৭ দিনের ${num("bn", week.days)} দিন, লক্ষ্য ${num("bn", WEEK_GOAL)}।` })}`}
        </p>
      </section>
      {backupSince !== null && (
        <section className="border-t border-line pt-4">
          <h2 className="font-semibold">Backup</h2>
          <p className="mt-1 mb-3 text-soft">
            {settings.backupOn
              ? pick(lang, { en: `The last one is ${backupSince} days old.`, bn: `শেষটা ${num("bn", backupSince)} দিন আগের।` })
              : pick(lang, { en: "You have none yet. One file keeps all your work safe.", bn: "এখনও একটাও নেই। এক file-এ আপনার সব কাজ নিরাপদ থাকে।" })}
          </p>
          <BackupButton lang={lang} today={today} plain />
        </section>
      )}
    </aside>
  );
}

function Fact({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-soft">{name}</dt>
      <dd className="text-right font-semibold">{value}</dd>
    </div>
  );
}
