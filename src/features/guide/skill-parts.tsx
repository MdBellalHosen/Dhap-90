import Link from "next/link";

import { type Lang, num, pick } from "@/lib/i18n";

import type { SkillGuide } from "./types";

/** The rules of a skill. What not to do stands beside what to do. */
export function Rules({ lang, guide }: { lang: Lang; guide: SkillGuide }) {
  return (
    <div className="grid gap-9">
      {guide.rules.map((group, g) => (
        <section key={group.name.en}>
          <h2 className="text-2xl">{pick(lang, group.name)}</h2>
          <ol className="mt-3 divide-y divide-line border-y border-line">
            {group.rules.map((rule, r) => {
              const no = guide.rules.slice(0, g).reduce((sum, one) => sum + one.rules.length, 0) + r + 1;
              return (
                <li key={rule.title.en} className="grid break-inside-avoid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-2 py-4">
                  <span aria-hidden="true" className="font-wide text-xl text-brand tabular-nums">
                    {num(lang, no)}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{pick(lang, rule.title)}</h3>
                    {lang === "both" && (
                      <p lang="bn" className="text-soft">
                        {rule.title.bn}
                      </p>
                    )}
                    <p className="mt-0.5 max-w-prose">{pick(lang, rule.text)}</p>
                    {lang === "both" && (
                      <p lang="bn" className="max-w-prose text-soft">
                        {rule.text.bn}
                      </p>
                    )}
                    {(rule.dont || rule.do) && (
                      <dl className="mt-2 grid gap-1.5">
                        {rule.dont && <Example word={pick(lang, { en: "Not", bn: "না" })} text={rule.dont} tone="wrong" />}
                        {rule.do && <Example word={pick(lang, { en: "But", bn: "হ্যাঁ" })} text={rule.do} tone="correct" />}
                      </dl>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}

function Example({ word, text, tone }: { word: string; text: string; tone: "wrong" | "correct" }) {
  return (
    <div className={`grid grid-cols-[2.5rem_minmax(0,1fr)] gap-2 border-l-4 pl-3 ${tone === "wrong" ? "border-wrong" : "border-correct"}`}>
      <dt className={`font-semibold ${tone === "wrong" ? "text-wrong" : "text-correct"}`}>{word}</dt>
      <dd lang="en">{text}</dd>
    </div>
  );
}

/** From band to band: the block, the work, and the sign that it is time to move on. `now` opens the learner's own step. */
export function WayUp({ lang, guide, now }: { lang: Lang; guide: SkillGuide; now: number | null }) {
  const mine = now === null ? 0 : now <= 5 ? 0 : now < 7 ? 1 : now < 8 ? 2 : 3;
  return (
    <ol className="border-t border-line">
      {guide.steps.map((step, i) => (
        <li key={step.from.en} className="border-b border-line">
          <details open={i === mine}>
            <summary className="flex cursor-pointer flex-wrap items-baseline justify-between gap-x-4 py-3">
              <span className="text-lg font-semibold">{pick(lang, step.from)}</span>
              {i === mine && now !== null && (
                <span className="rounded-sm bg-accent px-1.5 text-[0.9375rem] font-semibold text-on-accent">{pick(lang, { en: "You are here", bn: "আপনি এখানে" })}</span>
              )}
            </summary>
            <dl className="grid gap-3 pb-4">
              <div>
                <dt className="text-soft">{pick(lang, { en: "What holds you back", bn: "যেখানে আটকায়" })}</dt>
                <dd>{pick(lang, step.block)}</dd>
              </div>
              <div>
                <dt className="text-soft">{pick(lang, { en: "What to do each study day", bn: "পড়ার দিনে যা করবেন" })}</dt>
                <dd>
                  <ul className="mt-1 grid gap-1">
                    {step.work.map((one) => (
                      <li key={one.href} className="flex items-baseline justify-between gap-4">
                        <Link href={one.href} className="link py-1">
                          {pick(lang, one.name)}
                        </Link>
                        <span className="shrink-0 text-soft tabular-nums">{pick(lang, { en: `${one.minutes} min`, bn: `${num("bn", one.minutes)} মিনিট` })}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt className="text-soft">{pick(lang, { en: "Move on when", bn: "পরের ধাপে যাবেন যখন" })}</dt>
                <dd className="font-semibold">{pick(lang, step.sign)}</dd>
              </div>
            </dl>
          </details>
        </li>
      ))}
    </ol>
  );
}

export function WeekPlan({ lang, guide }: { lang: Lang; guide: SkillGuide }) {
  return (
    <ul className="mt-3 grid gap-2">
      {guide.week.map((line) => (
        <li key={line.en} className="border-l-4 border-accent pl-3">
          {pick(lang, line)}
        </li>
      ))}
    </ul>
  );
}
