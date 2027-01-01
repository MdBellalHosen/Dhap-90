import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { OverviewWriter } from "@/features/labs/overview-writer";
import { ChartView } from "@/features/prompts/charts";
import { describeChart } from "@/features/prompts/describe";
import { getPrompt } from "@/features/prompts/queries";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Chart Lab" };

export default async function ChartPage({ params }: Props) {
  await requireUser();
  const [lang, prompt] = await Promise.all([getLang(), getPrompt((await params).id)]);
  if (prompt?.body.kind !== "writing" || !prompt.body.overview) notFound();
  const { body } = prompt;
  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-8">
      <div>
        <Link href="/chart-lab" className="link">
          Chart Lab
        </Link>
        <h1 className="mt-1 text-3xl font-bold">{pick(lang, prompt.title)}</h1>
        <p lang="en" className="mt-2 text-lg">
          {body.question.en}
        </p>
      </div>
      {body.figures.map((figure, i) => (
        <div key={i} className="rounded-xl border border-line bg-sheet p-4">
          <ChartView chart={figure} />
        </div>
      ))}
      <OverviewWriter
        lang={lang}
        id={prompt.id}
        overview={body.overview!}
        data={body.figures.map(describeChart).join("\n").slice(0, 2500)}
      />
      <p>
        <Link href={`/writing/${prompt.id}`} className="button button-plain">
          {pick(lang, { en: "Write the whole task", bn: "পুরো task লিখুন" })}
        </Link>
      </p>
    </div>
  );
}
