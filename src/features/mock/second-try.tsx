"use client";

import Link from "next/link";
import { useRef, useState, useTransition } from "react";

import { Passage } from "@/features/tests/player/passage";
import type { Highlight } from "@/features/tests/player/progress";
import { QuestionGroupView } from "@/features/tests/player/question-group";
import { PracticeRecording } from "@/features/tests/player/recordings";
import type { PlayerSection } from "@/features/tests/queries";
import { type Lang, num, pick } from "@/lib/i18n";

import { saveSecond } from "./actions";

/**
 * The lost questions once more, without a clock and before any answer is shown. What is right now was lost to time
 * or care. What is still wrong has to be learnt.
 */
export function SecondTry({
  lang,
  attempt,
  title,
  sections,
  right,
}: {
  lang: Lang;
  attempt: number;
  title: string;
  /** Only the parts, and the groups of questions, in which something was lost. */
  sections: PlayerSection[];
  /** The answers that were right, by number. They are shown and cannot be changed. */
  right: Record<number, string>;
}) {
  const [part, setPart] = useState(0);
  const [pane, setPane] = useState<"passage" | "questions">("questions");
  const [responses, setResponses] = useState<Record<number, string>>(right);
  const [highlights, setHighlights] = useState<Highlight[]>([]);
  const [failed, setFailed] = useState(false);
  const [saving, startTransition] = useTransition();
  const audio = useRef<HTMLAudioElement>(null);
  const locked = new Set(Object.keys(right).map(Number));
  const section = sections[part]!;
  const lostIn = (one: PlayerSection) =>
    one.groups.flatMap((group) => group.questions.map((question) => question.number)).filter((number) => !locked.has(number));
  const all = sections.flatMap(lostIn);
  const tried = all.filter((number) => responses[number]?.trim()).length;
  const reading = section.skill === "reading" && section.passage;

  const finish = () =>
    startTransition(async () => {
      try {
        setFailed(false);
        await saveSecond({ attempt, responses: Object.fromEntries(Object.entries(responses).map(([number, value]) => [number, value.slice(0, 120)])) });
      } catch (error) {
        // A redirect is how the action says that it worked.
        if (error instanceof Error && error.message.includes("NEXT_REDIRECT")) throw error;
        setFailed(true);
      }
    });

  return (
    <main className="flex h-dvh flex-col">
      <header className="flex items-center gap-3 border-b border-line bg-sheet px-3 py-2 sm:px-5">
        <h1 className="min-w-0 grow truncate">
          <span className="font-semibold">{pick(lang, { en: "Second try, no clock", bn: "আবার চেষ্টা, ঘড়ি ছাড়া" })}</span>{" "}
          <span className="hidden text-soft sm:inline">{title}</span>
        </h1>
        <Link href={`/attempts/${attempt}/result`} className="link shrink-0 py-2">
          {pick(lang, { en: "Skip", bn: "বাদ দিন" })}
        </Link>
      </header>
      {reading && (
        <div role="group" aria-label={pick(lang, { en: "Show", bn: "দেখান" })} className="grid grid-cols-2 border-b border-line bg-sheet lg:hidden">
          {(["passage", "questions"] as const).map((one) => (
            <button
              key={one}
              type="button"
              aria-pressed={pane === one}
              onClick={() => setPane(one)}
              className="min-h-11 border-b-3 border-transparent aria-pressed:border-brand aria-pressed:font-semibold"
            >
              {one === "passage" ? "Passage" : pick(lang, { en: "Questions", bn: "প্রশ্ন" })}
            </button>
          ))}
        </div>
      )}
      <div className={`min-h-0 grow ${reading ? "lg:grid lg:grid-cols-2" : ""}`}>
        {reading && (
          <div
            tabIndex={0}
            role="region"
            aria-label="Passage"
            className={`h-full overflow-y-auto bg-sheet px-4 py-6 sm:px-8 lg:border-r lg:border-line ${pane === "passage" ? "" : "hidden lg:block"}`}
          >
            <Passage
              key={section.id}
              section={section.id}
              title={section.title}
              paragraphs={section.passage!}
              highlights={highlights}
              onChange={setHighlights}
            />
          </div>
        )}
        <div className={`h-full overflow-y-auto px-4 py-6 sm:px-8 ${reading && pane === "passage" ? "hidden lg:block" : ""}`}>
          <div className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-8">
            <h2 className="text-xl">
              Part {section.partNo}: {section.title}
            </h2>
            <p className="border-l-4 border-accent pl-3">
              {pick(lang, {
                en: `Only the questions you lost are open: ${lostIn(section).join(", ")}. Take all the time you need.`,
                bn: `শুধু যেগুলোয় নম্বর গেছে সেগুলো খোলা: ${lostIn(section).map((number) => num("bn", number)).join(", ")}। যত সময় লাগে নিন।`,
              })}
            </p>
            {section.audio && (
              <PracticeRecording key={section.id} lang={lang} audio={section.audio} seconds={section.audioSeconds!} audioRef={audio} />
            )}
            {section.groups.map((group) => (
              <QuestionGroupView
                key={group.id}
                group={group}
                responses={responses}
                lang={lang}
                locked={locked}
                onFocus={() => undefined}
                onAnswer={(given) => setResponses((old) => ({ ...old, ...given }))}
              />
            ))}
          </div>
        </div>
      </div>
      <footer className="flex flex-wrap items-center gap-3 border-t border-line bg-sheet px-3 py-2 sm:px-5">
        <nav aria-label={pick(lang, { en: "Parts", bn: "অংশ" })} className="flex grow gap-1">
          {sections.length > 1 &&
            sections.map((one, i) => (
              <button
                key={one.id}
                type="button"
                aria-current={i === part ? "true" : undefined}
                onClick={() => setPart(i)}
                className="min-h-11 rounded px-3 whitespace-nowrap aria-[current=true]:bg-brand-wash aria-[current=true]:font-semibold"
              >
                <span className="max-sm:sr-only">Part </span>
                {one.partNo}
              </button>
            ))}
        </nav>
        <p className="text-soft tabular-nums">
          {num(lang, tried)} / {num(lang, all.length)}
        </p>
        <button type="button" className="button button-main" disabled={saving} onClick={finish}>
          {pick(lang, { en: "Done, show the answers", bn: "শেষ, উত্তর দেখান" })}
        </button>
        {failed && (
          <p role="alert" className="basis-full font-semibold text-wrong">
            {pick(lang, { en: "It was not saved. Check your connection and press again.", bn: "Save হয়নি। Internet দেখে আবার চাপুন।" })}
          </p>
        )}
      </footer>
    </main>
  );
}
