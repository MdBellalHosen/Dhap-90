import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { SubmitButton } from "@/components/submit-button";
import { getDb } from "@/db";
import { getCodes } from "@/features/checking/queries";
import { countChecked } from "@/features/checking/state";
import { getPrompts } from "@/features/prompts/queries";
import { StartWork } from "@/features/prompts/start";
import { bandRange } from "@/features/scoring/feedback-view";
import { discardAttempt } from "@/features/tests/actions";
import { paperName, partsName, SKILL_NAMES, TRACK_NAMES } from "@/features/tests/labels";
import { FULL_TEST_DAYS, isShown, lastOf, mockBand, nextPaper, PAPERS, versionOf } from "@/features/tests/mock";
import { type FinishedAttempt, getFinished, getTests, getUnfinished, type TestSummary } from "@/features/tests/queries";
import { StartButton } from "@/features/tests/start-button";
import { secondsAllowed } from "@/features/tests/timing";
import { examOf } from "@/features/settings/types";
import type { Exam, ExamSkill } from "@/features/tests/types";
import { requireUser } from "@/lib/auth/session";
import { band, type Lang, num, pick, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Tests" };

const FULL_NOTE: Text = {
  en: "The exam, 2 hours and 45 minutes. Take the papers one after the other, or on two days.",
  bn: "পুরো পরীক্ষা, ২ ঘণ্টা ৪৫ মিনিট। Paper-গুলো পরপর দিন, বা দুই দিনে।",
};
const FOR_ITS_DAY: Text = {
  en: "Keep this test for its day in the plan: it is only new once.",
  bn: "এই test plan-এর নিজের দিনের জন্য রাখুন: নতুন থাকে একবারই।",
};
const EXTRA: Text = {
  en: "No day of the plan needs this one. Take it in the last weeks before your exam, or whenever you want a fresh measure.",
  bn: "Plan-এর কোনো দিনে এটা লাগে না। পরীক্ষার আগের শেষ কয়েক সপ্তাহে দিন, বা যখন নতুন করে মান দেখতে চান।",
};
const ACADEMIC_READING: Text = {
  en: "Its Reading is Academic, also for General Training. The letter in Writing is there.",
  bn: "এর Reading General Training-এর জন্যও Academic। Writing-এ চিঠি আছে।",
};
const ACADEMIC_ONLY: Text = {
  en: "This test has no General Training version yet, so Reading and Writing Task 1 are Academic.",
  bn: "এই test-এর General Training version এখনও নেই, তাই Reading আর Writing Task 1 এখানে Academic।",
};

const together = (...texts: Text[]): Text => ({ en: texts.map((text) => text.en).join(" "), bn: texts.map((text) => text.bn).join(" ") });

function noteOf(test: TestSummary, exam: Exam): Text {
  if (test.kind === "full") {
    const notes = [FULL_NOTE, FULL_TEST_DAYS[test.id] ? FOR_ITS_DAY : EXTRA];
    if (exam === "general" && versionOf(test, "reading", exam) === "academic") {
      notes.push(versionOf(test, "writing", exam) === "general" ? ACADEMIC_READING : ACADEMIC_ONLY);
    }
    return together(...notes);
  }
  if (test.kind === "short") {
    return test.writing.length > 0
      ? {
          en: "All four skills in about 50 minutes, for a day without time for more.",
          bn: "চারটা skill-ই প্রায় ৫০ মিনিটে, যেদিন এর বেশি সময় নেই।",
        }
      : {
          en: "Listening and Reading in about 25 minutes.",
          bn: "প্রায় ২৫ মিনিটে Listening আর Reading।",
        };
  }
  if (test.id === "weekly-1") {
    return {
      en: "Easier than the exam: it checks what the first week taught. Writing and Speaking for that day are lessons in the plan.",
      bn: "পরীক্ষার চেয়ে সহজ: প্রথম সপ্তাহে যা শিখলেন সেটাই দেখে। ওই দিনের Writing আর Speaking আছে plan-এর lesson হিসেবে।",
    };
  }
  return {
    en: "Half the length of the exam. At 70% or more you are ready for the next week.",
    bn: "পরীক্ষার অর্ধেক। ৭০% বা বেশি পেলে পরের সপ্তাহের জন্য তৈরি।",
  };
}

export default async function TestsPage() {
  const user = await requireUser();
  const [lang, tests, finished, unfinished, codes] = await Promise.all([
    getLang(),
    getTests(),
    getFinished(user.id),
    getUnfinished(user.id),
    getCodes(),
  ]);
  const checked = countChecked(user.settings.checked, codes, tests.map((test) => test.id));
  const placement = tests.find((test) => test.kind === "placement");
  const weekly = tests.filter((test) => test.kind === "weekly");
  const full = tests.filter((test) => test.kind === "full");
  const short = tests.filter((test) => test.kind === "short");
  const own = tests.filter((test) => test.own);
  const exam = examOf(user.settings);
  const names = new Map(
    (
      await getPrompts(getDb(), unfinished.filter((one) => one.testId === "bank").flatMap((one) => one.prompts?.slice(-1) ?? []))
    ).map((prompt) => [prompt.id, prompt.title]),
  );
  const { track } = user.settings;

  return (
    <div className="grid max-w-3xl gap-12">
      <h1 className="text-4xl font-bold">{pick(lang, { en: "Tests", bn: "Test" })}</h1>

      {tests.length === 0 && (
        <p>
          {pick(lang, {
            en: "The tests are not in the database yet. Redeploy the app in Vercel, then open this page again. On your own computer, run npm run db:seed.",
            bn: "Database-এ এখনও test নেই। Vercel-এ redeploy করে এই page আবার খুলুন। নিজের PC-তে হলে npm run db:seed চালান।",
          })}
        </p>
      )}

      {unfinished.length > 0 && (
        <section className="-mt-4">
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Not handed in yet", bn: "এখনও জমা দেননি" })}</h2>
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-xl border border-line bg-sheet">
            {unfinished.map((attempt) => (
              <li key={attempt.id} className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
                <p>
                  <span className="font-semibold">{pick(lang, names.get(attempt.prompts?.at(-1) ?? "") ?? attempt.title)}</span>
                  <span className="block text-soft">
                    {[pick(lang, paperName(attempt.paper, attempt.mode)), partsName(attempt.parts)]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href={`/attempts/${attempt.id}`} className="button button-main">
                    {pick(lang, { en: "Carry on", bn: "চালিয়ে যান" })}
                  </Link>
                  <form action={discardAttempt}>
                    <input type="hidden" name="id" value={attempt.id} />
                    <SubmitButton className="button button-plain">
                      {pick(lang, { en: "Throw away", bn: "বাদ দিন" })}
                    </SubmitButton>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {placement && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Find your level", bn: "নিজের level জানুন" })}</h2>
          <p className="mt-2 max-w-prose">
            {track ? (
              pick(lang, {
                en: `Last time: ${TRACK_NAMES[track].name.en}, ${TRACK_NAMES[track].level.en}.`,
                bn: `গতবার: ${TRACK_NAMES[track].name.bn}, ${TRACK_NAMES[track].level.bn}।`,
              })
            ) : (
              <Bi
                lang={lang}
                text={{
                  en: "30 questions, about 25 minutes: grammar, reading and listening. It tells you where to start in the 90-day plan.",
                  bn: "৩০টা প্রশ্ন, প্রায় ২৫ মিনিট: grammar, reading আর listening। ৯০ দিনের plan কোথা থেকে শুরু করবেন তা বলে দেবে।",
                }}
              />
            )}
          </p>
          <div className="mt-4">
            <StartButton testId={placement.id} paper="placement" mode="test" plain={Boolean(track)}>
              {track
                ? pick(lang, { en: "Take it again", bn: "আবার দিন" })
                : pick(lang, { en: "Take the Placement Test", bn: "Placement Test দিন" })}
            </StartButton>
          </div>
        </section>
      )}

      {full.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Full tests", bn: "পুরো test" })}</h2>
          <p className="mt-2 max-w-prose">
            <Bi
              lang={lang}
              text={{
                en: "Four papers, then an overall band. Tests 1 to 4 come in the plan on Days 28, 56, 84 and 90. The others are extra.",
                bn: "চারটা paper, তারপর overall band। ১ থেকে ৪ plan-এ আসে দিন ২৮, ৫৬, ৮৪ আর ৯০-এ। বাকিগুলো বাড়তি।",
              }}
            />
          </p>
          <TestList lang={lang} tests={full} finished={finished} exam={exam} />
        </section>
      )}

      {weekly.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Weekly tests", bn: "সাপ্তাহিক test" })}</h2>
          <p className="mt-2 max-w-prose">
            <Bi
              lang={lang}
              text={{
                en: "One for the last day of each week. Weeks 4, 8 and 12 end with a full test.",
                bn: "প্রতি সপ্তাহের শেষ দিনে একটা। সপ্তাহ ৪, ৮ ও ১২ শেষ হয় পুরো test দিয়ে।",
              }}
            />
          </p>
          <TestList lang={lang} tests={weekly} finished={finished} exam={exam} />
        </section>
      )}

      {short.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Short tests", bn: "ছোট test" })}</h2>
          <p className="mt-2 max-w-prose">
            <Bi
              lang={lang}
              text={{
                en: "For a busy day. They are not part of the plan, so take them whenever you like.",
                bn: "ব্যস্ত দিনের জন্য। এগুলো plan-এর অংশ নয়, তাই যখন খুশি দিন।",
              }}
            />
          </p>
          <TestList lang={lang} tests={short} finished={finished} exam={exam} />
        </section>
      )}

      {own.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Made in your chat", bn: "Chat-এ বানানো" })}</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {own.map((test) => (
              <li key={test.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <span>
                  <span className="font-semibold">{pick(lang, test.title)}</span>
                  <span className="block text-soft">
                    {pick(lang, {
                      en: `${test.sections.reduce((sum, section) => sum + section.questions, 0)} questions, written by AI`,
                      bn: `${num("bn", test.sections.reduce((sum, section) => sum + section.questions, 0))}টা প্রশ্ন, AI-এর লেখা`,
                    })}
                  </span>
                </span>
                <StartButton testId={test.id} paper="drill" mode="practice" plain>
                  {pick(lang, { en: "Start", bn: "শুরু করুন" })}
                </StartButton>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Practise one question type", bn: "এক ধরনের প্রশ্ন practice" })}</h2>
        <p className="mt-2 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "Short drills for all 16 kinds of question, with the way to answer each one.",
              bn: "১৬ ধরনের প্রশ্নের ছোট ছোট drill, সাথে প্রতিটার উত্তর দেওয়ার কৌশল।",
            }}
          />
        </p>
        <Link href="/practice" className="button button-plain mt-4">
          {pick(lang, { en: "Open practice", bn: "Practice খুলুন" })}
        </Link>
      </section>

      <section className="border-t border-line pt-6 text-soft">
        <h2 className="font-semibold">{pick(lang, { en: "About these questions", bn: "এই প্রশ্নগুলো নিয়ে" })}</h2>
        <p className="mt-1 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: `They are new, and come from no book. AI wrote them and a program checked them. ${
                checked === 0
                  ? "No teacher has read them yet."
                  : `A person has checked the answers of ${checked} of the ${tests.length} tests and drills.`
              } The voices are made by a computer. If an answer looks wrong to you, trust the passage. For a measure of your level, take the official practice tests too.`,
              bn: `এগুলো নতুন লেখা, কোনো বই থেকে নেওয়া নয়। AI লিখেছে, program মিলিয়ে দেখেছে। ${
                checked === 0
                  ? "কোনো শিক্ষক এখনও পড়ে দেখেননি।"
                  : `${num("bn", tests.length)}টা test ও drill-এর মধ্যে ${num("bn", checked)}টার উত্তর একজন মানুষ মিলিয়ে দেখেছেন।`
              } কণ্ঠগুলো computer-এর তৈরি। কোনো উত্তর ভুল মনে হলে passage-কেই ঠিক ধরুন। নিজের মান যাচাই করতে অফিসিয়াল practice test-ও দিন।`,
            }}
          />
        </p>
        <Link href="/content/check" className="link mt-2 inline-block">
          {pick(lang, { en: "Have them checked", bn: "কাউকে দিয়ে মিলিয়ে নিন" })}
        </Link>
      </section>
    </div>
  );
}

const papersOf = (test: TestSummary): ExamSkill[] =>
  PAPERS.filter((paper) =>
    paper === "writing" || paper === "speaking"
      ? test[paper].length > 0
      : test.sections.some((section) => section.skill === paper),
  );

type Shown = { lang: Lang; finished: FinishedAttempt[]; exam: Exam };

/** One line for each test. The first one that is not done is open. */
function TestList({ tests, ...shown }: Shown & { tests: TestSummary[] }) {
  const { lang, finished, exam } = shown;
  const done = (test: TestSummary) => papersOf(test).filter((paper) => lastOf(finished, { test, exam }, paper)).length;
  const next = tests.find((test) => done(test) < papersOf(test).length)?.id;
  return (
    <div className="mt-3 divide-y divide-line border-y border-line">
      {tests.map((test) => {
        const overall = test.kind === "full" ? mockBand(finished, { test, exam }) : null;
        return (
          <details key={test.id} open={test.id === next}>
            <summary className="flex min-h-13 items-center justify-between gap-4 py-2">
              <span className="text-lg font-semibold">{pick(lang, test.title)}</span>
              <span className={overall === null ? "text-soft tabular-nums" : "font-semibold"}>
                {overall === null
                  ? `${num(lang, done(test))} / ${num(lang, papersOf(test).length)}`
                  : pick(lang, { en: `Band ${band(lang, overall)}`, bn: `Band ${band(lang, overall)}` })}
              </span>
            </summary>
            <div className="pb-6">
              <div className="mt-1 divide-y divide-line overflow-hidden rounded-xl border border-line bg-sheet">
                {papersOf(test).map((paper) => (
                  <Paper key={paper} {...shown} test={test} paper={paper} last={lastOf(finished, { test, exam }, paper)} />
                ))}
              </div>
              {test.kind === "full" && <Overall {...shown} test={test} />}
              <p className="mt-3 max-w-prose text-soft">
                <Bi lang={lang} text={noteOf(test, exam)} />
              </p>
            </div>
          </details>
        );
      })}
    </div>
  );
}

/** The overall band, or what is still missing for it. */
function Overall({ lang, test, finished, exam }: Shown & { test: TestSummary }) {
  const overall = mockBand(finished, { test, exam });
  const next = nextPaper(finished, { test, exam });
  if (overall !== null) {
    return (
      <p className="mt-4 max-w-prose">
        <span className="text-xl font-bold">
          {pick(lang, { en: `Overall band ${band(lang, overall)}, estimated`, bn: `Overall band ${band(lang, overall)}, আন্দাজ` })}
        </span>
        <span className="block text-soft">
          <Bi
            lang={lang}
            text={{
              en: "The average of your last result in each paper. Take one paper again and this changes with it.",
              bn: "প্রতিটা paper-এর শেষ ফলের গড়। কোনো একটা paper আবার দিলে এটাও বদলাবে।",
            }}
          />
        </span>
      </p>
    );
  }
  return (
    <p className="mt-4 max-w-prose text-soft">
      {next
        ? pick(lang, {
            en: `The overall band comes when all four papers are done. Next: ${SKILL_NAMES[next]}.`,
            bn: `চারটা paper শেষ হলে overall band আসবে। এরপর: ${SKILL_NAMES[next]}।`,
          })
        : pick(lang, {
            en: "The overall band comes when Writing and Speaking have been scored. Open the result and press Get feedback.",
            bn: "Writing আর Speaking-এর score হলে overall band আসবে। ফলের পাতা খুলে \"Feedback নিন\" চাপুন।",
          })}
    </p>
  );
}

function Paper({
  lang,
  test,
  exam,
  paper,
  last,
}: {
  lang: Lang;
  test: TestSummary;
  exam: Exam;
  paper: ExamSkill;
  last?: FinishedAttempt;
}) {
  const name = SKILL_NAMES[paper];
  const work = paper === "writing" || paper === "speaking";
  const version = versionOf(test, paper, exam);
  const general = version === "general";
  const sections = test.sections.filter((section) => section.skill === paper && isShown(test, section, exam));
  const tasks = general ? test.writingGeneral : test.writing;
  const questions = sections.reduce((sum, section) => sum + section.questions, 0);
  const minutes = Math.round((secondsAllowed(paper, "test", sections) ?? 0) / 60);
  const about: Text =
    paper === "writing"
      ? tasks.length === 2
        ? { en: "Task 1 and Task 2, 60 minutes", bn: "Task 1 ও Task 2, ৬০ মিনিট" }
        : !tasks[0]!.startsWith("w2")
          ? { en: "Task 1, 20 minutes", bn: "Task 1, ২০ মিনিট" }
          : { en: "Task 2, 40 minutes", bn: "Task 2, ৪০ মিনিট" }
      : paper === "speaking"
        ? test.speaking.length > 1
          ? { en: "Parts 1, 2 and 3, 11 to 14 minutes", bn: "Part 1, 2 ও 3, ১১ থেকে ১৪ মিনিট" }
          : { en: "Part 2 and Part 3, 7 to 9 minutes", bn: "Part 2 ও 3, ৭ থেকে ৯ মিনিট" }
        : {
            en: `${questions} questions, ${minutes} minutes`,
            bn: `${num("bn", questions)}টা প্রশ্ন, ${num("bn", minutes)} মিনিট`,
          };
  const take = pick(lang, { en: `Take the ${name} test`, bn: `${name} test দিন` });

  return (
    <div className="grid gap-4 p-4 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div>
          <h3 className="text-xl font-bold">{name}</h3>
          <p className="text-soft">
            {pick(lang, about)}
            {general && ", General Training"}
          </p>
          {last && (
            <p>
              <Link href={`/attempts/${last.id}/result`} className="link">
                {pick(lang, { en: "Last result", bn: "শেষ ফল" })}
                {last.raw !== null && `: ${num(lang, last.raw)} / ${num(lang, last.max ?? 0)}`}
                {last.band !== null && (work ? `: ${bandRange(lang, last.band)}` : `, band ${band(lang, last.band)}`)}
              </Link>
            </p>
          )}
        </div>
        {work ? (
          <StartWork paper={paper} mode="test" testId={test.id}>
            {take}
          </StartWork>
        ) : (
          <StartButton testId={test.id} paper={paper} mode="test">
            {take}
          </StartButton>
        )}
      </div>
      {!work && (
        <details>
          <summary className="link inline-block min-h-9">
            {pick(lang, { en: "Practise one part, without a clock", bn: "সময় ছাড়া এক অংশ practice করুন" })}
          </summary>
          <p className="mt-1 text-soft">
            {pick(lang, {
              en: "Only after the test: a part that you have seen is no test any more.",
              bn: "Test দেওয়ার পরে: আগে দেখা অংশ আর test থাকে না।",
            })}
          </p>
          <ul className="mt-2 grid gap-2">
            {sections.map((section) => (
              <li key={section.partNo} className="flex flex-wrap items-center justify-between gap-3">
                <span>
                  {num(lang, section.partNo)}. <span lang="en">{section.title}</span>
                </span>
                <StartButton testId={test.id} paper={paper} mode="practice" part={section.partNo} plain>
                  {pick(lang, { en: `Practise Part ${section.partNo}`, bn: `Part ${num("bn", section.partNo)} practice` })}
                </StartButton>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
