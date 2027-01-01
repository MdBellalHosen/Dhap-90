import { existsSync, readFileSync } from "node:fs";

import { TESTS } from "../content/index";
import { checkTest, type Problem, wordCount } from "../src/features/tests/check";
import { scriptHash } from "./script-hash";

/* npm run content:check */

const problems: Problem[] = TESTS.flatMap(checkTest);

const ids = TESTS.map((test) => test.id);
for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) {
  problems.push({ level: "error", where: id, text: "Two tests share this id" });
}

const TIMINGS = "content/audio/timings.json";
const timings: Record<string, { hash: string; starts: number[] }> = existsSync(TIMINGS)
  ? JSON.parse(readFileSync(TIMINGS, "utf8"))
  : {};
for (const test of TESTS) {
  for (const section of test.sections) {
    if (section.skill !== "listening") continue;
    const where = `${test.id}, ${section.audio}`;
    const timing = timings[section.audio];
    if (!timing || !existsSync(`public/audio/${section.audio}.mp3`)) {
      problems.push({ level: "error", where, text: "No recording yet. Run npm run audio:make" });
    } else if (timing.hash !== scriptHash(section) || timing.starts.length !== section.script.length) {
      problems.push({ level: "error", where, text: "The words changed after the recording was made. Run npm run audio:make" });
    }
  }
}

if (!existsSync("public/audio/sound-check.mp3")) {
  problems.push({ level: "error", where: "sound-check", text: "No recording yet. Run npm run audio:make" });
}

for (const { level, where, text } of problems) console.log(`${level === "error" ? "ERROR  " : "warning"} ${where}: ${text}`);

const questions = TESTS.flatMap((test) => test.sections.flatMap((s) => s.groups.flatMap((g) => g.questions)));
const words = TESTS.flatMap((test) => test.sections.map(wordCount)).reduce((a, b) => a + b, 0);
const errors = problems.filter((problem) => problem.level === "error").length;
console.log(`${TESTS.length} tests, ${questions.length} questions, ${words} words to read. ${errors} errors, ${problems.length - errors} warnings.`);
process.exitCode = errors > 0 ? 1 : 0;
