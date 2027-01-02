import { mixed, mixer } from "@/features/words/quiz";

/* Things to look for in a text without reading it: numbers, names, and long words. Pure. */

export type Cue = { text: string; paragraph: number };

const ABBREVIATION = /^(Mr|Mrs|Ms|Dr|St|I)$/;

/**
 * Numbers, and names that stand inside a sentence. A text with few of them gives long words as well, which is how one
 * looks for a key word. Only what is there once: otherwise two places would be right.
 */
export function cuesOf(paragraphs: string[], seed: number, most: number): Cue[] {
  const found = new Map<string, number[]>();
  paragraphs.forEach((paragraph, at) => {
    const seen = [
      ...paragraph.matchAll(/(?<![\w.,])\d[\d,.]*\d(?![\w])/g),
      // After a small letter or a comma: a capital there is a name and not the start of a sentence.
      ...paragraph.matchAll(/(?<=[a-z,] )[A-Z][a-zA-Z'’-]+(?: [A-Z][a-zA-Z'’-]+)*/g),
    ].map((match) => match[0].replace(/['’]s$/, ""));
    for (const text of seen) if (text.length > 1 && !ABBREVIATION.test(text)) found.set(text, [...(found.get(text) ?? []), at]);
  });
  const all = paragraphs.join("\n");
  const random = mixer(seed);
  const once = (text: string) => all.toLowerCase().split(text.toLowerCase()).length === 2;
  const clear = mixed([...found].filter(([text, places]) => places.length === 1 && once(text)), random).slice(0, most);
  const long = paragraphs.flatMap((paragraph, at) =>
    [...new Set(paragraph.match(/\b[a-z]{7,}\b/g))].filter(once).map((text): [string, number[]] => [text, [at]]),
  );
  return mixed([...clear, ...mixed(long, random).slice(0, most - clear.length)], random)
    .map(([text, [paragraph]]) => ({ text, paragraph: paragraph! }));
}
