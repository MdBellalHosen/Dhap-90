import { Bi } from "@/components/bi";
import type { LessonSummary } from "@/features/lessons/queries";
import { formatDate } from "@/lib/dates";
import { type Lang, num, pick, singleLang, type Text } from "@/lib/i18n";

import type { PlanEntry } from "./queries";
import { type Place, taskPlace } from "./places";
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
}: {
  lang: Lang;
  day: PlanEntry;
  short: boolean;
  lessons: LessonSummary[];
}) {
  const minutes = day.tasks.reduce((sum, task) => sum + (short ? task.shortMinutes : task.minutes), 0);
  const places = Object.fromEntries(day.tasks.map((task) => [task.key, taskPlace(day, task, lessons)]));
  const note = noteFor(day, places);

  const progress: Text = day.done
    ? { en: "This day is done.", bn: "এই দিনের কাজ শেষ।" }
    : {
        en: `${day.tasksDone.length} of ${day.tasks.length} done. ${duration("en", minutes)} in all.`,
        bn: `${num("bn", day.tasks.length)}টার মধ্যে ${num("bn", day.tasksDone.length)}টা হয়েছে। মোট ${duration("bn", minutes)}।`,
      };

  return (
    <section aria-labelledby={`day-${day.dayNo}`}>
      <p className="text-soft">{formatDate(day.date, singleLang(lang))}</p>
      <h1 id={`day-${day.dayNo}`} className="text-4xl font-bold">
        {pick(lang, { en: `Day ${day.dayNo}`, bn: `দিন ${num(lang, day.dayNo)}` })}
      </h1>
      <p className="mt-1 text-xl">
        <Bi lang={lang} text={day.title} />
      </p>
      <p className={`mt-3 mb-3 ${day.done ? "font-semibold text-petrol" : ""}`} role="status">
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

/** What is still missing in the app on this day, and what to do instead. */
function noteFor(day: PlanEntry, places: Record<string, Place | null>): Text | null {
  if (day.kind === "weekly_test" && day.week === 1) {
    return {
      en: "Weekly Test 1 is easier than the exam: it checks what you learnt this week.",
      bn: "Weekly Test 1 আসল পরীক্ষার চেয়ে সহজ: এই সপ্তাহে যা শিখলেন সেটাই দেখে।",
    };
  }
  if (day.kind !== "lesson" && day.kind !== "review") {
    return {
      en: "The app has Weekly Test 1 and Full Test 1 so far. For the other test days, use a test from your own book and add the result under Book scores. Writing and Speaking tests come from your book as well for now.",
      bn: "App-এ এখন পর্যন্ত Weekly Test 1 আর Full Test 1 আছে। অন্য test-এর দিনে নিজের বই থেকে test দিন, আর ফল \"বইয়ের score\"-এ যোগ করুন। Writing আর Speaking test-ও আপাতত বই থেকে করুন।",
    };
  }
  return Object.values(places).every(Boolean)
    ? null
    : {
        en: "Tasks without a link have no lesson in the app yet. Do them from your own book, then mark them here.",
        bn: "যে কাজে link নেই, তার lesson এখনও app-এ নেই। নিজের বই থেকে করে এখানে চিহ্ন দিন।",
      };
}
