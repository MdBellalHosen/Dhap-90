"use client";

import Link from "next/link";
import { useOptimistic, useTransition } from "react";

import { Bi } from "@/components/bi";
import { type Lang, num, pick, type Text } from "@/lib/i18n";

import { setTaskDone } from "./actions";
import type { PlanTask, Skill } from "./types";

const SKILLS: Record<Skill, Text> = {
  listening: { en: "Listening", bn: "Listening" },
  reading: { en: "Reading", bn: "Reading" },
  writing: { en: "Writing", bn: "Writing" },
  speaking: { en: "Speaking", bn: "Speaking" },
  grammar: { en: "Grammar", bn: "Grammar" },
  words: { en: "New words", bn: "নতুন শব্দ" },
  review: { en: "Review", bn: "ঝালাই" },
  mistakes: { en: "Mistakes", bn: "ভুল" },
};

/** Where the work for a task already is in the app. */
function placeFor(skill: Skill, isTest: boolean): { href: string; text: Text } | null {
  if (skill === "mistakes") return { href: "/mistakes", text: { en: "Open your mistakes", bn: "ভুলগুলো খুলুন" } };
  if (isTest && (skill === "listening" || skill === "reading")) {
    return { href: "/tests", text: { en: "Open the tests", bn: "Test খুলুন" } };
  }
  return null;
}

/** The day as a timetable: a longer task takes more room on the page. */
export function TaskList({
  lang,
  dayNo,
  tasks,
  tasksDone,
  short,
  isTest,
}: {
  lang: Lang;
  dayNo: number;
  tasks: PlanTask[];
  tasksDone: string[];
  short: boolean;
  isTest: boolean;
}) {
  const [, startTransition] = useTransition();
  const [done, setDone] = useOptimistic(tasksDone, (current, change: { key: string; done: boolean }) =>
    change.done ? [...current, change.key] : current.filter((key) => key !== change.key),
  );

  function toggle(key: string, next: boolean) {
    startTransition(async () => {
      setDone({ key, done: next });
      await setTaskDone(dayNo, key, next);
    });
  }

  return (
    <ol className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-sheet">
      {tasks.map((task) => {
        const isDone = done.includes(task.key);
        const minutes = short ? task.shortMinutes : task.minutes;
        const title = pick(lang, task.title);
        const place = placeFor(task.skill, isTest);
        return (
          <li
            key={task.key}
            className={`grid grid-cols-[3.25rem_1fr_auto] items-center gap-x-3 px-3 py-3 sm:grid-cols-[4.5rem_1fr_auto] sm:px-5 ${isDone ? "bg-petrol-wash" : ""}`}
            style={{ minHeight: `${4 + minutes * 0.07}rem` }}
          >
            <span className="self-start pt-0.5 leading-tight">
              <span className="text-xl font-semibold">{num(lang, minutes)}</span>{" "}
              <span className="text-sm text-soft">{pick(lang, { en: "min", bn: "মিনিট" })}</span>
            </span>
            <span className="self-start">
              <span className="font-semibold text-petrol">{pick(lang, SKILLS[task.skill])}</span>
              {!task.required && (
                <span className="text-sm text-soft">
                  {" "}
                  {pick(lang, { en: "(if you have time)", bn: "(সময় থাকলে)" })}
                </span>
              )}
              <span className="block">
                <Bi lang={lang} text={task.title} />
              </span>
              {place && (
                <Link href={place.href} className="link inline-block py-1">
                  {pick(lang, place.text)}
                </Link>
              )}
            </span>
            <button
              type="button"
              aria-pressed={isDone}
              aria-label={
                isDone
                  ? pick(lang, { en: `Done: ${title}`, bn: `হয়েছে: ${title}` })
                  : pick(lang, { en: `Mark done: ${title}`, bn: `শেষ করেছি: ${title}` })
              }
              onClick={() => toggle(task.key, !isDone)}
              className={`button size-11 p-0 sm:h-11 sm:w-auto sm:min-w-28 sm:px-3 ${isDone ? "button-main" : "button-plain"}`}
            >
              <svg
                viewBox="0 0 16 16"
                aria-hidden="true"
                className={`size-5 fill-none stroke-current stroke-[2.5] sm:size-4 ${isDone ? "" : "text-line sm:hidden"}`}
              >
                <path d="M2.5 8.5l3.5 3.5 7-8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="hidden sm:inline">
                {isDone
                  ? pick(lang, { en: "Done", bn: "হয়েছে" })
                  : pick(lang, { en: "Mark done", bn: "শেষ করেছি" })}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
