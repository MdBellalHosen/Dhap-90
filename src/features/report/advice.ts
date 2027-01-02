import { TYPE_NAMES } from "@/features/tests/labels";
import { num, type Text } from "@/lib/i18n";

import type { Week } from "./week";

/* What to do next week, from rules and not from an AI: the same week always gives the same advice. */

export type Step = { key: string; text: Text; href: string };

/** What is true now, whatever week the page shows. */
export type Now = { missed: number; wordsDue: number; mistakesDue: number; day: number | null };

const ENOUGH_ANSWERS = 4;
const GOOD = 0.7;
const MOST = 3;

/** The question type that cost the most this week. One or two answers say nothing. */
export function weakest(week: Pick<Week, "types">) {
  return week.types
    .filter((row) => row.total >= ENOUGH_ANSWERS && row.right / row.total < GOOD)
    .sort((a, b) => a.right / a.total - b.right / b.total)
    .slice(0, 3);
}

export function nextSteps(week: Week, now: Now): Step[] {
  const steps: Step[] = [];
  const add = (key: string, href: string, en: string, bn: string) => steps.push({ key, href, text: { en, bn } });

  if (now.missed > 0) {
    add(
      "plan",
      "/",
      `${now.missed} plan ${now.missed === 1 ? "day is" : "days are"} behind. Move the plan to today and go on.`,
      `Plan-এর ${num("bn", now.missed)} দিন পিছিয়ে আছে। Plan-টা আজকে এনে এগিয়ে যান।`,
    );
  }
  const [weak] = weakest(week);
  if (weak) {
    const skill = weak.skill === "listening" ? "Listening" : "Reading";
    add(
      "type",
      `/practice/${weak.type}`,
      `${TYPE_NAMES[weak.type].en} in ${skill}: ${weak.right} of ${weak.total} right. Do one drill on it.`,
      `${skill}-এর ${TYPE_NAMES[weak.type].bn}: ${num("bn", weak.total)}টার ${num("bn", weak.right)}টা ঠিক। এটার একটা drill করুন।`,
    );
  }
  if (now.mistakesDue >= 5) {
    add("mistakes", "/mistakes", `${now.mistakesDue} old mistakes are waiting. Ten minutes clear most of them.`, `${num("bn", now.mistakesDue)}টা পুরোনো ভুল জমে আছে। দশ মিনিটেই বেশিরভাগ শেষ হবে।`);
  }
  if (week.spoken < 5) {
    add(
      "speaking",
      "/talk",
      week.spoken === 0 ? "You did not speak this week. Talk with the examiner for five minutes." : "You spoke for less than five minutes this week. Talk with the examiner.",
      week.spoken === 0 ? "এ সপ্তাহে একবারও বলেননি। Examiner-এর সাথে পাঁচ মিনিট কথা বলুন।" : "এ সপ্তাহে পাঁচ মিনিটেরও কম বলেছেন। Examiner-এর সাথে কথা বলুন।",
    );
  }
  if (week.essays === 0) {
    add("writing", "/writing", "You wrote nothing this week. Write one task, even a short one.", "এ সপ্তাহে কিছু লেখেননি। ছোট হলেও একটা task লিখুন।");
  }
  if (now.wordsDue >= 20) {
    add("words", "/words", `${now.wordsDue} words are waiting for review.`, `${num("bn", now.wordsDue)}টা শব্দ ঝালাইয়ের অপেক্ষায়।`);
  }
  if (week.scores.length === 0 && (now.day ?? 0) > 14) {
    add("test", "/tests", "No whole test this week. One under exam conditions shows where you stand.", "এ সপ্তাহে পুরো কোনো test দেননি। পরীক্ষার নিয়মে একটা দিলে বুঝবেন কোথায় আছেন।");
  }
  if (steps.length === 0) {
    add("go_on", "/plan", "Nothing is left behind. Go on with the plan as it is.", "কিছু বাকি পড়েনি। Plan যেমন আছে তেমনই চালিয়ে যান।");
  }
  return steps.slice(0, MOST);
}
