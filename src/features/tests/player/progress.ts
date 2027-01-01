import type { Responses } from "../marking";

/* What the browser remembers about a sitting, so a refresh or a lost connection loses nothing. */

/** A highlighted stretch of one paragraph, with an optional note. */
export type Highlight = { section: string; paragraph: number; start: number; end: number; note: string };

export type Progress = {
  revision: number;
  responses: Responses;
  partSeconds: Record<string, number>;
  flags: number[];
  highlights: Highlight[];
  /** How far a recording that plays once has got, by section. */
  played: Record<string, number>;
};

export function emptyProgress(from: Pick<Progress, "revision" | "responses" | "partSeconds">): Progress {
  return { ...from, flags: [], highlights: [], played: {} };
}

const key = (id: number) => `dhap-attempt-${id}`;

export function readLocal(id: number): Progress | null {
  try {
    const saved = JSON.parse(localStorage.getItem(key(id)) ?? "null") as Progress | null;
    return saved && typeof saved.revision === "number" && saved.responses ? saved : null;
  } catch {
    return null;
  }
}

export function writeLocal(id: number, progress: Progress): void {
  try {
    localStorage.setItem(key(id), JSON.stringify(progress));
  } catch {
    // Storage can be full or switched off. The server still has a copy.
  }
}

export function clearLocal(id: number): void {
  try {
    localStorage.removeItem(key(id));
  } catch {}
}

/** Starts from the newer of the two copies. Flags and highlights only live in the browser. */
export function newest(
  server: Pick<Progress, "revision" | "responses" | "partSeconds">,
  local: Progress | null,
): Progress {
  if (!local) return emptyProgress(server);
  return local.revision >= server.revision ? local : { ...local, ...server };
}

/** Joins a new highlight with any it touches in the same paragraph. */
export function addHighlight(list: Highlight[], added: Highlight): Highlight[] {
  const touches = (other: Highlight) =>
    other.section === added.section &&
    other.paragraph === added.paragraph &&
    other.start <= added.end &&
    other.end >= added.start;
  const joined = list.filter(touches).reduce(
    (all, one) => ({
      ...all,
      start: Math.min(all.start, one.start),
      end: Math.max(all.end, one.end),
      note: [one.note, all.note].filter(Boolean).join("\n"),
    }),
    added,
  );
  return [...list.filter((other) => !touches(other)), joined].sort(
    (a, b) => a.paragraph - b.paragraph || a.start - b.start,
  );
}

/** Cuts a paragraph into plain and highlighted pieces. Expects highlights that do not overlap. */
export function pieces<T extends { start: number; end: number }>(
  text: string,
  marks: T[],
): { text: string; mark: T | null }[] {
  const out: { text: string; mark: T | null }[] = [];
  let at = 0;
  for (const mark of [...marks].sort((a, b) => a.start - b.start)) {
    const start = Math.max(at, mark.start);
    const end = Math.min(text.length, mark.end);
    if (end <= start) continue;
    if (start > at) out.push({ text: text.slice(at, start), mark: null });
    out.push({ text: text.slice(start, end), mark });
    at = end;
  }
  if (at < text.length) out.push({ text: text.slice(at), mark: null });
  return out;
}
