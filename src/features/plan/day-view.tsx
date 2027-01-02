import { Bi } from "@/components/bi";
import type { LessonSummary } from "@/features/lessons/queries";
import { formatDate } from "@/lib/dates";
import { type Lang, num, pick, singleLang, type Text } from "@/lib/i18n";

import type { PlanEntry } from "./queries";
import { taskPlace } from "./places";
import { TaskList } from "./task-list";

function duration(lang: Lang, minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const hours = h ? pick(lang, { en: `${h} h`, bn: `${num(lang, h)} ঘণ্টা` }) : "";
  const rest = m ? pick(lang, { en: `${m} min`, bn: `${num(lang, m)} মিনিট` }) : "";
  return [hours, rest].filter(Boolean).join(" ");
}

export function DayView({
  lang,
  day,
  short,
  lessons,
  headless = false,
}: {
  lang: Lang;
  day: PlanEntry;
  short: boolean;
  lessons: LessonSummary[];
  /** The page already says which day it is. */
  headless?: boolean;
}) {
  const minutes = day.tasks.reduce((sum, task) => sum + (short ? task.shortMinutes : task.minutes), 0);
  const places = Object.fromEntries(day.tasks.map((task) => [task.key, taskPlace(day, task, lessons)]));
  const note = noteFor(day);

  const progress: Text = day.done
    ? { en: "This day is done.", bn: "এই দিনের কাজ শেষ।" }
    : {
        en: `${day.tasksDone.length} of ${day.tasks.length} done. ${duration("en", minutes)} in all.`,
        bn: `${num("bn", day.tasks.length)}টার মধ্যে ${num("bn", day.tasksDone.length)}টা হয়েছে। মোট ${duration("bn", minutes)}।`,
      };
  const name = pick(lang, { en: `Day ${day.dayNo}`, bn: `দিন ${num(lang, day.dayNo)}` });

  return (
    <section aria-label={name}>
      {!headless && (
        <>
          <p className="text-soft">{formatDate(day.date, singleLang(lang))}</p>
          <h1 className="text-4xl">{name}</h1>
          <p className="mt-1 text-xl">
            <Bi lang={lang} text={day.title} />
          </p>
        </>
      )}
      <p className={`mb-3 ${headless ? "" : "mt-3"} ${day.done ? "font-semibold text-correct" : ""}`} role="status">
        {pick(lang, progress)}
      </p>
      <TaskList lang={lang} dayNo={day.dayNo} tasks={day.tasks} tasksDone={day.tasksDone} short={short} places={places} />
      {note && (
        <p className="mt-3 max-w-prose text-[0.9375rem] text-soft">
          <Bi lang={lang} text={note} />
        </p>
      )}
    </section>
  );
}

/** Only the first weekly test needs a word: it is not as hard as the exam. */
function noteFor(day: PlanEntry): Text | null {
  return day.kind === "weekly_test" && day.week === 1
    ? {
        en: "Weekly Test 1 is easier than the exam: it checks what you learnt this week.",
        bn: "Weekly Test 1 আসল পরীক্ষার চেয়ে সহজ: এই সপ্তাহে যা শিখলেন সেটাই দেখে।",
      }
    : null;
}
