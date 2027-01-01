"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { type Lang, num, pick, type Text } from "@/lib/i18n";

import { reviewWord } from "./actions";
import { gapQuestion, meaningQuestion, mixer, type QuizWord, type WordQuestion } from "./quiz";
import { WordQuiz } from "./question";
import { OwnSentences } from "./sentences";

type DueWord = QuizWord & { step: number };

/** One question for each word that is due. Wrong ones come once more at the end. */
export function Review({
  lang,
  words,
  others,
  seed,
  more,
  next,
  children,
}: {
  lang: Lang;
  words: DueWord[];
  others: QuizWord[];
  seed: number;
  /** How many are due besides these. */
  more: number;
  next: { href: string; text: Text };
  /** Shown when nothing is due. */
  children: React.ReactNode;
}) {
  const router = useRouter();
  // Answers change the list on the server, but not this sitting.
  const [first] = useState(() => {
    const random = mixer(seed);
    // First the meaning, and from the second time on writing the word itself.
    return words.map(
      (word): WordQuestion =>
        word.step % 2 === 0 ? meaningQuestion(word, [...words, ...others], random) : gapQuestion(word),
    );
  });
  const [questions, setQuestions] = useState(first);
  const [place, setPlace] = useState(0);
  const [wrong, setWrong] = useState<QuizWord[]>([]);
  const [unsaved, setUnsaved] = useState<{ id: string; right: boolean }[]>([]);
  const question = questions[place];
  const finished = first.length > 0 && !question;
  useEffect(() => {
    // The number beside "Words" in the menu.
    if (finished) router.refresh();
  }, [finished, router]);

  if (first.length === 0) return children;

  async function save(list: { id: string; right: boolean }[]) {
    for (const one of list) {
      try {
        await reviewWord(one.id, one.right);
        setUnsaved((before) => before.filter((other) => other.id !== one.id));
      } catch {
        setUnsaved((before) => [...before.filter((other) => other.id !== one.id), one]);
      }
    }
  }

  const failed = unsaved.length > 0 && (
    <div role="alert" className="mt-6 border-l-4 border-brick pl-4">
      <p className="font-semibold text-brick">
        {pick(lang, { en: `${unsaved.length} answers were not saved.`, bn: `${num("bn", unsaved.length)}টা উত্তর save হয়নি।` })}
      </p>
      <button type="button" className="button button-plain mt-2" onClick={() => void save(unsaved)}>
        {pick(lang, { en: "Save them again", bn: "আবার save করুন" })}
      </button>
    </div>
  );

  if (!question) {
    return (
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold tabular-nums">
          {num(lang, first.length - wrong.length)} / {num(lang, first.length)}
        </h2>
        <p className="mt-2">
          {wrong.length === 0
            ? pick(lang, { en: "You remembered every word.", bn: "সব শব্দ মনে আছে।" })
            : pick(lang, {
                en: "The ones you missed come back tomorrow. The others wait longer each time.",
                bn: "যেগুলো পারেননি সেগুলো কাল আসবে। বাকিগুলো প্রতিবার আরও দেরিতে আসবে।",
              })}
        </p>
        {more > 0 && (
          <p className="mt-2">
            {pick(lang, { en: `${more} more are waiting for today.`, bn: `আজকের আরও ${num("bn", more)}টা বাকি।` })}
          </p>
        )}
        {failed}
        <div className="mt-8">
          <OwnSentences lang={lang} words={wrong.slice(0, 3)} next={next} />
        </div>
      </div>
    );
  }

  const again = place >= first.length;
  return (
    <div className="max-w-2xl">
      <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-line">
        <div className="h-full bg-petrol" style={{ width: `${(place / questions.length) * 100}%` }} />
      </div>
      <p className="mt-3 mb-3 text-soft">
        {again
          ? pick(lang, { en: "Once more", bn: "আরেকবার" })
          : pick(lang, {
              en: `Word ${place + 1} of ${first.length}`,
              bn: `শব্দ ${num("bn", place + 1)} / ${num("bn", first.length)}`,
            })}
      </p>
      <WordQuiz
        key={place}
        lang={lang}
        question={question}
        onAnswer={(right) => {
          // The second try is for learning: the first one decides.
          if (again) return;
          void save([{ id: question.word.id, right }]);
          if (!right) {
            setWrong([...wrong, question.word]);
            setQuestions([...questions, gapQuestion(question.word)]);
          }
        }}
        next={pick(lang, { en: "Next", bn: "পরেরটা" })}
        onNext={() => setPlace(place + 1)}
      />
      {failed}
    </div>
  );
}
