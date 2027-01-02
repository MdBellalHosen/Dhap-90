import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { LISTENING, READING, SPEAKING } from "@content/guide/skills";
import { DESCRIBE } from "@content/labs/describe";
import { DICTATION } from "@content/labs/listen";
import { PROOFS } from "@content/labs/prove";
import { SPEED_TEXTS } from "@content/labs/speed";
import { TRAPS } from "@content/labs/traps";
import { LONG_SENTENCES, SAME } from "@content/labs/unpack";
import { LESSONS } from "@content/lessons/index";
import { DAY_WORDS, DECK_WORDS } from "@content/words/index";

import { PLACES as MENU } from "@/components/menu";
import { voiceIn } from "@/components/use-recorder";
import { afterLevel, buildCheck, FIRST_LEVEL } from "@/features/grammar/check";
import { LEVELS, TOP_MISTAKES } from "@/features/grammar/levels";
import { cuesOf } from "@/features/gym/cues";
import { isSmallRight, smallGaps } from "@/features/gym/small";
import { soundTrials } from "@/features/labs/trials";
import { adviceFacts, checkAdvice } from "@/features/mock/instructions";
import { PLACES, placeOfType } from "@/features/mock/places";
import { gainsOf, lossesOf, type MarkedAnswer } from "@/features/mock/report";
import { rangeOf } from "@/features/scoring/rules";
import { TYPE_NAMES } from "@/features/tests/labels";
import { DECKS, readSet, setId, SETS } from "@/features/words/decks";

const APP = join(__dirname, "../src/app/(app)");
/** Whether an address leads to a page: /practice/mcq is /practice/[type]. */
function isPage(href: string): boolean {
  let at = APP;
  for (const piece of href.split(/[?#]/)[0]!.split("/").filter(Boolean)) {
    const next = existsSync(join(at, piece)) ? piece : readdirSync(at).find((name) => /^\[\w+\]$/.test(name));
    if (!next) return false;
    at = join(at, next);
  }
  return existsSync(join(at, "page.tsx"));
}

describe("links", () => {
  it("lead to pages that exist", () => {
    const guide = [READING, LISTENING, SPEAKING].flatMap((one) => one.steps.flatMap((step) => step.work.map((work) => work.href)));
    for (const href of [...guide, ...Object.values(PLACES).map((place) => place.href), ...MENU.map((place) => place.href)]) {
      expect(isPage(href), href).toBe(true);
    }
  });
  it("name lessons that exist", () => {
    const ids = new Set(LESSONS.map((lesson) => lesson.id));
    const named = [READING, LISTENING, SPEAKING].flatMap((one) => one.steps.flatMap((step) => step.work.map((work) => /^\/lessons\/([\w-]+)$/.exec(work.href)?.[1]))).filter(Boolean);
    for (const id of [...named, ...TOP_MISTAKES.flatMap((one) => one.lessons)]) expect(ids.has(id!), id).toBe(true);
  });
});

describe("grammar levels", () => {
  const grammar = LESSONS.filter((lesson) => lesson.kind === "grammar");
  it("hold every grammar lesson once", () => {
    const all = LEVELS.flatMap((level) => level.lessons);
    expect(all).toHaveLength(96);
    expect(new Set(all)).toEqual(new Set(grammar.map((lesson) => lesson.id)));
  });
  it("have enough questions to choose from for a check", () => {
    const check = buildCheck(grammar.map((lesson) => ({ id: lesson.id, exercises: lesson.exercises })), 3);
    for (const level of check) expect(level.questions.length, level.id).toBe(8);
  });
  it("go up after a good level, down after a bad one, and stop between the two", () => {
    expect(afterLevel(FIRST_LEVEL, 7, 8, new Map())).toEqual({ next: FIRST_LEVEL + 1 });
    expect(afterLevel(FIRST_LEVEL, 2, 8, new Map())).toEqual({ next: FIRST_LEVEL - 1 });
    expect(afterLevel(FIRST_LEVEL + 1, 2, 8, new Map([[FIRST_LEVEL, true]]))).toEqual({ level: FIRST_LEVEL });
    expect(afterLevel(0, 0, 8, new Map([[1, false]]))).toEqual({ level: -1 });
    expect(afterLevel(5, 8, 8, new Map([[4, true]]))).toEqual({ level: 5 });
  });
});

describe("words outside the plan", () => {
  it("are 27 decks with three sets of twenty", () => {
    expect(DAY_WORDS).toHaveLength(1440);
    expect(DECK_WORDS).toHaveLength(1620);
    const sets = Map.groupBy(DECK_WORDS, (word) => word.setId);
    expect(sets.size).toBe(DECKS.length * SETS.length);
    for (const [id, words] of sets) {
      expect(words, id!).toHaveLength(20);
      expect(readSet(id!), id!).not.toBeNull();
    }
    expect(setId(DECKS[0]!.id, 1)).toBe([...sets.keys()][0]);
    expect(readSet("nothing-1")).toBeNull();
  });
  it("are not in the plan as well", () => {
    const plan = new Set(DAY_WORDS.map((word) => `${word.en} ${word.pos}`));
    expect(DECK_WORDS.filter((word) => plan.has(`${word.en} ${word.pos}`))).toEqual([]);
  });
});

describe("listening exercises", () => {
  it("leave every small word in its place", () => {
    for (const item of DICTATION.flatMap((set) => set.items)) {
      const pieces = smallGaps(item.say, 11);
      const back = pieces.map((piece) => ("text" in piece ? piece.text : piece.answer + piece.after)).join(" ");
      expect(back.toLowerCase().replaceAll("’", "'")).toBe(item.say.toLowerCase().replaceAll("’", "'"));
      expect(pieces.filter((piece) => "answer" in piece).length).toBeLessThanOrEqual(4);
    }
    expect(isSmallRight("it's", " It’s ")).toBe(true);
    expect(isSmallRight("of", "off")).toBe(false);
  });
  it("say every answer of a trap, the one that stays and those that go", () => {
    for (const set of TRAPS) {
      for (const talk of set.talks) {
        const options = [talk.stays, ...talk.out.map((one) => one.text)];
        expect(new Set(options).size, talk.question).toBe(3);
        expect(talk.lines.length).toBeGreaterThan(1);
      }
    }
  });
  it("play each word of a pair in two voices", () => {
    const trials = soundTrials([["ship", "sheep"], ["bit", "beat"], ["fill", "feel"]]);
    expect(trials).toHaveLength(12);
    for (const word of ["ship", "beat"]) expect(new Set(trials.filter((one) => one.word === word).map((one) => one.voice)).size).toBe(2);
  });
});

describe("reading exercises", () => {
  it("prove each statement with a sentence of the text", () => {
    for (const text of PROOFS) {
      expect(text.statements, text.id).toHaveLength(6);
      for (const one of text.statements) expect(text.sentences[one.at], one.text).toBeTruthy();
      expect(new Set(text.statements.map((one) => one.verdict)).size, text.id).toBe(3);
    }
  });
  it("ask for names and numbers that are in the text once", () => {
    for (const text of SPEED_TEXTS) {
      const cues = cuesOf(text.paragraphs, 5, 8);
      expect(cues.length, text.id).toBe(8);
      for (const cue of cues) expect(text.paragraphs.join("\n").split(cue.text).length, cue.text).toBe(2);
    }
  });
  it("take their subjects and verbs from the sentence", () => {
    for (const { sentence, questions } of LONG_SENTENCES) {
      expect(questions).toHaveLength(3);
      for (const question of questions) expect(new Set(question.options).size, sentence).toBe(3);
      for (const word of questions.slice(0, 2).flatMap((question) => question.options[0].toLowerCase().split(" "))) expect(sentence.toLowerCase(), word).toContain(word);
    }
    for (const one of SAME) expect(one.options).toContain(one.accepted[0]);
  });
});

describe("speaking exercises", () => {
  it("describe a word without it and without the forbidden ones", () => {
    for (const { word, not, model } of DESCRIBE) {
      const said = model.toLowerCase();
      for (const one of [word, ...not]) expect(new RegExp(`\\b${one}(s|es|ed|ing)?\\b`).test(said), `${word}: ${one}`).toBe(false);
    }
  });
  it("measure silence, speech and the start", () => {
    const quiet = (seconds: number) => Array<number>(seconds * 20).fill(0.001);
    const talk = (seconds: number) => Array<number>(seconds * 20).fill(0.2);
    expect(voiceIn([...quiet(2), ...talk(3), ...quiet(1.5), ...talk(2), ...quiet(0.25), ...talk(1), ...quiet(3)], 20)).toEqual({ pauses: 1, longest: 1.5, spoken: 6.25, start: 2, end: 3 });
    expect(voiceIn(quiet(5), 20)).toEqual({ pauses: 0, longest: 0, spoken: 0, start: 0, end: 0 });
  });
});

describe("the report of a mock", () => {
  const answer = (over: Partial<MarkedAnswer> = {}): MarkedAnswer => ({ skill: "reading", partNo: 1, type: "tfng", correct: false, reason: "wrong", secondRight: null, cause: null, ...over });
  const times = (count: number, over: Partial<MarkedAnswer>) => Array.from({ length: count }, () => answer(over));

  it("puts every lost mark in one place", () => {
    const answers = [answer({ correct: true, reason: null }), ...times(2, { reason: "spelling", secondRight: true }), ...times(3, { secondRight: true }), answer({ reason: "blank" }), answer({ secondRight: false })];
    expect(lossesOf(answers)).toEqual({ total: 7, careless: 2, blank: 1, knew: 3, rest: 1 });
  });
  it("names what brings the most first, with not more than two from one skill", () => {
    const gains = gainsOf(
      [...times(6, { type: "headings" }), ...times(4, { type: "tfng" }), ...times(3, { type: "mcq" }), ...times(2, { skill: "listening", type: "map" })],
      [{ skill: "writing", part: 2, criteria: [{ key: "grammar", band: 5 }, { key: "task", band: 8 }] }],
      8,
    );
    expect(gains.map((gain) => gain.place)).toEqual(["drill_headings", "drill_tfng", "slips", "drill_map"]);
  });
  it("has a place for every kind of question in the exam", () => {
    for (const type of Object.keys(TYPE_NAMES)) if (type !== "language") expect(PLACES[placeOfType(type)?.key ?? ""], type).toBeDefined();
  });
  it("tells the AI only what was counted", () => {
    const facts = adviceFacts({ target: 8, overall: null, papers: [{ name: "Reading", result: "30 of 40 right, band 7" }], answers: times(3, { cause: "time" }), judged: [], gains: [], minutes: [] });
    expect(facts).toContain("Reading, 3 marks lost: 0 by spelling");
    expect(facts).toContain('"I ran out of time": 3 times');
    expect(facts).toContain("Overall: not known yet");
  });
  it("refuses advice that leads nowhere, or is not in Bangla", () => {
    const one = (place: string) => ({ place, title_en: "a", title_bn: "ক", why_en: "a", why_bn: "ক", how_en: "a", how_bn: "ক" });
    const advice = (...places: string[]) => ({ summary_en: "a", summary_bn: "ক", keep_en: "a", keep_bn: "ক", first: places.map(one) });
    expect(checkAdvice(advice("laps", "prove", "traps"))).toBeNull();
    expect(checkAdvice(advice("laps", "laps", "traps"))).toMatch(/once/);
    expect(checkAdvice(advice("laps", "magic", "traps"))).toMatch(/magic/);
    expect(checkAdvice({ ...advice("laps", "prove", "traps"), summary_bn: "only English" })).toMatch(/Bangla/);
  });
  it("gives an AI band more room above 7", () => {
    expect([rangeOf(6), rangeOf(7.5), rangeOf(8.5)]).toEqual([[5.5, 6.5], [7, 8.5], [8, 9]]);
  });
});
