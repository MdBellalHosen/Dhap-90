"use client";

import { useState } from "react";

import { useHeld } from "@/components/use-held";
import { Bi } from "@/components/bi";
import { Tick } from "@/features/tests/result/part-review";
import { type Lang, pick, type Text } from "@/lib/i18n";

import { Finish, Steps } from "./shell";

export type LongOne = { sentence: string; questions: { ask: Text; options: string[]; right: string; why: Text }[] };

/** One long sentence and three questions: who, does what, and what it means. */
export function Unpack({ lang, sentences: fresh, back }: { lang: Lang; sentences: LongOne[]; back: { href: string; text: Text } }) {
  const [sentences, renew] = useHeld(fresh);
  const [round, setRound] = useState(0);
  const [at, setAt] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [marks, setMarks] = useState<number[]>([]);
  const one = sentences[at];

  if (!one) {
    const score = marks.reduce((sum, mark) => sum + mark, 0);
    return (
      <Finish
        key={round}
        lang={lang}
        kind="unpack"
        practiceKey="all"
        score={score}
        total={sentences.length * 3}
        say={{
          en: "In the exam do this with one sentence in each passage: the one that answers a question you are not sure of.",
          bn: "পরীক্ষায় প্রতি passage-এ একটা sentence নিয়ে এটা করুন: যে প্রশ্নে নিশ্চিত নন, তার উত্তরের sentence।",
        }}
        back={back}
        onAgain={() => {
          renew();
          setAnswers([]);
          setMarks([]);
          setAt(0);
          setRound(round + 1);
        }}
      />
    );
  }

  const done = answers.length === one.questions.length;
  return (
    <div className="max-w-2xl">
      <Steps lang={lang} at={at} marks={marks.map((mark) => mark === 3)} total={sentences.length} />
      <p lang="en" className="reading rounded-lg border border-line bg-sheet p-4 text-lg">
        {one.sentence}
      </p>
      {one.questions.slice(0, answers.length + 1).map((question, i) => {
        const given = answers[i];
        return (
          <section key={i} className="mt-6">
            <p className="font-semibold">
              <Bi lang={lang} text={question.ask} second="block font-normal text-soft" />
            </p>
            <div role="group" aria-label={question.ask.en} className="mt-2 grid gap-2">
              {question.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  lang="en"
                  disabled={given !== undefined}
                  onClick={() => setAnswers([...answers, option])}
                  className={`choice text-left disabled:cursor-default ${
                    given !== undefined && option === question.right ? "border-correct bg-correct-wash font-semibold" : given === option ? "border-wrong text-wrong" : ""
                  }`}
                >
                  {given !== undefined && (option === question.right || option === given) && <Tick right={option === question.right} />}
                  {option}
                </button>
              ))}
            </div>
            {given !== undefined && (
              <p className="mt-2" role="status">
                <Bi lang={lang} text={question.why} />
              </p>
            )}
          </section>
        );
      })}
      {done && (
        <button
          type="button"
          autoFocus
          className="button button-main mt-5 max-sm:w-full"
          onClick={() => {
            setMarks([...marks, one.questions.filter((question, i) => answers[i] === question.right).length]);
            setAnswers([]);
            setAt(at + 1);
          }}
        >
          {at + 1 < sentences.length ? pick(lang, { en: "Next sentence", bn: "পরের sentence" }) : pick(lang, { en: "See your result", bn: "ফল দেখুন" })}
        </button>
      )}
    </div>
  );
}
