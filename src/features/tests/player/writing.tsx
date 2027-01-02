"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { useWakeLock } from "@/components/use-wake-lock";
import { ChartView } from "@/features/prompts/charts";
import { TASK_RULES, type WritingBody } from "@/features/prompts/types";
import { wordsOf } from "@/features/scoring/rules";
import { type Lang, num, pick } from "@/lib/i18n";

import type { ReceivedState } from "../api";
import type { Mode } from "../types";
import { CloseButton, DisplayMenu, ExitMenu, HandIn, HideButton, keepSize, Menu, readSize, TimeLeft, TimeWarning } from "./chrome";
import { Opening } from "./opening";
import { useSitting } from "./use-sitting";

export type WritingTask = Pick<WritingBody, "question" | "figures" | "letter"> & { part: 1 | 2 };

type Props = {
  id: number;
  lang: Lang;
  mode: Mode;
  title: string;
  tasks: WritingTask[];
  allowed: number | null;
  after: string;
  leave: string;
};

export function WritingPlayer(props: Props) {
  return (
    <Opening id={props.id} lang={props.lang} after={props.after}>
      {(first) => <Sitting {...props} first={first} />}
    </Opening>
  );
}

function Sitting({ id, lang, mode, title, tasks, allowed, after, leave, first }: Props & { first: ReceivedState }) {
  const router = useRouter();
  // No Bangla while a real test is running.
  const ui: Lang = mode === "test" ? "en" : lang;
  const onDone = useCallback(() => router.replace(after), [router, after]);
  const sitting = useSitting(id, first, onDone);
  const { progress, change, keep, clock, now, handing, handIn } = sitting;
  const running = clock.startedAt !== null;
  useWakeLock(running && handing === "no");

  const [part, setPart] = useState(0);
  const [pane, setPane] = useState<"task" | "text">("task");
  const [size, setSize] = useState(readSize);
  const [starting, setStarting] = useState<"no" | "asking" | "failed">("no");
  const [, tick] = useState(0);
  const [refusedPaste, setRefusedPaste] = useState(false);
  /** The last words cut or copied in this text: only these may be put back during a test. */
  const own = useRef("");
  const task = tasks[part]!;
  const text = progress.responses[task.part] ?? "";
  const counts = tasks.map((one) => wordsOf(progress.responses[one.part] ?? "").length);

  const left = clock.deadlineAt === null ? null : (clock.deadlineAt - now()) / 1000;
  const ended = left !== null && left <= 0;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      tick((n) => n + 1);
      if (document.visibilityState === "visible") {
        keep(({ partSeconds }) => ({ partSeconds: { ...partSeconds, [task.part]: (partSeconds[task.part] ?? 0) + 1 } }));
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, keep, task.part]);

  useEffect(() => {
    if (ended) handIn();
  }, [ended, handIn]);

  if (!running) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="text-4xl font-bold">Writing, {title}</h1>
        <p className="mt-3 text-xl">
          {pick(ui, {
            en: `${tasks.length === 1 ? "1 task" : `${tasks.length} tasks`}${allowed === null ? "" : `, ${allowed / 60} minutes`}`,
            bn: `${num("bn", tasks.length)}টা task${allowed === null ? "" : `, ${num("bn", allowed / 60)} মিনিট`}`,
          })}
        </p>
        <ul className="mt-5 grid max-w-prose list-disc gap-2 pl-5">
          {tasks.map((one) => (
            <li key={one.part}>
              {pick(ui, {
                en: `Task ${one.part}: at least ${TASK_RULES[one.part].words} words, about ${TASK_RULES[one.part].minutes} minutes.`,
                bn: `Task ${num("bn", one.part)}: কমপক্ষে ${num("bn", TASK_RULES[one.part].words)} শব্দ, প্রায় ${num("bn", TASK_RULES[one.part].minutes)} মিনিট।`,
              })}
            </li>
          ))}
          {tasks.length === 2 && (
            <li>
              {pick(ui, { en: "Task 2 counts twice as much as Task 1.", bn: "Task 2-এর ওজন Task 1-এর দ্বিগুণ।" })}
            </li>
          )}
          <li>
            {pick(ui, {
              en: "There is no spelling check, as in the exam. Your text is saved while you write.",
              bn: "পরীক্ষার মতোই বানান দেখার ব্যবস্থা নেই। লেখার সাথে সাথে save হয়।",
            })}
          </li>
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            className="button button-main"
            disabled={starting === "asking"}
            onClick={async () => {
              setStarting("asking");
              setStarting((await sitting.begin()) ? "no" : "failed");
            }}
          >
            {pick(ui, { en: "Start Writing", bn: "Writing শুরু করুন" })}
          </button>
          <Link href={leave} className="button button-plain">
            {pick(ui, { en: "Not now", bn: "এখন না" })}
          </Link>
          <p role="status" className="font-semibold text-wrong">
            {starting === "failed" &&
              pick(ui, {
                en: "The test did not start. Check your connection and press Start again.",
                bn: "Test শুরু হয়নি। Internet দেখে আবার চাপুন।",
              })}
          </p>
        </div>
      </div>
    );
  }

  const short = tasks.filter((one, i) => counts[i]! < TASK_RULES[one.part].words);

  return (
    <div className="flex h-dvh flex-col" style={{ fontSize: `${size * 1.0625}rem` }} lang="en">
      <header className="flex items-center gap-3 border-b border-line bg-sheet px-3 py-2 text-[1.0625rem] sm:gap-5 sm:px-5">
        <h1 className="min-w-0 grow truncate">
          <span className="font-bold">Writing</span> <span className="hidden text-soft sm:inline">{title}</span>
        </h1>
        {left !== null && <TimeLeft seconds={left} ui={ui} />}
        <DisplayMenu
          ui={ui}
          size={size}
          onSize={(next) => {
            setSize(next);
            keepSize(next);
          }}
        />
        <Menu label={pick(ui, { en: "Help", bn: "সাহায্য" })} text={pick(ui, { en: "Help", bn: "সাহায্য" })}>
          <ul className="mt-4 grid max-w-prose list-disc gap-2 pl-5">
            <li>{pick(ui, { en: "You can move between the tasks at any time.", bn: "যেকোনো সময় এক task থেকে আরেক task-এ যেতে পারেন।" })}</li>
            <li>
              {pick(ui, {
                en: "Leave an empty line between paragraphs.",
                bn: "দুটো paragraph-এর মাঝে একটা লাইন ফাঁকা রাখুন।",
              })}
            </li>
            <li>
              {pick(ui, {
                en: "Words copied from the question are not counted when your text is scored.",
                bn: "প্রশ্ন থেকে হুবহু নেওয়া শব্দ score-এর সময় গোনা হয় না।",
              })}
            </li>
          </ul>
          <div className="mt-5">
            <CloseButton>{pick(ui, { en: "Back to the test", bn: "Test-এ ফিরুন" })}</CloseButton>
          </div>
        </Menu>
        <ExitMenu ui={ui} timed={allowed !== null} leave={leave} />
        {mode === "test" && <HideButton />}
      </header>
      {left !== null && <TimeWarning seconds={left} allowed={allowed!} />}
      {!sitting.online && (
        <p role="status" className="border-b border-line bg-brand-wash px-5 py-2">
          {pick(ui, {
            en: "No connection. Keep going: your text is saved on this device.",
            bn: "Internet নেই। চালিয়ে যান, লেখা এই device-এ save হচ্ছে।",
          })}
        </p>
      )}

      <div role="group" aria-label="Show" className="grid grid-cols-2 border-b border-line bg-sheet lg:hidden">
        {(["task", "text"] as const).map((one) => (
          <button
            key={one}
            type="button"
            aria-pressed={pane === one}
            onClick={() => setPane(one)}
            className="min-h-11 border-b-3 border-transparent aria-pressed:border-brand aria-pressed:font-semibold"
          >
            {one === "task" ? pick(ui, { en: "Question", bn: "প্রশ্ন" }) : pick(ui, { en: "Your text", bn: "আপনার লেখা" })}
          </button>
        ))}
      </div>

      <div className="min-h-0 grow lg:grid lg:grid-cols-2">
        <div
          key={task.part}
          tabIndex={0}
          role="region"
          aria-label="Question"
          className={`h-full overflow-y-auto bg-sheet px-4 py-6 sm:px-8 lg:border-r lg:border-line ${pane === "task" ? "" : "hidden lg:block"}`}
        >
          <TaskText task={task} ui={ui} />
        </div>
        <main className={`flex h-full flex-col px-4 py-5 sm:px-8 ${pane === "task" ? "hidden lg:flex" : ""}`}>
          <textarea
            value={text}
            readOnly={ended || handing !== "no"}
            onCopy={(event) => (own.current = selected(event.currentTarget))}
            onCut={(event) => (own.current = selected(event.currentTarget))}
            onPaste={(event) => {
              const allowedHere = mode === "practice" || event.clipboardData.getData("text/plain") === own.current;
              if (!allowedHere) event.preventDefault();
              setRefusedPaste(!allowedHere);
            }}
            onChange={(event) => {
              const { value } = event.target;
              change(({ responses }) => ({ responses: { ...responses, [task.part]: value } }));
            }}
            maxLength={20_000}
            lang="en"
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="sentences"
            aria-label={`Your text for Task ${task.part}`}
            className="field min-h-0 grow resize-none p-4 leading-relaxed"
          />
          <p className="mt-2 tabular-nums">
            {pick(ui, { en: `Words: ${counts[part]}`, bn: `শব্দ: ${num("bn", counts[part]!)}` })}
            {refusedPaste && (
              <span role="status" className="ml-4 text-wrong">
                Only text from your own answer can be pasted in a test.
              </span>
            )}
          </p>
        </main>
      </div>

      <footer className="flex items-center gap-3 border-t border-line bg-sheet px-3 py-2 text-base sm:px-5">
        <nav aria-label="Tasks" className="flex grow gap-2">
          {tasks.length > 1 &&
            tasks.map((one, i) => (
              <button
                key={one.part}
                type="button"
                aria-current={i === part ? "true" : undefined}
                onClick={() => setPart(i)}
                className="min-h-11 rounded-lg px-3 whitespace-nowrap aria-[current=true]:bg-brand-wash aria-[current=true]:font-bold"
              >
                Task {one.part}
                <span className="ml-2 font-normal text-soft">{counts[i]}</span>
                <span className="sr-only"> words</span>
              </button>
            ))}
        </nav>
        <HandIn
          ui={ui}
          name={pick(ui, { en: "Submit", bn: "জমা দিন" })}
          question={
            short.length === 0
              ? pick(ui, { en: "Hand in your writing?", bn: "লেখা জমা দেবেন?" })
              : pick(ui, { en: "This is shorter than asked", bn: "যতটা চাওয়া হয়েছে তার চেয়ে ছোট" })
          }
          working={pick(ui, { en: "Saving your text.", bn: "লেখা save হচ্ছে।" })}
          handing={handing}
          ended={ended}
          onHandIn={handIn}
        >
          {short.length > 0 && (
            <ul className="mt-3 grid gap-1">
              {short.map((one) => (
                <li key={one.part}>
                  {pick(ui, {
                    en: `Task ${one.part}: ${counts[tasks.indexOf(one)]} of at least ${TASK_RULES[one.part].words} words.`,
                    bn: `Task ${num("bn", one.part)}: ${num("bn", counts[tasks.indexOf(one)]!)} শব্দ, লাগবে কমপক্ষে ${num("bn", TASK_RULES[one.part].words)}।`,
                  })}
                </li>
              ))}
            </ul>
          )}
        </HandIn>
      </footer>
    </div>
  );
}

const selected = (field: HTMLTextAreaElement) => field.value.slice(field.selectionStart, field.selectionEnd);

/** The question as it stands in the exam. */
export function TaskText({ task, ui }: { task: WritingTask; ui: Lang }) {
  const { minutes, words, rule } = TASK_RULES[task.part];
  return (
    <div className="mx-auto grid max-w-2xl grid-cols-[minmax(0,1fr)] gap-5">
      <h2 className="text-[1.3em] leading-tight font-bold">Writing Task {task.part}</h2>
      <p>You should spend about {minutes} minutes on this task.</p>
      <div className="grid gap-3 rounded-lg border-2 border-ink p-4 font-semibold">
        {task.question.en.split("\n").map((line) => (
          <p key={line}>{line}</p>
        ))}
        {task.letter ? (
          <ul className="grid list-disc gap-1 pl-5">
            {task.letter.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        ) : (
          <p className="font-normal">{rule}</p>
        )}
      </div>
      {ui !== "en" && (
        <p lang="bn" className="text-soft">
          {task.question.bn}
        </p>
      )}
      <p>Write at least {words} words.</p>
      {task.letter && (
        <div className="grid gap-3">
          <p>You do not need to write any addresses. Begin your letter as follows:</p>
          <p className="font-semibold">{task.letter.opening}</p>
        </div>
      )}
      {task.figures.map((figure, i) => (
        <ChartView key={i} chart={figure} />
      ))}
    </div>
  );
}
