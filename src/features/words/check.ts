import type { Problem } from "@/features/tests/check";

import { findWord } from "./forms";
import type { WrittenWord } from "./types";

const BANGLA = /[\u0980-\u09ff]/;

export function checkWords(words: WrittenWord[], perGroup: number): Problem[] {
  const problems: Problem[] = [];
  const report = (where: string, text: string) => problems.push({ level: "error", where: `words, ${where}`, text });

  const ids = new Set<string>();
  const groups = new Map<string, number>();
  for (const word of words) {
    const group = word.setId ?? `day ${word.dayNo}`;
    if (ids.has(word.id)) report(`${group}, ${word.en}`, "This word is there twice");
    ids.add(word.id);
    groups.set(group, (groups.get(group) ?? 0) + 1);
    if (!BANGLA.test(word.bn)) report(word.en, "No Bangla meaning");
    if (!word.meaning) report(word.en, "No English meaning");
    if (!findWord(word.example, word.en)) report(word.en, `The example does not use it: ${word.example}`);
    if (!BANGLA.test(word.exampleBn)) report(word.en, "No Bangla for the example");
    if (!/[.!?]$/.test(word.example)) report(word.en, "The example has no full stop");
    if (!word.goesWith) report(word.en, "Nothing it goes with");
  }
  for (const [group, count] of groups) if (count !== perGroup) report(group, `${count} words, expected ${perGroup}`);
  return problems;
}
