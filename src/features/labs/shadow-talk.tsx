"use client";

import Link from "next/link";
import { useState } from "react";

import type { Clip } from "@/features/lessons/types";
import { type Lang, num, pick } from "@/lib/i18n";

import { Echo } from "./echo";
import { SaveNote } from "./save-note";
import type { ShadowTalk } from "./types";

/** One sentence after the other: listen, say it with the voice, compare. */
export function ShadowTalkView({ lang, talk, audio, clips }: { lang: Lang; talk: ShadowTalk; audio: string; clips: Clip[] }) {
  const [at, setAt] = useState(0);
  const [said, setSaid] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const whole: Clip = [clips[0]![0], clips.at(-1)![1]];

  return (
    <div className="mt-6 grid max-w-2xl gap-8">
      <ol className="grid gap-1">
        {talk.lines.map(([en, bn], i) => (
          <li key={en}>
            <button
              type="button"
              aria-current={i === at ? "step" : undefined}
              onClick={() => setAt(i)}
              className="w-full rounded-lg border-l-4 border-transparent px-3 py-2 text-left aria-[current=step]:border-petrol aria-[current=step]:bg-sheet"
            >
              <span lang="en" className="reading block">
                {en}
              </span>
              {lang !== "en" && (
                <span lang="bn" className="block text-soft">
                  {bn}
                </span>
              )}
              {said.includes(i) && <span className="sr-only">{pick(lang, { en: "Said", bn: "বলা হয়েছে" })}</span>}
            </button>
          </li>
        ))}
      </ol>

      <section>
        <h2 className="mb-3 text-xl font-bold">
          {pick(lang, { en: `Sentence ${at + 1}`, bn: `Sentence ${num("bn", at + 1)}` })}
        </h2>
        <Echo
          key={at}
          lang={lang}
          audio={audio}
          clip={clips[at]!}
          onSaid={() => setSaid((list) => (list.includes(at) ? list : [...list, at]))}
        />
        {at < talk.lines.length - 1 && (
          <button type="button" className="link mt-3 min-h-9" onClick={() => setAt(at + 1)}>
            {pick(lang, { en: "Next sentence", bn: "পরের sentence" })}
          </button>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">{pick(lang, { en: "The whole talk", bn: "পুরোটা একসাথে" })}</h2>
        <p className="mb-3 max-w-prose">
          {pick(lang, {
            en: "Press Listen and speak at the same time as the voice, half a word behind it. Copy its speed and its music, not only the words.",
            bn: "\"শুনুন\" চেপে কণ্ঠের সাথে সাথে বলুন, আধা শব্দ পেছনে। শুধু শব্দ নয়, গতি আর সুরও নকল করুন।",
          })}
        </p>
        <Echo lang={lang} audio={audio} clip={whole} />
      </section>

      {finished ? (
        <div>
          <p className="text-xl font-bold">{pick(lang, { en: "Done for today.", bn: "আজকের মতো শেষ।" })}</p>
          <SaveNote lang={lang} result={{ kind: "shadowing", key: talk.id, score: said.length, total: talk.lines.length }} />
          <Link href="/shadowing" className="button button-main mt-4">
            {pick(lang, { en: "Choose another talk", bn: "আরেকটা বাছুন" })}
          </Link>
        </div>
      ) : (
        <div>
          <button type="button" className="button button-main" disabled={said.length === 0} onClick={() => setFinished(true)}>
            {pick(lang, { en: "I have finished", bn: "আমার শেষ" })}
          </button>
          <p className="mt-2 text-soft">
            {pick(lang, {
              en: `${said.length} of ${talk.lines.length} sentences said`,
              bn: `${num("bn", talk.lines.length)}টার মধ্যে ${num("bn", said.length)}টা বলা হয়েছে`,
            })}
          </p>
        </div>
      )}
    </div>
  );
}
