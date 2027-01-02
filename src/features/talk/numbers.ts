import { countFillers, wordsOf } from "@/features/scoring/rules";

import { ENOUGH_WORDS, type Numbers, type TalkTurn } from "./types";

/** What can be counted, so the AI does not have to guess it. Written answers have no time and no pauses. */
export function numbersOf(turns: TalkTurn[], part: 1 | 3): Numbers {
  const said = turns.flatMap((turn, i) =>
    turn.answer === null ? [] : [{ ...turn, no: i + 1, words: wordsOf(turn.answer).length, fillers: countFillers(turn.answer) }],
  );
  const spoken = said.filter((one) => !one.typed);
  const sum = (list: typeof said, of: (one: (typeof said)[number]) => number) => list.reduce((all, one) => all + of(one), 0);
  return {
    answers: said.length,
    words: sum(spoken, (one) => one.words),
    seconds: Math.round(sum(spoken, (one) => one.seconds)),
    fillers: sum(spoken, (one) => one.fillers),
    pauses: sum(spoken, (one) => one.pauses),
    average: said.length === 0 ? 0 : Math.round(sum(said, (one) => one.words) / said.length),
    short: said.filter((one) => one.words < ENOUGH_WORDS[part]).map((one) => one.no),
  };
}
