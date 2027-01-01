import { type PartOfSpeech, readPos } from "./types";

/* Own words in and out of a spreadsheet. */

export const COLUMNS = ["word", "bangla", "part of speech", "meaning", "example", "example in bangla"] as const;
export const MOST_ROWS = 500;

export type CsvWord = { en: string; bn: string; pos: PartOfSpeech; meaning: string; example: string; exampleBn: string };

/** Commas, semicolons or tabs; fields in quotes may hold commas and new lines. */
export function parseCsv(text: string): string[][] {
  const source = text.replace(/^\uFEFF/, "");
  const firstLine = source.split(/\r?\n/, 1)[0] ?? "";
  const separator = [",", ";", "\t"].reduce((best, one) =>
    firstLine.split(one).length > firstLine.split(best).length ? one : best,
  );
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < source.length; i++) {
    const letter = source[i]!;
    if (quoted) {
      if (letter !== '"') field += letter;
      else if (source[i + 1] === '"') {
        field += '"';
        i++;
      } else quoted = false;
    } else if (letter === '"' && field === "") quoted = true;
    else if (letter === separator) {
      row.push(field);
      field = "";
    } else if (letter === "\n") {
      rows.push([...row, field.replace(/\r$/, "")]);
      row = [];
      field = "";
    } else field += letter;
  }
  if (field || row.length > 0) rows.push([...row, field]);
  return rows.map((cells) => cells.map((cell) => cell.trim())).filter((cells) => cells.some(Boolean));
}

const LONGEST = { en: 60, bn: 120, meaning: 200, example: 300 };

/** Rows that can be kept, and the numbers of the lines that cannot. */
export function readWords(text: string): { words: CsvWord[]; skipped: number[] } {
  const rows = parseCsv(text);
  const head = rows[0]?.map((cell) => cell.toLowerCase());
  const hasHead = head?.includes("word") ?? false;
  const column = (name: (typeof COLUMNS)[number]) => (hasHead ? head!.indexOf(name) : COLUMNS.indexOf(name));
  const words: CsvWord[] = [];
  const skipped: number[] = [];
  rows.slice(hasHead ? 1 : 0).forEach((cells, i) => {
    const cell = (name: (typeof COLUMNS)[number]) => cells[column(name)] ?? "";
    const [en, bn] = [cell("word"), cell("bangla")];
    if (!en || !bn || en.length > LONGEST.en || bn.length > LONGEST.bn || !/[a-z]/i.test(en)) {
      skipped.push(i + (hasHead ? 2 : 1));
      return;
    }
    words.push({
      en,
      bn,
      pos: readPos(cell("part of speech")),
      meaning: cell("meaning").slice(0, LONGEST.meaning),
      example: cell("example").slice(0, LONGEST.example),
      exampleBn: cell("example in bangla").slice(0, LONGEST.example),
    });
  });
  return { words, skipped };
}

/** A cell that starts like a formula could run in a spreadsheet, so it gets an apostrophe. */
function quote(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return /[",;\n\r\t]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

export function writeCsv(rows: readonly (readonly string[])[]): string {
  // Excel needs the mark at the start to read Bangla.
  return `\uFEFF${rows.map((row) => row.map(quote).join(",")).join("\r\n")}\r\n`;
}
