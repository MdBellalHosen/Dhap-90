import { Bi } from "@/components/bi";
import { formatDate } from "@/lib/dates";
import { type Lang, num, pick, singleLang, type Text } from "@/lib/i18n";

import type { PlanEntry } from "./queries";
import { TaskList } from "./task-list";

function duration(lang: Lang, minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const hours = h ? pick(lang, { en: `${h} h`, bn: `${num(lang, h)} ঘণ্টা` }) : "";
  const rest = m ? pick(lang, { en: `${m} min`, bn: `${num(lang, m)} মিনিট` }) : "";
  return [hours, rest].filter(Boolean).join(" ");
}

export function DayView({ lang, day, short }: { lang: Lang; day: PlanEntry; short: boolean }) {
  const minutes = day.tasks.reduce((sum, task) => sum + (short ? task.shortMinutes : task.minutes), 0);
  const isTest = day.kind !== "lesson" && day.kind !== "review";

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
      <TaskList lang={lang} dayNo={day.dayNo} tasks={day.tasks} tasksDone={day.tasksDone} short={short} isTest={isTest} />
      <p className="mt-3 max-w-prose text-[0.9375rem] text-soft">
        {isTest ? (
          <Bi
            lang={lang}
            text={{
              en: "Full Test 1 has Listening and Reading. After you have taken it, use a test from your own book and add the result under Book scores. Writing and Speaking tests are still being built: for now, do those from your book as well.",
              bn: "Full Test 1-এ Listening আর Reading আছে। সেটা দেওয়া হয়ে গেলে নিজের বই থেকে test দিন, আর ফল \"বইয়ের score\"-এ যোগ করুন। Writing আর Speaking test এখনও তৈরি হচ্ছে, আপাতত ওগুলোও বই থেকে করুন।",
            }}
          />
        ) : (
          <Bi
            lang={lang}
            text={{
              en: "Lessons inside the app are still being built. Until then, study these topics from your own books, use the drills under Question types, and mark each task here.",
              bn: "App-এর ভেতরের lesson এখনও তৈরি হচ্ছে। ততদিন নিজের বই থেকে topic-গুলো পড়ুন, \"প্রশ্নের ধরন\" থেকে drill করুন, আর শেষ হলে এখানে চিহ্ন দিন।",
            }}
          />
        )}
      </p>
    </section>
  );
}
