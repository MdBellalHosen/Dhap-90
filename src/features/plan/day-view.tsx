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
      <TaskList lang={lang} dayNo={day.dayNo} tasks={day.tasks} tasksDone={day.tasksDone} short={short} />
      <p className="mt-3 max-w-prose text-[0.9375rem] text-soft">
        {isTest ? (
          <Bi
            lang={lang}
            text={{
              en: "Tests inside the app are still being built. Until then, take one from your own book and time yourself.",
              bn: "App-এর ভেতরের test এখনও তৈরি হচ্ছে। ততদিন নিজের বই থেকে সময় ধরে test দিন।",
            }}
          />
        ) : (
          <Bi
            lang={lang}
            text={{
              en: "Lessons inside the app are still being built. Until then, study these topics from your own books and mark each one here.",
              bn: "App-এর ভেতরের lesson এখনও তৈরি হচ্ছে। ততদিন নিজের বই থেকে এই topic-গুলো পড়ুন, আর শেষ হলে এখানে চিহ্ন দিন।",
            }}
          />
        )}
      </p>
    </section>
  );
}
