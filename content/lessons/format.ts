import { CURRICULUM } from "@/features/plan/curriculum";
import type { Exercise, Lesson, LessonBody, Pair, Point, Slip, Slot, Task } from "@/features/lessons/types";
import type { Text } from "@/lib/i18n";

/*
 * Lessons are written in a short form, because there are many of them.
 *
 * An exercise is one line with four parts:
 *   question | answers | why, in English | why, in Bangla
 *
 *   She ___ tea. | drinks / drink / drinking | ...     choose: the first one is right
 *   She ___ (drink) tea. | =drinks | ...               type: =one way;another way
 *   * She drink tea. | =She drinks tea. | ...          write the sentence again without the mistake
 *   @My name is Rafi. >> Name: ___ | =Rafi | ...       listen first, then answer
 */

export const t = (en: string, bn: string): Text => ({ en, bn });

export function point(en: string, bn: string, examples: Pair[] = [], extra: Partial<Point> = {}): Point {
  return { text: t(en, bn), ...(examples.length > 0 ? { examples } : {}), ...extra };
}

/** Always the same mixed order for the same question, so a seed changes nothing by itself. */
function mix(options: string[], seed: string): string[] {
  const score = (text: string) => {
    let hash = 2166136261;
    for (const letter of seed + text) hash = Math.imul(hash ^ letter.charCodeAt(0), 16777619);
    return hash >>> 0;
  };
  return [...options].sort((a, b) => score(a) - score(b));
}

export function exercises(lines: string): Exercise[] {
  return lines
    .trim()
    .split("\n")
    .map((line, i) => {
      const parts = line.split(" | ").map((part) => part.trim());
      if (parts.length !== 4) throw new Error(`An exercise needs four parts: ${line}`);
      const [question, answers, en, bn] = parts as [string, string, string, string];
      const [say, prompt] = question.startsWith("@")
        ? (question.slice(1).split(" >> ") as [string, string])
        : [undefined, question];
      if (!prompt) throw new Error(`Nothing to ask after the recording: ${line}`);
      const typed = answers.startsWith("=");
      const list = (typed ? answers.slice(1).split(";") : answers.split(" / ")).map((answer) => answer.trim());
      const fix = prompt.startsWith("* ");
      return {
        no: i + 1,
        kind: typed ? (fix ? "fix" : "type") : "choose",
        prompt: fix ? prompt.slice(2) : prompt,
        options: typed ? [] : mix(list, prompt),
        accepted: typed ? list : [list[0]!],
        explain: t(en, bn),
        ...(say ? { say } : {}),
      };
    });
}

/** After the reason: other sentences that are right too. */
export const slip = (wrong: string, right: string, en: string, bn: string, ...also: string[]): Slip => ({
  wrong,
  right,
  why: t(en, bn),
  ...(also.length > 0 ? { also } : {}),
});

type Written = Pick<LessonBody, "why"> & {
  points: Point[];
  slips?: Slip[];
  worked?: [question: string, answer: string, steps: Pair[]];
  passage?: LessonBody["passage"];
  practice?: string;
  task?: Task;
  use?: Text;
  prompt?: string;
};

function build(id: string, written: Written): LessonBody {
  const list = written.practice ? exercises(written.practice) : [];
  return {
    why: written.why,
    points: written.points,
    slips: written.slips ?? [],
    worked: written.worked
      ? {
          question: written.worked[0],
          answer: written.worked[1],
          steps: written.worked[2].map(([en, bn]) => t(en, bn)),
        }
      : null,
    passage: written.passage ?? null,
    exercises: list,
    task: written.task ?? null,
    use: written.use ?? null,
    audio: list.some((exercise) => exercise.say) ? `lessons/${id}` : null,
    ...(written.prompt ? { prompt: written.prompt } : {}),
  };
}

type Spoken = [promptEn: string, promptBn: string];

/** A piece of writing at the end of a lesson. */
export const write = (words: number, [en, bn]: Spoken, checklist: Pair[], model: string, modelBn: string): Task => ({
  mode: "write",
  prompt: t(en, bn),
  words,
  checklist: checklist.map(([one, two]) => t(one, two)),
  model,
  modelBn,
});

/** Something to say at the end of a lesson: seconds to think, and seconds to speak. */
export const speak = ([prepare, most]: [number, number], [en, bn]: Spoken, checklist: Pair[], model: string, modelBn: string): Task => ({
  mode: "speak",
  prompt: t(en, bn),
  prepare,
  speak: most,
  checklist: checklist.map(([one, two]) => t(one, two)),
  model,
  modelBn,
});

/** Module 0: lessons before Day 1. */
export function intro(no: number, title: Text, minutes: number, written: Written): Lesson {
  const id = `m0-${String(no).padStart(2, "0")}`;
  return { id, kind: "intro", dayNo: null, slot: null, title, minutes, ...build(id, written) };
}

/** From band 7 to 8 and more. These belong to no day. */
export function advanced(no: number, [en, bn]: Pair, minutes: number, written: Written): Lesson {
  const id = `b8-${String(no).padStart(2, "0")}`;
  return { id, kind: "advanced", dayNo: null, slot: null, title: t(en, bn), minutes, ...build(id, written) };
}

/** Lesson 1 is on Day 1, lesson 7 on Day 8: every seventh day is a test. */
export function dayOfLesson(no: number): number {
  return no + Math.floor((no - 1) / 6);
}

function planned(dayNo: number, slot: Slot) {
  const task = CURRICULUM[dayNo - 1]?.tasks.find((one) => one.key === slot);
  if (!task) throw new Error(`Day ${dayNo} has no ${slot}`);
  return task;
}

/** A grammar lesson takes its title and its time from the plan. */
export function grammar(no: number, written: Written): Lesson {
  const dayNo = dayOfLesson(no);
  const { title, minutes } = planned(dayNo, "grammar");
  const id = `g-${String(no).padStart(2, "0")}`;
  return { id, kind: "grammar", dayNo, slot: "grammar", title, minutes, ...build(id, written) };
}

/** A grammar lesson outside the 90 days. The Grammar section shows it at its level. */
export function more(no: number, [en, bn]: Pair, minutes: number, written: Written): Lesson {
  const id = `gx-${String(no).padStart(2, "0")}`;
  return { id, kind: "grammar", dayNo: null, slot: null, title: t(en, bn), minutes, ...build(id, written) };
}

/** A lesson on letters, for General Training. It stands where Academic has a lesson on pictures. */
export function letter(dayNo: number, slot: "main" | "second", written: Written): Lesson {
  const { general, minutes } = planned(dayNo, slot);
  if (!general) throw new Error(`Day ${dayNo} has no letter in ${slot}`);
  return { id: `gt-d${dayNo}-${slot}`, kind: "skill", exam: "general", dayNo, slot, title: general, minutes, ...build(`gt-d${dayNo}-${slot}`, written) };
}

export function skill(dayNo: number, slot: Exclude<Slot, "grammar">, written: Written): Lesson {
  const plan = planned(dayNo, slot);
  const { minutes } = plan;
  // In the plan a test day only says "One task".
  const name = slot === "writing" ? "Writing" : "Speaking";
  const title = dayNo % 7 === 0 ? t(`Weekly Test ${dayNo / 7}: ${name}`, `সাপ্তাহিক Test ${dayNo / 7}: ${name}`) : plan.title;
  const id = `d${String(dayNo).padStart(2, "0")}-${slot}`;
  return { id, kind: "skill", dayNo, slot, title, minutes, ...build(id, written) };
}
