"use client";

import { useRef, useState } from "react";

import { type Lang, num, pick, type Text } from "@/lib/i18n";

import { learnWords } from "./actions";
import { gapQuestion, meaningQuestion, mixed, mixer, type QuizWord, type WordQuestion } from "./quiz";
import { WordHead, WordQuiz } from "./question";
import { OwnSentences } from "./sentences";

const BATCH = 5;

type Step = { kind: "card"; place: number } | { kind: "quiz"; questions: WordQuestion[]; place: number } | { kind: "end" };

/** Five words at a time: look at them, then answer two questions about each. */
export function Learn({
  lang,
  words,
  others,
  seed,
  next,
  children,
}: {
  lang: Lang;
  words: (QuizWord & { step: number | null })[];
  /** Words whose meanings serve as wrong answers. */
  others: QuizWord[];
  seed: number;
  next: { href: string; text: Text };
  /** Shown when none of the words is new. */
  children: React.ReactNode;
}) {
  // The list stays as it was when the page opened, while words are saved behind it.
  const [batches] = useState(() => {
    const fresh = words.filter((word) => word.step === null);
    const list: QuizWord[][] = [];
    for (let i = 0; i < fresh.length; i += BATCH) list.push(fresh.slice(i, i + BATCH));
    return list;
  });
  const [batchNo, setBatchNo] = useState(0);
  const [step, setStep] = useState<Step>({ kind: "card", place: 0 });
  const [known, setKnown] = useState<Set<string>>(new Set());
  const [wrong, setWrong] = useState<Set<string>>(new Set());
  const [unsaved, setUnsaved] = useState<Parameters<typeof learnWords>[0] | null>(null);
  const answers = useRef(new Map<string, boolean>());
  const batch = batches[batchNo] ?? [];
  const learntBefore = batchNo * BATCH;
  const all = batches.flat();

  if (all.length === 0) return children;

  function save(list: Parameters<typeof learnWords>[0]) {
    setUnsaved(null);
    learnWords(list).catch(() => setUnsaved((before) => [...(before ?? []), ...list]));
  }

  function startQuiz() {
    const random = mixer(seed + batchNo);
    setStep({
      kind: "quiz",
      place: 0,
      questions: [
        ...mixed(batch, random).map((word) => meaningQuestion(word, [...all, ...others], random)),
        ...mixed(batch, random).map(gapQuestion),
      ],
    });
  }

  function endBatch() {
    save(
      batch.map((word) => ({
        id: word.id,
        right: answers.current.get(word.id) ?? false,
        known: known.has(word.id),
      })),
    );
    if (batchNo + 1 < batches.length) {
      setBatchNo(batchNo + 1);
      setStep({ kind: "card", place: 0 });
    } else setStep({ kind: "end" });
  }

  const failed = unsaved && (
    <div role="alert" className="mt-6 border-l-4 border-brick pl-4">
      <p className="font-semibold text-brick">
        {pick(lang, { en: "Some words were not saved.", bn: "কিছু শব্দ save হয়নি।" })}
      </p>
      <button type="button" className="button button-plain mt-2" onClick={() => save(unsaved)}>
        {pick(lang, { en: "Save them again", bn: "আবার save করুন" })}
      </button>
    </div>
  );

  if (step.kind === "end") {
    return (
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold">
          {pick(lang, { en: `${all.length} words learnt`, bn: `${num("bn", all.length)}টা শব্দ শেখা হলো` })}
        </h2>
        <p className="mt-2">
          {wrong.size === 0
            ? pick(lang, {
                en: "No mistakes. They come back tomorrow, so that they stay in your head.",
                bn: "একটাও ভুল হয়নি। মনে গেঁথে রাখতে এগুলো কাল আবার আসবে।",
              })
            : pick(lang, {
                en: `${wrong.size} of them were hard. All come back tomorrow, so that they stay in your head.`,
                bn: `এর ${num("bn", wrong.size)}টা কঠিন ছিল। মনে গেঁথে রাখতে সবগুলো কাল আবার আসবে।`,
              })}
        </p>
        {failed}
        <div className="mt-8">
          <OwnSentences lang={lang} words={(wrong.size >= 3 ? all.filter((word) => wrong.has(word.id)) : all).slice(0, 3)} next={next} />
        </div>
      </div>
    );
  }

  const done = learntBefore + (step.kind === "quiz" ? (step.place / step.questions.length) * batch.length : 0);

  return (
    <div className="max-w-2xl">
      <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-line">
        <div className="h-full bg-petrol" style={{ width: `${(done / all.length) * 100}%` }} />
      </div>
      <p className="mt-3 text-soft">
        {step.kind === "card"
          ? pick(lang, {
              en: `Word ${learntBefore + step.place + 1} of ${all.length}`,
              bn: `শব্দ ${num("bn", learntBefore + step.place + 1)} / ${num("bn", all.length)}`,
            })
          : pick(lang, {
              en: `Question ${step.place + 1} of ${step.questions.length} about these words`,
              bn: `এই শব্দগুলো নিয়ে প্রশ্ন ${num("bn", step.place + 1)} / ${num("bn", step.questions.length)}`,
            })}
      </p>

      {step.kind === "card" ? (
        <Card
          key={batch[step.place]!.id}
          lang={lang}
          word={batch[step.place]!}
          known={known.has(batch[step.place]!.id)}
          onKnown={(value) => {
            const list = new Set(known);
            if (value) list.add(batch[step.place]!.id);
            else list.delete(batch[step.place]!.id);
            setKnown(list);
          }}
          onBack={step.place > 0 ? () => setStep({ kind: "card", place: step.place - 1 }) : null}
          onNext={() => (step.place + 1 < batch.length ? setStep({ kind: "card", place: step.place + 1 }) : startQuiz())}
          last={step.place + 1 === batch.length}
        />
      ) : (
        <div className="mt-3">
          <WordQuiz
            key={`${batchNo}-${step.place}`}
            lang={lang}
            question={step.questions[step.place]!}
            onAnswer={(right) => {
              const { id } = step.questions[step.place]!.word;
              // Both questions must be right.
              answers.current.set(id, (answers.current.get(id) ?? true) && right);
              if (!right) setWrong((before) => new Set(before).add(id));
            }}
            next={pick(lang, { en: "Next", bn: "পরেরটা" })}
            onNext={() =>
              step.place + 1 < step.questions.length ? setStep({ ...step, place: step.place + 1 }) : endBatch()
            }
          />
        </div>
      )}
      {failed}
    </div>
  );
}

function Card({
  lang,
  word,
  known,
  onKnown,
  onBack,
  onNext,
  last,
}: {
  lang: Lang;
  word: QuizWord;
  known: boolean;
  onKnown: (value: boolean) => void;
  onBack: (() => void) | null;
  onNext: () => void;
  last: boolean;
}) {
  return (
    <section className="mt-3">
      <WordHead lang={lang} word={word} as="h2" big />
      <p lang="bn" className="mt-4 text-2xl font-semibold text-petrol">
        {word.bn}
      </p>
      <p lang="en">{word.meaning}</p>
      <p className="mt-4 border-l-4 border-petrol pl-4">
        <span lang="en" className="block text-xl font-semibold">
          {word.example}
        </span>
        <span lang="bn" className="block text-soft">
          {word.exampleBn}
        </span>
      </p>
      {word.goesWith && (
        <p className="mt-4">
          <span className="text-soft">{pick(lang, { en: "Often said together:", bn: "একসাথে বলা হয়:" })}</span>{" "}
          <span lang="en" className="font-semibold">
            {word.goesWith}
          </span>
        </p>
      )}
      <label className="mt-4 flex min-h-11 items-center gap-3">
        <input
          type="checkbox"
          checked={known}
          onChange={(event) => onKnown(event.target.checked)}
          className="size-5 accent-petrol"
        />
        {pick(lang, {
          en: "I knew this word already (it comes back after a month)",
          bn: "শব্দটা আগে থেকেই জানি (এক মাস পর আসবে)",
        })}
      </label>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" className="button button-main" onClick={onNext} autoFocus>
          {last ? pick(lang, { en: "Now the questions", bn: "এবার প্রশ্ন" }) : pick(lang, { en: "Next word", bn: "পরের শব্দ" })}
        </button>
        {onBack && (
          <button type="button" className="button button-plain" onClick={onBack}>
            {pick(lang, { en: "Back", bn: "আগেরটা" })}
          </button>
        )}
      </div>
    </section>
  );
}
