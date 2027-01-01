import { strategyFor } from "@/features/practice/strategies";
import type { QuestionType } from "@/features/tests/types";
import { num, type Text } from "@/lib/i18n";

import type { PlanEntry } from "./queries";
import type { PlanTask } from "./types";

/* Where the work for a task is in the app. */

export type Place = { href: string; text: Text };

/** Test days from Day 14 on whose four papers are all in the app. A unit test compares this with content/. */
export const WITH_ALL_PAPERS = [14, 21, 28, 35, 42, 49];

/** Titles in the plan that name a question type lead to its page with drills. */
const TYPES: [RegExp, QuestionType][] = [
  [/several answers/i, "mcq_multi"],
  [/multiple choice|distractors/i, "mcq"],
  [/true, false/i, "tfng"],
  [/yes, no/i, "ynng"],
  [/matching headings/i, "headings"],
  [/matching information/i, "match_info"],
  [/matching features/i, "features"],
  [/matching sentence endings/i, "endings"],
  [/notes? (completion|and forms)/i, "notes"],
  [/flow-chart/i, "flow_chart"],
  [/table completion/i, "table"],
  [/summary completion/i, "summary"],
  [/sentence completion/i, "sentence"],
  [/diagram/i, "diagram"],
  [/map labelling/i, "map"],
  [/: matching$/i, "matching"],
];

export function taskPlace(
  day: Pick<PlanEntry, "dayNo" | "kind">,
  task: Pick<PlanTask, "key" | "skill" | "title">,
  lessons: readonly { id: string; dayNo: number | null; slot: string | null }[],
): Place | null {
  const lesson = lessons.find((one) => one.dayNo === day.dayNo && one.slot === task.key);
  if (lesson) return { href: `/lessons/${lesson.id}`, text: { en: "Open the lesson", bn: "Lesson খুলুন" } };
  if (task.skill === "words") {
    return { href: `/words/day/${day.dayNo}`, text: { en: "Learn the words", bn: "শব্দগুলো শিখুন" } };
  }
  if (task.key === "checklist") return { href: "/exam-day", text: { en: "Open the exam-day list", bn: "পরীক্ষার দিনের তালিকা খুলুন" } };
  if (task.skill === "review") return { href: "/review", text: { en: "Open your review", bn: "Review খুলুন" } };
  if (task.skill === "mistakes") {
    return { href: "/mistakes", text: { en: "Open your mistakes", bn: "ভুলগুলো খুলুন" } };
  }
  const title = task.title.en;
  const tests: Place = { href: "/tests", text: { en: "Open the tests", bn: "Test খুলুন" } };
  const isTest = day.kind !== "lesson" && day.kind !== "review";
  // On test days and in the last weeks the learner writes and speaks without a new lesson.
  if (task.skill === "writing") {
    return isTest ? tests : { href: "/writing", text: { en: "Choose a question and write", bn: "প্রশ্ন বেছে লিখুন" } };
  }
  if (task.skill === "speaking") {
    return isTest ? tests : { href: "/speaking", text: { en: "Open Speaking", bn: "Speaking খুলুন" } };
  }
  if (task.skill !== "listening" && task.skill !== "reading") return null;
  if (isTest) return tests;
  if (/past mistakes/i.test(title)) return { href: "/mistakes", text: { en: "Open your mistakes", bn: "ভুলগুলো খুলুন" } };
  if (/full test|40 questions/i.test(title)) return tests;
  if (/spelling|numbers/i.test(title)) {
    return { href: "/dictation", text: { en: "Open dictation", bn: "Dictation খুলুন" } };
  }
  if (/reading fast|speed/i.test(title)) {
    return { href: "/speed-reading", text: { en: "Open speed reading", bn: "Speed reading খুলুন" } };
  }
  const type = TYPES.find(([pattern]) => pattern.test(title))?.[1];
  return type
    ? { href: `/practice/${strategyFor(type)?.types[0] ?? type}`, text: { en: "How it works, and drills", bn: "কৌশল আর drill" } }
    : { href: "/practice", text: { en: "Open the drills", bn: "Drill খুলুন" } };
}

/** What to do after a task: the next open one of the day that is in the app. */
export function nextPlace(
  day: Pick<PlanEntry, "dayNo" | "kind" | "tasks" | "tasksDone">,
  after: string,
  lessons: Parameters<typeof taskPlace>[2],
): Place {
  const from = day.tasks.findIndex((task) => task.key === after);
  for (const task of day.tasks.slice(from + 1)) {
    if (day.tasksDone.includes(task.key)) continue;
    const place = taskPlace(day, task, lessons);
    if (place) return { href: place.href, text: { en: `Next: ${task.title.en}`, bn: `এরপর: ${task.title.bn}` } };
  }
  return { href: `/plan/${day.dayNo}`, text: { en: `Back to Day ${day.dayNo}`, bn: `দিন ${num("bn", day.dayNo)}-এ ফিরুন` } };
}
