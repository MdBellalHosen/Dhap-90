import { existsSync, readFileSync } from "node:fs";

import { TESTS } from "../content/index";
import { LESSONS } from "../content/lessons/index";
import { PROMPTS } from "../content/prompts/index";
import { WORDS } from "../content/words/index";
import { checkLesson } from "../src/features/lessons/check";
import { checkPrompt } from "../src/features/prompts/check";
import { checkTest, type Problem, wordCount } from "../src/features/tests/check";
import { checkWords } from "../src/features/words/check";
import { allRecordings } from "./recordings";
import { checkLessonPrompts, checkTestPrompts } from "./seed-prompts";

/* npm run content:check */

const problems: Problem[] = [
  ...TESTS.flatMap(checkTest),
  ...LESSONS.flatMap(checkLesson),
  ...checkWords(WORDS, 20),
  ...PROMPTS.flatMap(checkPrompt),
  ...checkTestPrompts(TESTS).map((text) => ({ level: "error" as const, where: "tests", text })),
  ...checkLessonPrompts(LESSONS, TESTS).map((text) => ({ level: "error" as const, where: "lessons", text })),
];

const ids = [...TESTS, ...LESSONS, ...PROMPTS].map((one) => one.id);
for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) {
  problems.push({ level: "error", where: id, text: "Two tests, lessons or tasks share this id" });
}

const TIMINGS = "content/audio/timings.json";
const timings: Record<string, { hash: string; starts?: unknown[]; clips?: unknown[] }> = existsSync(TIMINGS)
  ? JSON.parse(readFileSync(TIMINGS, "utf8"))
  : {};
for (const recording of allRecordings()) {
  const timing = timings[recording.audio];
  if (!timing || !existsSync(`public/audio/${recording.audio}.mp3`)) {
    problems.push({ level: "error", where: recording.audio, text: "No recording yet. Run npm run audio:make" });
  } else if (timing.hash !== recording.hash) {
    problems.push({ level: "error", where: recording.audio, text: "The words changed after the recording was made. Run npm run audio:make" });
  }
}

const ipa: Record<string, string> = JSON.parse(readFileSync("content/audio/ipa.json", "utf8"));
const unsaid = WORDS.filter((word) => !ipa[word.id]);
if (unsaid.length > 0) {
  problems.push({ level: "error", where: "words", text: `${unsaid.length} words have no pronunciation. Run npm run ipa:make` });
}

for (const { level, where, text } of problems) console.log(`${level === "error" ? "ERROR  " : "warning"} ${where}: ${text}`);

const questions = TESTS.flatMap((test) => test.sections.flatMap((s) => s.groups.flatMap((g) => g.questions)));
const words = TESTS.flatMap((test) => test.sections.map(wordCount)).reduce((a, b) => a + b, 0);
const errors = problems.filter((problem) => problem.level === "error").length;
const exercises = LESSONS.reduce((sum, lesson) => sum + lesson.exercises.length, 0);
console.log(`${LESSONS.length} lessons with ${exercises} exercises, and ${WORDS.length} words to learn.`);
const essays = PROMPTS.filter((prompt) => prompt.skill === "writing").length;
console.log(`${essays} writing tasks, and ${PROMPTS.length - essays} topics and cards for speaking.`);
console.log(`${TESTS.length} tests, ${questions.length} questions, ${words} words to read. ${errors} errors, ${problems.length - errors} warnings.`);
process.exitCode = errors > 0 ? 1 : 0;
