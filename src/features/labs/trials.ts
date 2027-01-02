const VOICES = ["bm_george", "af_heart", "bf_isabella", "am_michael"];

/**
 * Every pair twice, each time in another voice: an ear that knows only one speaker is not ready for the exam.
 * The recordings are made in this order, so the page and the recording count the same way.
 */
export const soundTrials = (pairs: [string, string][]) =>
  [0, 1].flatMap((round) =>
    pairs.flatMap((pair, i) => pair.map((word) => ({ word, pair, voice: VOICES[(i + round * 2 + 1) % VOICES.length]! }))),
  );
