import { mixed, mixer } from "@/features/words/quiz";

/* Gaps for the quiet words: the ones an ear loses first. Pure. */

const QUIET = new Set(
  `a an the of to in on at for from by with and but or as is are was were be been am has have had do does did can could would should will
  it he she they we you his her him them their our my your its us me this that than if so not no there who which when what where how up out off down about into over
  i'm it's he's she's that's there's we're they're you're i've we've you've i'd you'd we'd i'll we'll you'll don't doesn't didn't isn't aren't wasn't can't won't couldn't wouldn't haven't`
    .split(/\s+/)
    .filter(Boolean),
);

export type SmallPiece = { text: string } | { answer: string; after: string };

const bare = (word: string) => word.toLowerCase().replace(/[’‘]/g, "'").replace(/^[^a-z']+|[^a-z']+$/g, "");

/** Takes up to `most` quiet words out of a sentence. Two gaps never touch, so that there is something to hold on to. */
export function smallGaps(sentence: string, seed: number, most = 4): SmallPiece[] {
  const words = sentence.split(" ");
  const chosen: number[] = [];
  for (const at of mixed(words.map((_, i) => i), mixer(seed))) {
    if (chosen.length === most) break;
    // The first word has a capital, and would give itself away.
    if (at > 0 && QUIET.has(bare(words[at]!)) && !chosen.some((other) => Math.abs(other - at) < 2)) chosen.push(at);
  }
  const pieces: SmallPiece[] = [];
  words.forEach((word, i) => {
    if (!chosen.includes(i)) {
      const last = pieces.at(-1);
      if (last && "text" in last) last.text += ` ${word}`;
      else pieces.push({ text: word });
      return;
    }
    const answer = bare(word);
    pieces.push({ answer, after: word.slice(word.toLowerCase().replace(/[’‘]/g, "'").indexOf(answer) + answer.length) });
  });
  return pieces;
}

export const isSmallRight = (answer: string, value: string) => bare(value) === bare(answer);
