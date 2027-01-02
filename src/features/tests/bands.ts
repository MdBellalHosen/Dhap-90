/* Raw marks to bands. Every band here is an estimate: the exact limits move a little from test to test. */

export type BandPaper = "listening" | "reading_academic" | "reading_general";

export type BandRow = { paper: BandPaper; rawMin: number; rawMax: number; band: number };

/** PRD 9.1: the limits that IDP publishes. Seeded into the database, where they can be changed later. */
const TABLE: Record<BandPaper, [band: number, rawMin: number][]> = {
  listening: [
    [9, 39], [8.5, 37], [8, 35], [7.5, 32], [7, 30], [6.5, 26], [6, 23], [5.5, 18], [5, 16], [4.5, 13], [4, 11],
    [3.5, 8], [3, 6], [2.5, 4],
  ],
  reading_academic: [
    [9, 39], [8.5, 37], [8, 35], [7.5, 32], [7, 30], [6.5, 26], [6, 23], [5.5, 18], [5, 15], [4.5, 13], [4, 11],
    [3.5, 8], [3, 6], [2.5, 4],
  ],
  reading_general: [
    [9, 40], [8.5, 39], [8, 37], [7.5, 36], [7, 34], [6.5, 32], [6, 30], [5.5, 27], [5, 23], [4.5, 19], [4, 15],
    [3.5, 12], [3, 9], [2.5, 6],
  ],
};

export const BAND_ROWS: BandRow[] = (Object.keys(TABLE) as BandPaper[]).flatMap((paper) =>
  TABLE[paper].map(([band, rawMin], i) => ({
    paper,
    band,
    rawMin,
    rawMax: i === 0 ? 40 : TABLE[paper][i - 1]![1] - 1,
  })),
);

/** Null means below the lowest band in the table. */
export function bandFor(rows: BandRow[], paper: BandPaper, raw: number): number | null {
  return rows.find((row) => row.paper === paper && raw >= row.rawMin && raw <= row.rawMax)?.band ?? null;
}

/** The fewest right answers that reach a band. */
export function rawNeeded(rows: BandRow[], paper: BandPaper, band: number): number | null {
  const reached = rows.filter((row) => row.paper === paper && row.band >= band).map((row) => row.rawMin);
  return reached.length > 0 ? Math.min(...reached) : null;
}

/** An average ending in .25 goes up to the next half band, and .75 to the next whole band. */
export function toHalfBand(value: number): number {
  return Math.floor(value * 2 + 0.5) / 2;
}

export function overallBand(bands: [number, number, number, number]): number {
  return toHalfBand(bands.reduce((sum, band) => sum + band, 0) / 4);
}

/** What Listening and Reading must both be, if Writing and Speaking are both `others`. */
export function neededForTarget(target: number, others: number): number | null {
  for (let band = 4; band <= 9; band += 0.5) {
    if (overallBand([band, band, others, others]) >= target) return band;
  }
  return null;
}

/* Placement: 30 questions. A rough start, not a band score. */

export const TRACKS = ["foundation", "builder", "advanced", "target"] as const;
export type Track = (typeof TRACKS)[number];

export function trackFor(raw: number): Track {
  if (raw <= 12) return "foundation";
  if (raw <= 20) return "builder";
  if (raw <= 26) return "advanced";
  return "target";
}

/* Readiness, from the average of the last three tests out of 40. */

export type Readiness = "not_yet" | "maybe" | "likely";

export function readinessFor(averageRaw: number): Readiness {
  if (averageRaw < 19) return "not_yet";
  return averageRaw < 28 ? "maybe" : "likely";
}
