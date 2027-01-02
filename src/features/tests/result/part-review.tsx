"use client";

import { useRef, useState, useTransition } from "react";

import { Bi } from "@/components/bi";
import { SubmitButton } from "@/components/submit-button";
import { AskButton } from "@/features/chat/ask-button";
import { setCause } from "@/features/mock/actions";
import { type Cause, CAUSE_NAMES, CAUSES } from "@/features/mock/types";
import { WordLookup } from "@/features/words/lookup";
import { type Lang, pick } from "@/lib/i18n";

import { changeAccepted } from "../actions";
import { REASONS } from "../labels";
import { pieces } from "../player/progress";
import { PracticeRecording } from "../player/recordings";
import type { Paragraph, ScriptItem } from "../types";
import type { ReviewItem } from "./items";

export type ReviewSection = {
  id: string;
  skill: "listening" | "reading" | "language";
  passage: Paragraph[] | null;
  audio: string | null;
  audioSeconds: number | null;
  speakers: Record<string, string> | null;
  script: ScriptItem[] | null;
  starts: (number | null)[] | null;
};

/** One part of a marked test: the answers, beside the text or the transcript that proves them. */
export function PartReview({
  lang,
  section,
  items,
  title,
  attempt,
}: {
  lang: Lang;
  section: ReviewSection;
  items: ReviewItem[];
  /** Kept with words the learner picks from the text. */
  title: string;
  attempt: number;
}) {
  const wrong = items.filter((item) => !item.correct).length;
  const [onlyWrong, setOnlyWrong] = useState(wrong > 0);
  const [shown, setShown] = useState<ReviewItem | null>(null);
  const [translated, setTranslated] = useState(lang !== "en");
  const audio = useRef<HTMLAudioElement>(null);
  const source = useRef<HTMLDivElement>(null);
  const hasSource = Boolean(section.passage ?? section.script);

  function show(item: ReviewItem) {
    setShown(item);
    if (section.script && section.starts) {
      const line = section.script.findIndex((one) => one.kind === "line" && one.en.includes(item.evidence));
      const start = section.starts[line];
      if (audio.current && typeof start === "number") {
        audio.current.currentTime = start;
        audio.current.play().catch(() => undefined);
      }
    }
    requestAnimationFrame(() =>
      source.current?.querySelector("mark")?.scrollIntoView({ block: "center", behavior: "smooth" }),
    );
  }

  const visible = onlyWrong ? items.filter((item) => !item.correct) : items;

  return (
    <div className={hasSource ? "grid gap-6 lg:grid-cols-2" : ""}>
      <div>
        {wrong > 0 && wrong < items.length && (
          <label className="mb-3 inline-flex min-h-11 items-center gap-2">
            <input
              type="checkbox"
              checked={onlyWrong}
              onChange={(event) => setOnlyWrong(event.target.checked)}
              className="size-4.5 accent-brand"
            />
            {pick(lang, { en: "Show only what went wrong", bn: "শুধু ভুলগুলো দেখান" })}
          </label>
        )}
        <ol className="divide-y divide-line border-y border-line">
          {visible.map((item) => (
            <li key={item.id} id={`answer-${item.id}`} className="grid grid-cols-[2.25rem_1fr] gap-x-3 py-4">
              <span className="text-xl font-bold">{item.number}</span>
              <div className="grid min-w-0 gap-2">
                <p lang="en">{item.text}</p>
                <p className={`flex gap-2 font-semibold ${item.correct ? "text-correct" : "text-wrong"}`}>
                  <Tick right={item.correct} />
                  <span>
                    {item.given ? (
                      <>
                        {pick(lang, { en: "You:", bn: "আপনি:" })} <span lang="en">{item.given}</span>
                      </>
                    ) : (
                      pick(lang, REASONS.blank)
                    )}
                    {item.reason && item.reason !== "blank" && item.reason !== "wrong" && (
                      <span className="block font-normal">{pick(lang, REASONS[item.reason])}</span>
                    )}
                  </span>
                </p>
                {(!item.correct || item.acceptedByYou) && (
                  <p>
                    {pick(lang, { en: "Right answer:", bn: "সঠিক উত্তর:" })}{" "}
                    <strong lang="en">{item.right}</strong>
                  </p>
                )}
                {item.secondRight !== null && !item.correct && (
                  <p className="text-soft">
                    {item.secondRight
                      ? pick(lang, { en: "Right on your second try: you can do this one.", bn: "দ্বিতীয়বারে ঠিক করেছেন: এটা আপনি পারেন।" })
                      : pick(lang, { en: "Also wrong on your second try: this one has to be learnt.", bn: "দ্বিতীয়বারেও ভুল: এটা শিখতে হবে।" })}
                  </p>
                )}
                <p>
                  <Bi lang={lang} text={item.explain} />
                </p>
                {!item.correct && <CauseChoice lang={lang} attempt={attempt} question={item.id} cause={item.cause} />}
                <div className="flex flex-wrap gap-x-5 gap-y-1">
                  {hasSource && (
                    <button type="button" className="link min-h-9" onClick={() => show(item)}>
                      {section.script
                        ? pick(lang, { en: "Play from here", bn: "এখান থেকে শুনুন" })
                        : pick(lang, { en: "Show in the passage", bn: "Passage-এ দেখান" })}
                    </button>
                  )}
                  {item.written && item.given && (!item.correct || item.acceptedByYou) && (
                    <form action={changeAccepted}>
                      <input type="hidden" name="questionId" value={item.id} />
                      <input type="hidden" name="value" value={item.given} />
                      <input type="hidden" name="right" value={item.acceptedByYou ? "no" : "yes"} />
                      <SubmitButton className="link min-h-9">
                        {item.acceptedByYou
                          ? pick(lang, { en: "Undo: mark it wrong again", bn: "ফিরিয়ে নিন: আবার ভুল ধরুন" })
                          : pick(lang, { en: "My answer is also right", bn: "আমার উত্তরও ঠিক" })}
                      </SubmitButton>
                    </form>
                  )}
                  <AskButton lang={lang} about={{ kind: "question", id: item.id, answer: item.given }} />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {hasSource && (
        <div
          ref={source}
          className="rounded-xl border border-line bg-sheet lg:sticky lg:top-4 lg:max-h-[calc(100dvh-2rem)] lg:self-start lg:overflow-y-auto"
        >
          {section.audio && (
            <div className="sticky top-0 z-1 bg-sheet p-3">
              <PracticeRecording lang={lang} audio={section.audio} seconds={section.audioSeconds!} audioRef={audio} />
            </div>
          )}
          <div className="p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-bold">
                {section.script ? pick(lang, { en: "Transcript", bn: "Transcript" }) : "Passage"}
              </h3>
              <button
                type="button"
                aria-pressed={translated}
                className="link min-h-9"
                onClick={() => setTranslated(!translated)}
              >
                {translated
                  ? pick(lang, { en: "Hide Bangla", bn: "বাংলা লুকান" })
                  : pick(lang, { en: "Show Bangla", bn: "বাংলা দেখান" })}
              </button>
            </div>
            <WordLookup lang={lang} source={title}>
            {section.passage?.map((paragraph, i) => (
              <div key={i} className="mb-4">
                <p lang="en" className="reading">
                  {paragraph.label && (
                    <strong className={`font-sans ${paragraph.label.length > 2 ? "mt-6 block" : "mr-2"}`}>{paragraph.label}</strong>
                  )}
                  <Marked text={paragraph.en} evidence={shown?.evidence} />
                </p>
                {translated && (
                  <p lang="bn" className="mt-1 text-[0.9375rem] text-soft">
                    {paragraph.bn}
                  </p>
                )}
              </div>
            ))}
            {section.script?.map((item, i) =>
              item.kind === "line" ? (
                <div key={i} className="mb-3">
                  <p lang="en">
                    <strong>{section.speakers?.[item.speaker]}:</strong>{" "}
                    <Marked text={item.en} evidence={shown?.evidence} />
                  </p>
                  {translated && (
                    <p lang="bn" className="text-[0.9375rem] text-soft">
                      {item.bn}
                    </p>
                  )}
                </div>
              ) : item.kind === "narrator" ? (
                <p key={i} lang="en" className="mb-3 text-soft italic">
                  {item.en}
                </p>
              ) : null,
            )}
            </WordLookup>
          </div>
        </div>
      )}
    </div>
  );
}

/** One tap: why was this mark lost? The report of a mock counts the answers. */
function CauseChoice({ lang, attempt, question, cause }: { lang: Lang; attempt: number; question: string; cause: Cause | null }) {
  const [chosen, setChosen] = useState<Cause | "">(cause ?? "");
  const [failed, setFailed] = useState(false);
  const [, startTransition] = useTransition();
  return (
    <label className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="text-soft">{pick(lang, { en: "Why did you lose it?", bn: "কেন গেল?" })}</span>
      <select
        className="field w-auto"
        value={chosen}
        onChange={(event) => {
          const value = event.target.value as Cause | "";
          const before = chosen;
          setChosen(value);
          startTransition(async () => {
            try {
              setFailed(false);
              await setCause({ attempt, question, cause: value || null });
            } catch {
              setChosen(before);
              setFailed(true);
            }
          });
        }}
      >
        <option value="">{pick(lang, { en: "Choose", bn: "বাছুন" })}</option>
        {CAUSES.map((one) => (
          <option key={one} value={one}>
            {pick(lang, CAUSE_NAMES[one])}
          </option>
        ))}
      </select>
      {failed && (
        <span role="alert" className="text-wrong">
          {pick(lang, { en: "Not saved", bn: "Save হয়নি" })}
        </span>
      )}
    </label>
  );
}

export function Marked({ text, evidence }: { text: string; evidence?: string }) {
  const start = evidence ? text.indexOf(evidence) : -1;
  if (start < 0) return text;
  return pieces(text, [{ start, end: start + evidence!.length }]).map((piece, i) =>
    piece.mark ? (
      <mark key={i} className="highlight highlight-noted cursor-auto">
        {piece.text}
      </mark>
    ) : (
      piece.text
    ),
  );
}

export function Tick({ right }: { right: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="mt-1 size-4 shrink-0 fill-none stroke-current stroke-[2.5]"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={right ? "M2.5 8.5l3.5 3.5 7-8" : "M3.5 3.5l9 9M12.5 3.5l-9 9"} />
    </svg>
  );
}
