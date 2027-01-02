"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { type Lang, num, pick } from "@/lib/i18n";

import { learnWords } from "./actions";
import { meaningQuestion, mixed, mixer, type QuizWord } from "./quiz";
import { WordHead } from "./question";

/**
 * Before learning a set: which of these words does the learner know already?
 * Those come back once, after a month, and the rest is what there is to learn.
 */
export function KnownCheck({ lang, words, others, seed, back }: { lang: Lang; words: QuizWord[]; others: QuizWord[]; seed: number; back: string }) {
  const router = useRouter();
  const [questions] = useState(() => {
    const random = mixer(seed);
    return mixed(words, random).map((word) => meaningQuestion(word, [...words, ...others], random));
  });
  const [place, setPlace] = useState(0);
  const [known, setKnown] = useState<string[]>([]);
  const [state, setState] = useState<"asking" | "saving" | "failed">("asking");
  const question = questions[place];

  async function finish(ids: string[]) {
    setState("saving");
    try {
      if (ids.length > 0) await learnWords(ids.map((id) => ({ id, right: true, known: true })));
      router.replace(back);
    } catch {
      setState("failed");
    }
  }

  function answer(right: boolean) {
    const next = right ? [...known, question!.word.id] : known;
    setKnown(next);
    setPlace(place + 1);
    if (place + 1 === questions.length) void finish(next);
  }

  if (!question) {
    return (
      <div className="max-w-2xl" role="status">
        <p className="text-2xl font-semibold">
          {pick(lang, {
            en: `You knew ${known.length} of ${questions.length}.`,
            bn: `${num("bn", questions.length)}টার মধ্যে ${num("bn", known.length)}টা জানতেন।`,
          })}
        </p>
        {state === "failed" ? (
          <p role="alert" className="mt-3 font-semibold text-wrong">
            {pick(lang, { en: "This was not saved.", bn: "এটা save হয়নি।" })}{" "}
            <button type="button" className="underline" onClick={() => void finish(known)}>
              {pick(lang, { en: "Try again", bn: "আবার চেষ্টা করুন" })}
            </button>
          </p>
        ) : (
          <p className="mt-2 text-soft">{pick(lang, { en: "Opening the words that are left.", bn: "বাকি শব্দগুলো খোলা হচ্ছে।" })}</p>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <div aria-hidden="true" className="h-2 overflow-hidden rounded-sm bg-line">
        <div className="h-full bg-brand" style={{ width: `${(place / questions.length) * 100}%` }} />
      </div>
      <p className="mt-3 mb-4 text-soft">
        {num(lang, place + 1)} / {num(lang, questions.length)}
      </p>
      <WordHead key={question.word.id} lang={lang} word={question.word} big />
      {question.kind === "meaning" && (
        <div role="group" aria-label={question.word.en} className="mt-5 grid gap-2">
          {question.options.map((option) => (
            <button
              key={`${question.word.id}-${option}`}
              type="button"
              lang="bn"
              className="choice w-full text-left hover:border-brand"
              onClick={() => answer(option === question.word.bn)}
            >
              {option}
            </button>
          ))}
          <button type="button" className="button button-plain mt-2" onClick={() => answer(false)}>
            {pick(lang, { en: "I do not know this word", bn: "শব্দটা জানি না" })}
          </button>
        </div>
      )}
    </div>
  );
}
