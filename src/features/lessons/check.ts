import type { Problem } from "@/features/tests/check";
import type { Text } from "@/lib/i18n";

import { markExercise } from "./marking";
import type { Lesson } from "./types";

const BANGLA = /[\u0980-\u09ff]/;

/** Finds gaps and contradictions in a lesson before a learner does. */
export function checkLesson(lesson: Lesson): Problem[] {
  const problems: Problem[] = [];
  const report = (where: string, text: string, level: Problem["level"] = "error") =>
    problems.push({ level, where: `${lesson.id}, ${where}`, text });
  const both = (where: string, text: Text | undefined | null) => {
    if (!text) return;
    if (!text.en.trim()) report(where, "No English");
    if (BANGLA.test(text.en)) report(where, "There is Bangla in the English");
    if (!BANGLA.test(text.bn) && text.bn !== text.en) report(where, "No Bangla");
  };

  both("title", lesson.title);
  both("why", lesson.why);
  both("use", lesson.use);
  for (const [i, point] of lesson.points.entries()) {
    both(`point ${i + 1}`, point.title);
    both(`point ${i + 1}`, point.text);
    for (const [en, bn] of point.examples ?? []) both(`point ${i + 1}, example`, { en, bn });
    for (const row of point.table?.rows ?? []) {
      if (row.length !== point.table!.head.length) report(`point ${i + 1}`, "A row of the table is too long or too short");
    }
  }
  for (const slip of lesson.slips) {
    both("slip", slip.why);
    if (slip.wrong === slip.right) report("slip", "The right sentence is the same as the wrong one");
  }
  for (const step of lesson.worked?.steps ?? []) both("worked example", step);
  for (const [en, bn] of lesson.passage?.paragraphs ?? []) both("passage", { en, bn });
  if (lesson.task) {
    both("task", lesson.task.prompt);
    for (const item of lesson.task.checklist) both("checklist", item);
    const words = lesson.task.model.split(/\s+/).length;
    if (lesson.task.words && words < lesson.task.words) {
      report("task", `The model has ${words} words, but ${lesson.task.words} are asked for`);
    }
  }

  const seen = new Set<string>();
  for (const exercise of lesson.exercises) {
    const at = `exercise ${exercise.no}`;
    both(at, exercise.explain);
    const question = [exercise.prompt, exercise.say, ...exercise.options].join("|");
    if (seen.has(question)) report(at, "The same question is there twice");
    seen.add(question);
    if (exercise.accepted.length === 0 || exercise.accepted.some((answer) => !answer)) report(at, "No right answer");
    for (const answer of exercise.accepted) {
      if (!markExercise(exercise, answer).correct) report(at, `"${answer}" is listed as right but is marked wrong`);
    }
    if (exercise.kind === "choose") {
      if (exercise.options.length < 2) report(at, "Too few choices");
      if (new Set(exercise.options).size !== exercise.options.length) report(at, "Two choices are the same");
    }
    if (exercise.kind === "fix" && markExercise(exercise, exercise.prompt).correct) {
      report(at, "The sentence to correct is marked right as it is");
    }
    if (exercise.kind === "type" && !exercise.say && !exercise.prompt.includes("___") && !exercise.prompt.endsWith("?")) {
      report(at, "No gap to fill");
    }
  }
  if (lesson.kind === "grammar" && lesson.exercises.length !== 10) {
    report("exercises", `${lesson.exercises.length} exercises, expected 10`);
  }
  return problems;
}
