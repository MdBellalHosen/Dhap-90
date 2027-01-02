import { findWord } from "./forms";
import type { PartOfSpeech } from "./types";

/* Questions about words. Pure: the same words and seed always give the same questions. */

export type QuizWord = {
  id: string;
  en: string;
  pos: PartOfSpeech;
  bn: string;
  meaning: string;
  example: string;
  exampleBn: string;
  goesWith: string;
  ipa: string;
  audio: string | null;
  clip: readonly [number, number] | null;
  source: string;
};

export type WordQuestion =
  | { kind: "meaning"; word: QuizWord; options: string[] }
  | { kind: "gap"; word: QuizWord; before: string; after: string; accepted: string[] }
  | { kind: "sound"; word: QuizWord; accepted: string[] };

/** A small generator, so that questions are mixed but never jump while the page is open. */
export function mixer(seed: number): () => number {
  let state = seed >>> 0 || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function mixed<T>(items: readonly T[], random: () => number): T[] {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j]!, list[i]!];
  }
  return list;
}

/** "আসা, পৌঁছানো" and "পৌঁছানো" would both be right answers. */
const meanings = (bn: string) => bn.split(/[,;()]/).map((part) => part.trim()).filter(Boolean);
const overlap = (a: string, b: string) => meanings(a).some((part) => meanings(b).includes(part));

/** "What does it mean?" with four Bangla answers, from words of the same kind if there are enough. */
export function meaningQuestion(word: QuizWord, others: readonly QuizWord[], random: () => number): WordQuestion {
  const different = others.filter((other) => other.id !== word.id && !overlap(other.bn, word.bn));
  const alike = mixed(different.filter((other) => other.pos === word.pos), random);
  const rest = mixed(different.filter((other) => other.pos !== word.pos), random);
  const wrong = [...new Set([...alike, ...rest].map((other) => other.bn))].slice(0, 3);
  return { kind: "meaning", word, options: mixed([word.bn, ...wrong], random) };
}

/** The example with the word taken out. Without an example the Bangla meaning is the question. */
export function gapQuestion(word: QuizWord): WordQuestion {
  const at = word.example ? findWord(word.example, word.en) : null;
  if (!at) return { kind: "gap", word, before: "", after: "", accepted: [word.en] };
  const inside = word.example.slice(at.start, at.end);
  return {
    kind: "gap",
    word,
    before: word.example.slice(0, at.start),
    after: word.example.slice(at.end),
    // "studied" is asked for, but "study" shows the word is known.
    accepted: [...new Set([inside, word.en])],
  };
}

/** Hear it and write it: the spelling that Listening asks for. */
export function soundQuestion(word: QuizWord): WordQuestion {
  return word.audio && word.clip ? { kind: "sound", word, accepted: [word.en] } : gapQuestion(word);
}

/** Each time the word comes back, the question asks for something else: the meaning, the word, its spelling. */
export function questionAt(step: number, word: QuizWord, others: readonly QuizWord[], random: () => number): WordQuestion {
  if (step === 2 || step >= 5) return soundQuestion(word);
  return step % 2 === 0 ? meaningQuestion(word, others, random) : gapQuestion(word);
}

/** "s____ e_____": the first letters tell apart words that mean nearly the same. */
export function hint(answer: string): string {
  return answer.replace(/[a-z]+/gi, (part) => part[0]! + "_".repeat(Math.max(part.length - 1, 1)));
}

const plain = (text: string) => text.trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").replace(/[.!?]$/, "");

export function isRight(question: WordQuestion, value: string): boolean {
  return question.kind === "meaning"
    ? value === question.word.bn
    : question.accepted.some((one) => plain(one) === plain(value));
}
