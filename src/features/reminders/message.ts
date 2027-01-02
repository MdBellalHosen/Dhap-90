import type { PlanEntry } from "@/features/plan/queries";
import { situationOn } from "@/features/plan/schedule";
import type { DateString } from "@/lib/dates";
import { type Lang, num, type Text } from "@/lib/i18n";

/* What a reminder says. It only speaks when there is something to do. */

export type Message = { title: string; body: string; url: string; tag: string };

/** A notification is small, so it has one language: Bangla, unless the learner reads only English. */
export const noticeLang = (lang: Lang): "en" | "bn" => (lang === "en" ? "en" : "bn");
const say = (lang: Lang, text: Text) => text[noticeLang(lang)];

type Day = Pick<PlanEntry, "dayNo" | "date" | "done" | "title" | "tasks" | "tasksDone">;
type Due = { words: number; mistakes: number };

const ofWords = (words: number): Text => ({
  en: `${words} ${words === 1 ? "word" : "words"} to review`,
  bn: `${num("bn", words)}টা শব্দ ঝালাই`,
});
const ofMistakes = (mistakes: number): Text => ({
  en: `${mistakes} ${mistakes === 1 ? "mistake" : "mistakes"} to redo`,
  bn: `${num("bn", mistakes)}টা ভুল আবার করা`,
});

function dueText(lang: Lang, due: Due): string {
  const parts = [...(due.words > 0 ? [say(lang, ofWords(due.words))] : []), ...(due.mistakes > 0 ? [say(lang, ofMistakes(due.mistakes))] : [])];
  return parts.join(", ");
}

export function dayMessage(lang: Lang, plan: Day[], today: DateString, short: boolean, due: Due): Message | null {
  if (plan.length === 0) return null;
  const tag = "day";
  const more = dueText(lang, due);
  const situation = situationOn(plan, today);
  const open = plan.filter((day) => day.date === today && !day.done);

  if (open.length > 0) {
    const day = open[0]!;
    const left = open.flatMap((one) => one.tasks.filter((task) => task.required && !one.tasksDone.includes(task.key)));
    const minutes = left.reduce((sum, task) => sum + (short || open.length > 1 ? task.shortMinutes : task.minutes), 0);
    const begun = open.some((one) => one.tasksDone.length > 0);
    return {
      tag,
      url: "/",
      title: say(lang, { en: `Day ${day.dayNo}: ${day.title.en}`, bn: `দিন ${num("bn", day.dayNo)}: ${day.title.bn}` }),
      body: [
        say(
          lang,
          begun
            ? {
                en: `${left.length} ${left.length === 1 ? "task is" : "tasks are"} left, about ${minutes} minutes.`,
                bn: `আর ${num("bn", left.length)}টা কাজ বাকি, প্রায় ${num("bn", minutes)} মিনিট।`,
              }
            : {
                en: `${left.length} tasks, about ${minutes} minutes.`,
                bn: `${num("bn", left.length)}টা কাজ, প্রায় ${num("bn", minutes)} মিনিট।`,
              },
        ),
        more && say(lang, { en: `Also ${more}.`, bn: `সাথে ${more}।` }),
      ]
        .filter(Boolean)
        .join(" "),
    };
  }

  // Whoever has finished today's work has done enough, even when an older day is still open.
  const finishedToday = plan.some((day) => day.date === today && day.done);
  if (situation.kind === "missed" && !finishedToday) {
    const [first] = situation.missed;
    return {
      tag,
      url: "/",
      title: say(lang, { en: `Day ${first} is waiting`, bn: `দিন ${num("bn", first!)} বাকি আছে` }),
      body: say(lang, {
        en: "Move the plan to today and go on from there. Even the short version counts.",
        bn: "Plan-টা আজকে এনে ওখান থেকেই শুরু করুন। ছোট করে করলেও চলবে।",
      }),
    };
  }

  if (!more) return null;
  return {
    tag,
    url: due.words > 0 ? "/words" : "/mistakes",
    title: say(lang, { en: "A little review today", bn: "আজ একটু ঝালাই" }),
    body: say(lang, { en: `${more[0]!.toUpperCase()}${more.slice(1)}.`, bn: `${more}।` }),
  };
}

export function weekMessage(lang: Lang, week: { daysDone: number; daysDue: number; activeDays: number }): Message | null {
  if (week.activeDays === 0 && week.daysDue === 0) return null;
  return {
    tag: "week",
    url: "/report",
    title: say(lang, { en: "Your week is ready to read", bn: "আপনার সপ্তাহের রিপোর্ট তৈরি" }),
    body: say(lang, {
      en: `You studied on ${week.activeDays} of 7 days${week.daysDue > 0 ? ` and finished ${week.daysDone} of ${week.daysDue} plan days` : ""}. See what to work on next.`,
      bn: `৭ দিনের ${num("bn", week.activeDays)} দিন পড়েছেন${week.daysDue > 0 ? `, plan-এর ${num("bn", week.daysDue)} দিনের ${num("bn", week.daysDone)} দিন শেষ` : ""}। এবার কী করবেন, দেখে নিন।`,
    }),
  };
}

export const TEST_MESSAGE = (lang: Lang): Message => ({
  tag: "test",
  url: "/",
  title: "Dhap 90",
  body: say(lang, { en: "Reminders work on this device.", bn: "এই device-এ reminder কাজ করছে।" }),
});
