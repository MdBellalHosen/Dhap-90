import type { Exercise } from "@/features/lessons/types";
import type { Text } from "@/lib/i18n";

import type { Family } from "@content/grammar/families";
import type { IrregularVerb } from "@content/grammar/verbs";

/* Questions made from the tables of verbs and word families. Pure. */

/** "go, ___, gone" or "go, went, ___": one of the two each time. */
export function verbExercise(verb: IrregularVerb, no: number, participle: boolean): Exercise {
  const accepted = participle ? verb.participle : verb.past;
  const all = [verb.base, verb.past.join(" / "), verb.participle.join(" / ")];
  return {
    no,
    kind: "type",
    prompt: participle ? `${verb.base}, ${verb.past[0]}, ___` : `${verb.base}, ___, ${verb.participle[0]}`,
    options: [],
    accepted,
    explain: { en: all.join(", "), bn: `${all.join(", ")}: ${verb.bn}` },
  };
}

const KINDS: { key: "noun" | "adjective" | "adverb"; en: string }[] = [
  { key: "noun", en: "noun" },
  { key: "adjective", en: "adjective" },
  { key: "adverb", en: "adverb" },
];

/** Asks for one member of a family, and shows the whole family after it. */
export function familyExercise(family: Family, no: number, pick: number): Exercise | null {
  const choices = KINDS.filter(({ key }) => family[key] !== "-" && family[key] !== family.verb);
  const kind = choices[pick % Math.max(choices.length, 1)];
  if (!kind) return null;
  const list = [family.verb, family.noun, family.adjective, family.adverb].filter((one) => one !== "-");
  const explain: Text = { en: list.join(", "), bn: `${list.join(", ")}: ${family.bn}` };
  return { no, kind: "type", prompt: `${family.verb}: the ${kind.en} is ___`, options: [], accepted: [family[kind.key]], explain };
}
