import type { Layout } from "./types";

const GAP = /\{(\d+)\}/g;

/** Every piece of text in a layout that can hold a gap, in reading order. */
export function layoutTexts(layout: Layout): string[] {
  switch (layout.kind) {
    case "notes":
      return layout.sections.flatMap((section) => section.lines);
    case "table":
      return layout.rows.flat();
    case "flow":
      return layout.steps;
    case "text":
      return layout.paragraphs;
    case "list":
      return [];
  }
}

/** Splits "a {7} b" into "a ", 7 and " b". */
export function splitGaps(text: string): (string | number)[] {
  const parts: (string | number)[] = [];
  let from = 0;
  for (const match of text.matchAll(GAP)) {
    if (match.index > from) parts.push(text.slice(from, match.index));
    parts.push(Number(match[1]));
    from = match.index + match[0].length;
  }
  if (from < text.length) parts.push(text.slice(from));
  return parts;
}

export function gapNumbers(layout: Layout): number[] {
  return layoutTexts(layout).flatMap((text) => splitGaps(text).filter((part) => typeof part === "number"));
}

/** The words around one gap, for lists where the whole task is not shown. */
export function questionText(group: { layout: Layout; title?: string | null; questions: { number: number; prompt?: string | null }[] }, number: number): string {
  const prompt = group.questions.find((question) => question.number === number)?.prompt;
  if (prompt) return prompt;

  const { layout } = group;
  const shown = (text: string) =>
    splitGaps(text)
      .map((part) => (typeof part === "string" ? part : part === number ? "______" : "..."))
      .join("");
  const has = (text: string) => text.includes(`{${number}}`);

  if (layout.kind === "table") {
    const row = layout.rows.find((cells) => cells.some(has));
    if (row) return layout.head ? `${row[0]}: ${shown(row.find(has)!)}` : row.map(shown).join(": ");
  }
  const text = layoutTexts(layout).find(has);
  if (!text) return group.title ?? "";
  if (layout.kind !== "text") return shown(text);
  // In a long summary, the sentence is enough.
  return shown(text.split(/(?<=[.!?])\s+/).find(has) ?? text);
}
