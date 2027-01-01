import { COLLOCATIONS } from "@content/labs/collocations";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuickPractice } from "@/features/labs/quick-practice";
import type { Exercise } from "@/features/lessons/types";
import { findWord } from "@/features/words/forms";
import { mixed, mixer } from "@/features/words/quiz";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

const findTopic = (id: string) => COLLOCATIONS.find((topic) => topic.id === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: findTopic((await params).id)?.title.en ?? "Collocations" };
}

export default async function CollocationTopicPage({ params }: Props) {
  await requireUser();
  const topic = findTopic((await params).id);
  if (!topic) notFound();
  const lang = await getLang();
  const random = mixer(topic.id.length * 131 + topic.items.length);

  const exercises = mixed(topic.items, random).map((item, i): Exercise => {
    return {
      no: i + 1,
      kind: "choose",
      prompt: item.text.replace(item.gap, "___"),
      options: mixed([item.gap, ...item.wrong], random),
      accepted: [item.gap],
      explain: { en: item.example, bn: `${item.bn}। ${item.example}` },
    };
  });

  return (
    <div className="max-w-3xl">
      <Link href="/collocations" className="link">
        {pick(lang, { en: "All topics", bn: "সব বিষয়" })}
      </Link>
      <h1 className="mt-2 text-3xl font-bold">{pick(lang, topic.title)}</h1>
      <QuickPractice
        lang={lang}
        kind="collocations"
        practiceKey={topic.id}
        exercises={exercises}
        start={{ en: `Practise these ${topic.items.length}`, bn: `এই ${num("bn", topic.items.length)}টা practice করুন` }}
        back={{ href: "/collocations", text: { en: "Choose another topic", bn: "আরেকটা বিষয় বাছুন" } }}
      >
        <ul className="divide-y divide-line border-y border-line">
          {topic.items.map((item) => {
            const at = findWord(item.example, item.gap);
            return (
              <li key={item.text} className="grid gap-x-6 py-3 sm:grid-cols-2">
                <p>
                  <strong lang="en" className="text-lg">
                    {item.text}
                  </strong>
                  <span lang="bn" className="block text-petrol">
                    {item.bn}
                  </span>
                </p>
                <p lang="en">
                  {at ? (
                    <>
                      {item.example.slice(0, at.start)}
                      <strong>{item.example.slice(at.start, at.end)}</strong>
                      {item.example.slice(at.end)}
                    </>
                  ) : (
                    item.example
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      </QuickPractice>
    </div>
  );
}
