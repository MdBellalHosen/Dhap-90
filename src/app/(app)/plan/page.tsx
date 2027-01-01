import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Bi } from "@/components/bi";
import { getModules, getPlan, type PlanEntry } from "@/features/plan/queries";
import { requireUser } from "@/lib/auth/session";
import { appToday } from "@/lib/dates";
import { type Lang, num, pick, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Plan" };

type State = "done" | "today" | "missed" | "ahead";

const STATES: Record<State, { text: Text; style: string }> = {
  done: { text: { en: "Done", bn: "শেষ" }, style: "bg-petrol text-on-petrol" },
  today: { text: { en: "Today", bn: "আজ" }, style: "bg-marigold text-on-marigold" },
  missed: { text: { en: "Not finished", bn: "শেষ হয়নি" }, style: "bg-sheet border-2 border-dashed border-brick" },
  ahead: { text: { en: "To come", bn: "সামনে" }, style: "bg-sheet border border-line" },
};

function stateOf(day: PlanEntry, today: string): State {
  if (day.done) return "done";
  if (day.date === today) return "today";
  return day.date < today ? "missed" : "ahead";
}

export default async function PlanPage() {
  const user = await requireUser();
  const [lang, plan, modules] = await Promise.all([getLang(), getPlan(user.id), getModules()]);
  if (plan.length === 0) redirect("/");
  const today = appToday();

  return (
    <>
      <h1 className="text-4xl font-bold">{pick(lang, { en: "The 90 days", bn: "৯০ দিন" })}</h1>
      <p className="mt-2 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "Six lessons, then a test, every week. Tests have a line under the number.",
            bn: "প্রতি সপ্তাহে ছয়টা lesson, তারপর একটা test। Test-এর নম্বরের নিচে দাগ আছে।",
          }}
        />
      </p>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem]">
        {Object.entries(STATES).map(([key, state]) => (
          <li key={key} className="flex items-center gap-2">
            <span className={`size-5 rounded ${state.style}`} aria-hidden="true" />
            {pick(lang, state.text)}
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-10">
        {modules
          .filter((module) => plan.some((day) => day.moduleNo === module.no))
          .map((module) => (
            <section key={module.no} aria-labelledby={`module-${module.no}`}>
              <h2 id={`module-${module.no}`} className="text-2xl font-bold">
                {pick(lang, {
                  en: `Module ${module.no}: ${module.title.en}`,
                  bn: `Module ${num("bn", module.no)}: ${module.title.bn}`,
                })}
              </h2>
              <p className="mt-1 max-w-prose text-soft">
                <span className="font-semibold">
                  {pick(lang, { en: "Ready to move on:", bn: "পরেরটায় যাওয়ার মতো হলে:" })}
                </span>{" "}
                {pick(lang, module.exit)}
              </p>
              <ol className="mt-4 grid gap-5">
                {weeksOf(plan, module.no).map((days) => (
                  <Week key={days[0]!.week} lang={lang} days={days} today={today} />
                ))}
              </ol>
            </section>
          ))}
      </div>
    </>
  );
}

function weeksOf(plan: PlanEntry[], moduleNo: number): PlanEntry[][] {
  const weeks = new Map<number, PlanEntry[]>();
  for (const day of plan) {
    if (day.moduleNo === moduleNo) weeks.set(day.week, [...(weeks.get(day.week) ?? []), day]);
  }
  return [...weeks.values()];
}

function Week({ lang, days, today }: { lang: Lang; days: PlanEntry[]; today: string }) {
  const first = days[0]!;
  const topic: Text = first.kind === "lesson" ? first.title : { en: "Last look and final mock", bn: "শেষ ঝালাই ও শেষ mock" };
  return (
    <li className="grid gap-2 lg:grid-cols-[1fr_26rem] lg:items-center lg:gap-6">
      <h3>
        <span className="font-semibold">
          {first.week <= 12
            ? pick(lang, { en: `Week ${first.week}`, bn: `সপ্তাহ ${num("bn", first.week)}` })
            : pick(lang, { en: "Last six days", bn: "শেষ ছয় দিন" })}
        </span>{" "}
        <span className="block">
          <Bi lang={lang} text={topic} />
        </span>
      </h3>
      <ol className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {days.map((day) => {
          const state = STATES[stateOf(day, today)];
          const isTest = day.kind !== "lesson" && day.kind !== "review";
          const label = [
            pick(lang, { en: `Day ${day.dayNo}`, bn: `দিন ${num("bn", day.dayNo)}` }),
            pick(lang, day.title),
            pick(lang, state.text),
          ].join(", ");
          return (
            <li key={day.dayNo}>
              <Link
                href={`/plan/${day.dayNo}`}
                aria-label={label}
                title={pick(lang, day.title)}
                className={`relative flex h-12 items-center justify-center rounded-lg text-lg font-semibold ${state.style}`}
              >
                {num(lang, day.dayNo)}
                {isTest && <span aria-hidden="true" className="absolute inset-x-2.5 bottom-1.5 h-1 rounded-full bg-current" />}
              </Link>
            </li>
          );
        })}
      </ol>
    </li>
  );
}
