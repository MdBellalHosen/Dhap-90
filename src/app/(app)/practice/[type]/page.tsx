import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Bi } from "@/components/bi";
import { ShareBar } from "@/components/share-bar";
import { strategyFor } from "@/features/practice/strategies";
import { SKILL_NAMES, TYPE_NAMES } from "@/features/tests/labels";
import { getAccuracy, getFinished, getTests } from "@/features/tests/queries";
import { StartButton } from "@/features/tests/start-button";
import { examOf } from "@/features/settings/types";
import { isShown } from "@/features/tests/mock";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ type: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: strategyFor((await params).type)?.name.en ?? "Question types" };
}

export default async function TypePage({ params }: Props) {
  const user = await requireUser();
  const strategy = strategyFor((await params).type);
  if (!strategy) notFound();
  const [lang, tests, accuracy, finished] = await Promise.all([
    getLang(),
    getTests(),
    getAccuracy(user.id),
    getFinished(user.id),
  ]);

  const has = (types: string[]) => types.some((type) => (strategy.types as string[]).includes(type));
  const drills = tests.filter((test) => test.kind === "drill" && test.sections.some((section) => has(section.types)));
  // Only full tests that were taken already: the others should stay new until their day.
  const exam = examOf(user.settings);
  const inFull = tests
    .filter((test) => test.kind === "full" && finished.some((one) => one.testId === test.id))
    .flatMap((test) =>
      test.sections
        .filter((section) => has(section.types) && isShown(test, section, exam))
        .map((section) => ({ test, section })),
    );
  const mine = accuracy.filter((row) => strategy.types.includes(row.type));

  return (
    <div className="max-w-3xl">
      <Link href="/practice" className="link">
        {pick(lang, { en: "All question types", bn: "সব প্রশ্নের ধরন" })}
      </Link>
      <h1 className="mt-2 text-4xl font-bold">{pick(lang, strategy.name)}</h1>
      <p className="mt-2 text-soft">
        <Bi lang={lang} text={strategy.where} />
      </p>

      <section className="mt-8">
        <h2 className="text-2xl font-bold">{pick(lang, { en: "How to do it", bn: "কীভাবে করবেন" })}</h2>
        <ol className="mt-3 grid max-w-prose list-decimal gap-3 pl-6">
          {strategy.steps.map((step) => (
            <li key={step.en} className="pl-1">
              <Bi lang={lang} text={step} />
            </li>
          ))}
        </ol>
        <p className="mt-5 max-w-prose border-l-4 border-wrong pl-4">
          <strong>{pick(lang, { en: "The trap:", bn: "ফাঁদ:" })}</strong> <Bi lang={lang} text={strategy.trap} />
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Drills", bn: "Drill" })}</h2>
        {drills.length > 1 && (
          <p className="mt-1 text-soft">{pick(lang, { en: "The first one is the easiest.", bn: "প্রথমটা সবচেয়ে সহজ।" })}</p>
        )}
        <ul className="mt-3 divide-y divide-line overflow-hidden rounded-xl border border-line bg-sheet">
          {drills.map((drill) => {
            const last = finished.find((one) => one.testId === drill.id);
            const section = drill.sections[0]!;
            return (
              <li key={drill.id} className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
                <p>
                  <span className="font-semibold">
                    <Bi lang={lang} text={drill.title} />
                  </span>
                  <span className="block text-soft">
                    {section.skill === "language" ? "" : SKILL_NAMES[section.skill]},{" "}
                    {pick(lang, {
                      en: `${section.questions} questions`,
                      bn: `${num("bn", section.questions)}টা প্রশ্ন`,
                    })}
                    {last && (
                      <>
                        {", "}
                        <Link href={`/attempts/${last.id}/result`} className="link">
                          {pick(lang, { en: "last time", bn: "গতবার" })} {num(lang, last.raw ?? 0)} / {num(lang, last.max ?? 0)}
                        </Link>
                      </>
                    )}
                  </span>
                </p>
                <StartButton testId={drill.id} paper="drill" mode="practice" plain={Boolean(last)}>
                  {last ? pick(lang, { en: "Do it again", bn: "আবার করুন" }) : pick(lang, { en: "Start drill", bn: "Drill শুরু করুন" })}
                </StartButton>
              </li>
            );
          })}
        </ul>
        {inFull.length > 0 && (
          <p className="mt-3 text-soft">
            {pick(lang, { en: "Also in", bn: "আরও আছে" })}{" "}
            {inFull
              .map(({ test, section }) => `${test.title.en}, ${section.skill === "listening" ? "Listening" : "Reading"} Part ${section.partNo}`)
              .join("; ")}
            .
          </p>
        )}
      </section>

      {mine.length > 0 && (
        <section className="mt-10 max-w-md">
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Your answers so far", bn: "এখন পর্যন্ত আপনার উত্তর" })}</h2>
          <ul className="mt-4 grid gap-4">
            {mine.map((row) => (
              <li key={`${row.skill}-${row.type}`}>
                <ShareBar
                  lang={lang}
                  label={`${pick(lang, TYPE_NAMES[row.type])}, ${row.skill === "listening" ? "Listening" : "Reading"}`}
                  right={row.right}
                  total={row.total}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

