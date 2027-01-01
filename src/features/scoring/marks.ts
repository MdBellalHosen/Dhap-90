import type { Correction } from "./types";

/** Places in a text where something was corrected, in order, without overlaps. */
export function placesOf(text: string, corrections: Pick<Correction, "wrong">[]): { start: number; end: number; no: number }[] {
  const found: { start: number; end: number; no: number }[] = [];
  const lower = text.toLowerCase();
  for (const [i, { wrong }] of corrections.entries()) {
    const needle = wrong.trim().toLowerCase();
    if (!needle) continue;
    let start = lower.indexOf(needle);
    while (start >= 0 && found.some((one) => start < one.end && start + needle.length > one.start)) {
      start = lower.indexOf(needle, start + 1);
    }
    if (start >= 0) found.push({ start, end: start + needle.length, no: i + 1 });
  }
  return found.sort((a, b) => a.start - b.start);
}

export type Piece = { text: string; kind: "same" | "gone" | "new" };

/** What changed between two versions, word by word. */
export function compareTexts(before: string, after: string): Piece[] {
  const a = before.match(/\s+|\S+/g) ?? [];
  const b = after.match(/\s+|\S+/g) ?? [];
  // The longest common run of pieces, by the usual table. Essays are short enough for it.
  const table = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      table[i]![j] = a[i] === b[j] ? table[i + 1]![j + 1]! + 1 : Math.max(table[i + 1]![j]!, table[i]![j + 1]!);
    }
  }
  const pieces: Piece[] = [];
  const add = (text: string, kind: Piece["kind"]) => {
    const last = pieces.at(-1);
    if (last?.kind === kind) last.text += text;
    else pieces.push({ text, kind });
  };
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      add(a[i]!, "same");
      i++;
      j++;
    } else if (j >= b.length || (i < a.length && table[i + 1]![j]! >= table[i]![j + 1]!)) add(a[i++]!, "gone");
    else add(b[j++]!, "new");
  }
  return pieces;
}
