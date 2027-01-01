/* Dictation: which words were heard. */

export type Piece = { text: string; state: "right" | "missing" | "extra" | "spelling" };

const NUMBERS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

function plain(word: string): string {
  const text = word
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/^[^\p{L}\p{N}£$]+|[^\p{L}\p{N}%]+$/gu, "");
  // "9" and "nine" sound the same.
  const number = NUMBERS.indexOf(text);
  return number >= 0 ? String(number) : text;
}

/** One letter wrong, missing, extra or swapped. */
function near(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 4) return false;
  let start = 0;
  while (start < a.length && a[start] === b[start]) start++;
  let end = 0;
  while (end < Math.min(a.length, b.length) - start && a[a.length - 1 - end] === b[b.length - 1 - end]) end++;
  const [left, right] = [a.slice(start, a.length - end), b.slice(start, b.length - end)];
  return (left.length <= 1 && right.length <= 1) || (left.length === 2 && left[0] === right[1] && left[1] === right[0]);
}

/** The sentence that was said, word by word, beside what was written. */
export function compareWords(said: string, written: string): { pieces: Piece[]; right: number; total: number } {
  const a = said.split(/\s+/).filter(Boolean);
  const b = written.split(/\s+/).filter((word) => plain(word) !== "");
  const same = (i: number, j: number) => (plain(a[i]!) === plain(b[j]!) ? 2 : near(plain(a[i]!), plain(b[j]!)) ? 1 : 0);

  // The longest way to match both in order. An exact word counts more than a nearly right one.
  const best: number[][] = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      const match = same(i, j);
      best[i]![j] = Math.max(best[i + 1]![j]!, best[i]![j + 1]!, match ? match + best[i + 1]![j + 1]! : 0);
    }
  }
  const pieces: Piece[] = [];
  let right = 0;
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    const match = i < a.length && j < b.length ? same(i, j) : 0;
    if (match && best[i]![j] === match + best[i + 1]![j + 1]!) {
      pieces.push({ text: a[i]!, state: match === 2 ? "right" : "spelling" });
      if (match === 2) right++;
      i++;
      j++;
    } else if (j < b.length && (i >= a.length || best[i]![j + 1]! > best[i + 1]![j]!)) {
      pieces.push({ text: b[j++]!, state: "extra" });
    } else pieces.push({ text: a[i++]!, state: "missing" });
  }
  return { pieces, right, total: a.length };
}
