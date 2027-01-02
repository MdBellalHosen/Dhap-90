import Link from "next/link";

import { type Lang, num, pick, type Text } from "@/lib/i18n";

import { type DeckFor, DECKS, setId, SETS } from "./decks";

const HELPS: Record<DeckFor, string> = { listening: "Listening", reading: "Reading", writing: "Writing", speaking: "Speaking" };

type Progress = { setId: string; total: number; learnt: number; firm: number };

/** All decks with their three sets. A set fills up as its words are learnt. */
export function DeckList({ lang, sets }: { lang: Lang; sets: Progress[] }) {
  const of = (id: string) => sets.find((one) => one.setId === id) ?? { total: 20, learnt: 0, firm: 0 };
  return (
    <ul className="divide-y divide-line border-y border-line">
      {DECKS.map((deck) => (
        <li key={deck.id} className="grid gap-x-6 gap-y-2 py-3.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <div>
            <h3 className="text-lg font-semibold">{pick(lang, deck.name)}</h3>
            {lang === "both" && (
              <p lang="bn" className="text-soft">
                {deck.name.bn}
              </p>
            )}
            <p className="text-[0.9375rem] text-soft">
              {deck.level}, {deck.helps.map((one) => HELPS[one]).join(", ")}
            </p>
          </div>
          <ul className="flex gap-2">
            {SETS.map((set) => {
              const id = setId(deck.id, set);
              const { total, learnt } = of(id);
              const state: Text =
                learnt === 0
                  ? { en: "not started", bn: "শুরু হয়নি" }
                  : learnt >= total
                    ? { en: "learnt", bn: "শেখা হয়েছে" }
                    : { en: `${learnt} of ${total} learnt`, bn: `${num("bn", total)}টার ${num("bn", learnt)}টা শেখা` };
              return (
                <li key={id} className="grow sm:grow-0">
                  <Link
                    href={`/words/set/${id}`}
                    aria-label={pick(lang, {
                      en: `${deck.name.en}, set ${set}: ${state.en}`,
                      bn: `${deck.name.bn}, set ${num("bn", set)}: ${state.bn}`,
                    })}
                    className={`stepped relative flex h-12 items-center justify-center overflow-hidden rounded-md border px-3 font-semibold tabular-nums sm:w-18 ${
                      learnt >= total ? "border-brand bg-brand text-on-brand" : "border-line bg-sheet text-brand hover:border-brand"
                    }`}
                  >
                    {learnt > 0 && learnt < total && (
                      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5 bg-line">
                        <span className="block h-full bg-brand" style={{ width: `${(learnt / total) * 100}%` }} />
                      </span>
                    )}
                    {num(lang, set)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ul>
  );
}
