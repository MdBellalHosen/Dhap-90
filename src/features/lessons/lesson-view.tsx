"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Bi } from "@/components/bi";
import { AskButton } from "@/features/chat/ask-button";
import { Tick } from "@/features/tests/result/part-review";
import type { Work } from "@/features/scoring/queries";
import { WordLookup } from "@/features/words/lookup";
import { type Lang, num, pick, type Text } from "@/lib/i18n";

import { finishLesson } from "./actions";
import { isPassed } from "./marking";
import { type Answered, optionText, Practice } from "./practice";
import type { Lesson } from "./types";
import { YourTurn } from "./your-turn";

type Step = "learn" | "practice" | "result" | "turn" | "done";
type Next = { href: string; text: Text };

/** A lesson from the rule to the learner's own sentence. */
export function LessonView({
  lang,
  lesson,
  saved,
  work = null,
  ready = false,
  exam = null,
  next,
  start = "learn",
}: {
  lang: Lang;
  lesson: Lesson;
  /** Text the learner wrote for this lesson before. */
  saved: string;
  /** The same text, or the recording, with its feedback. */
  work?: Work | null;
  /** An AI service is set up. */
  ready?: boolean;
  /** A whole exam task to use the lesson in. */
  exam?: Next | null;
  next: Next;
  start?: Step;
}) {
  const hasPractice = lesson.exercises.length > 0;
  const hasText = lesson.points.length > 0 || lesson.worked !== null;
  const [step, setStep] = useState<Step>(hasText ? start : hasPractice ? "practice" : "turn");
  const [answers, setAnswers] = useState<Answered[]>([]);
  const [round, setRound] = useState(0);
  const [again, setAgain] = useState(false);
  const [unsaved, setUnsaved] = useState<Answered[] | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    top.current?.scrollIntoView({ block: "start" });
  }, [step, round]);

  function save(list: Answered[]) {
    setUnsaved(null);
    finishLesson(
      lesson.id,
      Object.fromEntries(list.map((one) => [one.exercise.no, one.value])),
      list.filter((one) => one.also).map((one) => one.exercise.no),
    ).catch(() => setUnsaved(list));
  }

  const steps: { key: Step; text: Text }[] = [
    ...(hasText ? [{ key: "learn" as const, text: { en: "Learn", bn: "শিখুন" } }] : []),
    ...(hasPractice ? [{ key: "practice" as const, text: { en: "Practise", bn: "Practice" } }] : []),
    ...(lesson.task ? [{ key: "turn" as const, text: { en: "Your turn", bn: "এবার আপনি" } }] : []),
  ];
  const shown: Step = step === "result" ? "practice" : step === "done" ? steps.at(-1)!.key : step;
  const after = lesson.task ? "turn" : "done";

  return (
    <div ref={top} className="scroll-mt-4">
      {steps.length > 1 && (
        <nav aria-label={pick(lang, { en: "Steps", bn: "ধাপ" })} className="mb-6">
          <ol className="flex flex-wrap gap-x-6 border-b border-line">
            {steps.map((one) => (
              <li key={one.key}>
                <button
                  type="button"
                  aria-current={shown === one.key ? "step" : undefined}
                  onClick={() => setStep(one.key)}
                  className="-mb-px min-h-11 border-b-3 border-transparent text-soft aria-[current=step]:border-petrol aria-[current=step]:font-semibold aria-[current=step]:text-ink"
                >
                  {pick(lang, one.text)}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {step === "learn" && (
        <Learn lang={lang} lesson={lesson} onNext={() => setStep(hasPractice ? "practice" : after)} hasPractice={hasPractice} />
      )}

      {step === "practice" && (
        <div className={lesson.passage ? "grid gap-8 lg:grid-cols-2" : ""}>
          {lesson.passage && <PassageText lang={lang} passage={lesson.passage} />}
          <Practice
            key={round}
            lang={lang}
            exercises={
              again ? answers.filter((one) => !one.mark.correct).map((one) => one.exercise) : lesson.exercises
            }
            audio={lesson.audio}
            onFinish={(list) => {
              if (!again) {
                setAnswers(list);
                save(list);
              } else {
                // Only practice: the first result is the one that counts.
                setAnswers((before) => before.map((one) => list.find((two) => two.exercise.no === one.exercise.no) ?? one));
              }
              setStep("result");
            }}
          />
        </div>
      )}

      {step === "result" && (
        <Result
          lang={lang}
          lesson={lesson}
          answers={answers}
          second={again}
          next={next}
          onAgain={() => {
            setAgain(true);
            setRound(round + 1);
            setStep("practice");
          }}
          onTurn={lesson.task ? () => setStep("turn") : null}
        />
      )}

      {step === "turn" && lesson.task && (
        <YourTurn
          lang={lang}
          lessonId={lesson.id}
          task={lesson.task}
          saved={saved}
          work={work}
          ready={ready}
          onDone={() => setStep("done")}
        />
      )}

      {step === "done" && (
        <div className="max-w-2xl">
          <p className="text-2xl font-bold">{pick(lang, { en: "Lesson finished", bn: "Lesson শেষ" })}</p>
          <Use lang={lang} use={lesson.use} />
          <div className="mt-6 flex flex-wrap gap-3">
            {exam && (
              <Link href={exam.href} className="button button-main">
                {pick(lang, exam.text)}
              </Link>
            )}
            <Link href={next.href} className={`button ${exam ? "button-plain" : "button-main"}`}>
              {pick(lang, next.text)}
            </Link>
          </div>
        </div>
      )}

      {unsaved && (
        <div role="alert" className="mt-6 max-w-2xl border-l-4 border-brick pl-4">
          <p className="font-semibold text-brick">
            {pick(lang, { en: "Your result was not saved.", bn: "আপনার ফল save হয়নি।" })}
          </p>
          <button type="button" className="button button-plain mt-2" onClick={() => save(unsaved)}>
            {pick(lang, { en: "Save it again", bn: "আবার save করুন" })}
          </button>
        </div>
      )}
    </div>
  );
}

function Learn({ lang, lesson, onNext, hasPractice }: { lang: Lang; lesson: Lesson; onNext: () => void; hasPractice: boolean }) {
  return (
    <div className="grid max-w-2xl grid-cols-[minmax(0,1fr)] gap-8">
      {lesson.points.map((point, i) => (
        <section key={i} className="grid grid-cols-[minmax(0,1fr)] gap-3">
          {point.title && (
            <h2 className="text-xl font-bold">
              <Bi lang={lang} text={point.title} />
            </h2>
          )}
          {point.text && (
            <p>
              <Bi lang={lang} text={point.text} second="mt-1 block text-soft" />
            </p>
          )}
          {point.table && (
            <div className="overflow-x-auto rounded-lg border border-line bg-sheet">
              <table lang="en" className="w-full text-left">
                <thead>
                  <tr className="border-b-2 border-line">
                    {point.table.head.map((cell, j) => (
                      <th key={j} scope="col" className="px-4 py-2 font-semibold">
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {point.table.rows.map((row, j) => (
                    <tr key={j}>
                      {row.map((cell, k) => (
                        <td key={k} className={`px-4 py-2 align-top ${k === 0 ? "font-semibold" : ""}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {point.examples && (
            <ul className="grid gap-2 border-l-4 border-petrol pl-4">
              {point.examples.map(([en, bn]) => (
                <li key={en}>
                  <span lang="en" className="block text-lg font-semibold">
                    {en}
                  </span>
                  {lang !== "en" && (
                    <span lang="bn" className="block text-soft">
                      {bn}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {lesson.slips.length > 0 && (
        <section>
          <h2 className="text-xl font-bold">
            {pick(lang, { en: "What Bangla speakers often say", bn: "বাংলাভাষীরা যা প্রায়ই ভুল করেন" })}
          </h2>
          <ul className="mt-3 grid gap-4">
            {lesson.slips.map((slip) => (
              <li key={slip.wrong}>
                <p lang="en" className="flex gap-2 text-brick">
                  <Tick right={false} />
                  <span className="line-through decoration-1">{slip.wrong}</span>
                </p>
                <p lang="en" className="flex gap-2 font-semibold text-petrol">
                  <Tick right />
                  {slip.right}
                </p>
                <p className="ml-6">
                  <Bi lang={lang} text={slip.why} />
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {lesson.worked && (
        <section>
          <h2 className="text-xl font-bold">{pick(lang, { en: "One together", bn: "একসাথে একটা করি" })}</h2>
          <p lang="en" className="mt-2 text-lg font-semibold">
            {lesson.worked.question}
          </p>
          <ol className="mt-3 grid list-decimal gap-2 pl-6">
            {lesson.worked.steps.map((one) => (
              <li key={one.en} className="pl-1">
                <Bi lang={lang} text={one} />
              </li>
            ))}
          </ol>
          <p className="mt-3">
            {pick(lang, { en: "Answer:", bn: "উত্তর:" })} <strong lang="en">{lesson.worked.answer}</strong>
          </p>
        </section>
      )}

      <div>
        <button type="button" className="button button-main" onClick={onNext}>
          {hasPractice
            ? pick(lang, {
                en: `Start practice: ${lesson.exercises.length} questions`,
                bn: `Practice শুরু: ${num("bn", lesson.exercises.length)}টা প্রশ্ন`,
              })
            : pick(lang, { en: "Your turn", bn: "এবার আপনি" })}
        </button>
      </div>
    </div>
  );
}

function PassageText({ lang, passage }: { lang: Lang; passage: NonNullable<Lesson["passage"]> }) {
  const [translated, setTranslated] = useState(false);
  return (
    <article className="self-start rounded-xl border border-line bg-sheet p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 lang="en" className="text-xl font-bold">
          {passage.title}
        </h2>
        <button type="button" aria-pressed={translated} className="link min-h-9" onClick={() => setTranslated(!translated)}>
          {translated ? pick(lang, { en: "Hide Bangla", bn: "বাংলা লুকান" }) : pick(lang, { en: "Show Bangla", bn: "বাংলা দেখান" })}
        </button>
      </div>
      <div className="mt-3">
        <WordLookup lang={lang} source={passage.title}>
      {passage.paragraphs.map(([en, bn]) => (
        <div key={en} className="mt-3">
          <p lang="en" className="reading">
            {en}
          </p>
          {translated && (
            <p lang="bn" className="mt-1 text-soft">
              {bn}
            </p>
          )}
        </div>
      ))}
        </WordLookup>
      </div>
    </article>
  );
}

function Use({ lang, use }: { lang: Lang; use: Text | null }) {
  if (!use) return null;
  return (
    <section className="mt-6 border-l-4 border-petrol pl-4">
      <h3 className="font-bold">{pick(lang, { en: "Use it in IELTS", bn: "IELTS-এ লাগান" })}</h3>
      <p>
        <Bi lang={lang} text={use} />
      </p>
    </section>
  );
}

function Result({
  lang,
  lesson,
  answers,
  second,
  next,
  onAgain,
  onTurn,
}: {
  lang: Lang;
  lesson: Lesson;
  answers: Answered[];
  second: boolean;
  next: Next;
  onAgain: () => void;
  onTurn: (() => void) | null;
}) {
  const wrong = answers.filter((one) => !one.mark.correct);
  const right = answers.length - wrong.length;
  const passed = isPassed(right, answers.length);
  const message: Text =
    wrong.length === 0
      ? { en: "Every answer is right.", bn: "সব উত্তর ঠিক।" }
      : passed
        ? { en: "Good. You know this.", bn: "ভালো। এটা আপনি জানেন।" }
        : lesson.kind === "intro"
          ? { en: "Read the lesson once more before you go on.", bn: "এগোনোর আগে lesson-টা আরেকবার পড়ুন।" }
          : {
              en: "Under 80%, so this lesson comes back in your review.",
              bn: "৮০%-এর কম, তাই এই lesson review-তে আবার আসবে।",
            };

  return (
    <div className="max-w-2xl">
      <p className="text-3xl font-bold tabular-nums">
        {num(lang, right)} / {num(lang, answers.length)}
      </p>
      <p className="mt-1 text-xl">{pick(lang, message)}</p>

      {wrong.length > 0 && (
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {wrong.map(({ exercise, value }) => (
            <li key={exercise.no} className="py-3">
              <p lang="en" className="font-semibold">
                {exercise.prompt.replace(/___/g, "______")}
              </p>
              <p lang="en" className="text-brick">
                {optionText(value, lang)}
              </p>
              <p lang="en" className="font-semibold text-petrol">
                {optionText(exercise.accepted[0]!, lang)}
              </p>
              <p>
                <Bi lang={lang} text={exercise.explain} />
              </p>
              <AskButton lang={lang} about={{ kind: "exercise", id: `${lesson.id}/${exercise.no}`, answer: value }} />
            </li>
          ))}
        </ul>
      )}
      {wrong.length > 0 && !second && lesson.kind !== "intro" && (
        <p className="mt-3 text-soft">
          {pick(lang, {
            en: "These are under Mistakes now, and come back in two days.",
            bn: "এগুলো এখন ভুলের তালিকায়, দুই দিন পর আবার আসবে।",
          })}
        </p>
      )}

      {!onTurn && <Use lang={lang} use={lesson.use} />}

      <div className="mt-6 flex flex-wrap gap-3">
        {onTurn ? (
          <button type="button" className="button button-main" onClick={onTurn}>
            {pick(lang, { en: "Your turn", bn: "এবার আপনি" })}
          </button>
        ) : (
          <Link href={next.href} className="button button-main">
            {pick(lang, next.text)}
          </Link>
        )}
        {wrong.length > 0 && (
          <button type="button" className="button button-plain" onClick={onAgain}>
            {pick(lang, { en: "Do the wrong ones again", bn: "ভুলগুলো আবার করুন" })}
          </button>
        )}
      </div>
    </div>
  );
}
