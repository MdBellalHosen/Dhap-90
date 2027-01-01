import type { Problem } from "@/features/tests/check";

import { findWord } from "./forms";
import type { WrittenWord } from "./types";

const BANGLA = /[\u0980-\u09ff]/;

export function checkWords(words: WrittenWord[], perDay: number): Problem[] {
  const problems: Problem[] = [];
  const report = (where: string, text: string) => problems.push({ level: "error", where: `words, ${where}`, text });

  const ids = new Set<string>();
  const days = new Map<number, number>();
  for (const word of words) {
    if (ids.has(word.id)) report(`day ${word.dayNo}, ${word.en}`, "This word is there twice");
    ids.add(word.id);
    days.set(word.dayNo, (days.get(word.dayNo) ?? 0) + 1);
    if (!BANGLA.test(word.bn)) report(word.en, "No Bangla meaning");
    if (!word.meaning) report(word.en, "No English meaning");
    if (!findWord(word.example, word.en)) report(word.en, `The example does not use it: ${word.example}`);
    if (!BANGLA.test(word.exampleBn)) report(word.en, "No Bangla for the example");
    if (!/[.!?]$/.test(word.example)) report(word.en, "The example has no full stop");
    if (!word.goesWith) report(word.en, "Nothing it goes with");
  }
  for (const [day, count] of days) if (count !== perDay) report(`day ${day}`, `${count} words, expected ${perDay}`);
  return problems;
}
