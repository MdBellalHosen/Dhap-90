"use client";

import { useState } from "react";

import { ClipButton } from "@/components/clip-button";
import type { Clip } from "@/features/lessons/types";
import { type Lang, pick } from "@/lib/i18n";

import { Echo } from "./echo";

/** Pairs to hear beside each other. Choosing one brings the microphone. */
export function SoundPairs({ lang, audio, pairs, clips }: { lang: Lang; audio: string; pairs: [string, string][]; clips: Clip[] }) {
  const [chosen, setChosen] = useState(0);
  const word = pairs[Math.floor(chosen / 2)]![chosen % 2]!;
  return (
    <div className="grid gap-6">
      <ul className="grid gap-2">
        {pairs.map((pair, i) => (
          <li key={pair.join()} className="grid grid-cols-2 gap-2">
            {pair.map((one, j) => {
              const at = i * 2 + j;
              return (
                <span key={one} className={`flex items-center gap-3 rounded-lg border p-2 ${at === chosen ? "border-petrol bg-petrol-wash" : "border-line bg-sheet"}`}>
                  <ClipButton audio={audio} clip={clips[at] ?? null} label={`${pick(lang, { en: "Listen", bn: "শুনুন" })}: ${one}`} />
                  <button type="button" lang="en" aria-pressed={at === chosen} className="min-h-10 grow text-left text-lg font-semibold" onClick={() => setChosen(at)}>
                    {one}
                  </button>
                </span>
              );
            })}
          </li>
        ))}
      </ul>
      <section>
        <h3 className="mb-3 text-xl font-bold">
          {pick(lang, { en: "Say: ", bn: "বলুন: " })}
          <span lang="en">“Say {word} again.”</span>
        </h3>
        {clips[chosen] && <Echo key={chosen} lang={lang} audio={audio} clip={clips[chosen]} />}
      </section>
    </div>
  );
}
