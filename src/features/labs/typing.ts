/* How a piece of typing is counted. */

export type Typed = { right: number; wrong: number; done: boolean };

/** Letter by letter, as far as the learner has come. */
export function compareTyped(text: string, typed: string): Typed {
  let right = 0;
  for (let i = 0; i < typed.length; i++) if (typed[i] === text[i]) right += 1;
  return { right, wrong: typed.length - right, done: typed.length >= text.length };
}

/** Five letters count as one word, and only right ones count. */
export function wordsPerMinute(right: number, seconds: number): number {
  return Math.round(right / 5 / (Math.max(seconds, 1) / 60));
}

/** Phones and word processors turn straight quotes into curly ones. They are the same key. */
export function plainSigns(typed: string): string {
  return typed.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, "-").replace(/\u00a0|\n/g, " ");
}
