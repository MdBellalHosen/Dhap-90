import type { QuestionType } from "./types";

/*
 * Marks Listening and Reading answers without AI, by the rules printed at the
 * front of the practice books: spelling counts, capital letters do not, British
 * and American spelling are both right, and so are the usual ways of writing
 * numbers, dates and units.
 */

const ONES: Record<string, number> = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17,
  eighteen: 18, nineteen: 19,
};
const TENS: Record<string, number> = {
  twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
};
const ORDINALS: Record<string, number> = {
  first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10,
  eleventh: 11, twelfth: 12, thirteenth: 13, fourteenth: 14, fifteenth: 15, sixteenth: 16, seventeenth: 17,
  eighteenth: 18, nineteenth: 19, twentieth: 20, thirtieth: 30,
};

/** Every word on the right is turned into the word on the left before comparing. */
const SAME_WORD: Record<string, string> = Object.fromEntries(
  (
    [
      // British spelling, American spelling
      ["colour", "color"], ["colours", "colors"], ["favourite", "favorite"], ["flavour", "flavor"],
      ["harbour", "harbor"], ["labour", "labor"], ["neighbour", "neighbor"], ["neighbours", "neighbors"],
      ["neighbourhood", "neighborhood"], ["behaviour", "behavior"], ["humour", "humor"], ["honour", "honor"],
      ["centre", "center"], ["centres", "centers"], ["theatre", "theater"], ["theatres", "theaters"],
      ["fibre", "fiber"], ["grey", "gray"], ["tyre", "tire"], ["tyres", "tires"], ["cheque", "check"],
      ["programme", "program"], ["programmes", "programs"], ["catalogue", "catalog"], ["dialogue", "dialog"],
      ["travelling", "traveling"], ["traveller", "traveler"], ["travellers", "travelers"],
      ["jewellery", "jewelry"], ["aluminium", "aluminum"], ["mould", "mold"], ["plough", "plow"],
      ["storey", "story"], ["storeys", "stories"], ["organise", "organize"], ["organised", "organized"],
      ["organisation", "organization"], ["organisations", "organizations"], ["recognise", "recognize"],
      ["analyse", "analyze"], ["defence", "defense"], ["licence", "license"], ["practise", "practice"],
      ["enrolment", "enrollment"], ["skilful", "skillful"], ["moustache", "mustache"], ["pyjamas", "pajamas"],
      // the unit, and the ways it is written
      ["km", "kilometre", "kilometres", "kilometer", "kilometers", "kms"],
      ["cm", "centimetre", "centimetres", "centimeter", "centimeters", "cms"],
      ["mm", "millimetre", "millimetres", "millimeter", "millimeters"],
      ["m", "metre", "metres", "meter", "meters"],
      ["kg", "kilogram", "kilograms", "kilo", "kilos", "kgs"],
      ["g", "gram", "grams"], ["l", "litre", "litres", "liter", "liters"],
      ["min", "minute", "minutes", "mins"], ["hr", "hour", "hours", "hrs"],
      // months and days, where the short form cannot be another word
      ["january", "jan"], ["february", "feb"], ["march", "mar"], ["april", "apr"], ["august", "aug"],
      ["september", "sep", "sept"], ["october", "oct"], ["november", "nov"], ["december", "dec"],
      ["monday", "mon"], ["tuesday", "tue", "tues"], ["wednesday", "weds"],
      ["thursday", "thu", "thur", "thurs"], ["friday", "fri"],
    ] as [string, ...string[]][]
  ).flatMap(([main, ...others]) => others.map((other) => [other, main])),
);

/** "eighty four" becomes "84", "sixteenth" becomes "16". Other words stay. */
function numbersToDigits(words: string[]): string[] {
  const out: string[] = [];
  for (let i = 0; i < words.length; ) {
    let value: number | null = null;
    let used = 0;
    const word = words[i]!;
    const next = words[i + 1] ?? "";
    if (word in TENS) {
      value = TENS[word]!;
      used = 1;
      if (next in ONES && ONES[next]! > 0 && ONES[next]! < 10) {
        value += ONES[next]!;
        used = 2;
      } else if (next in ORDINALS && ORDINALS[next]! < 10) {
        value += ORDINALS[next]!;
        used = 2;
      }
    } else if (word in ONES) {
      value = ONES[word]!;
      used = 1;
    } else if (word in ORDINALS) {
      value = ORDINALS[word]!;
      used = 1;
    }
    if (value !== null && value < 10 && words[i + used] === "hundred") {
      value *= 100;
      used += 1;
      const rest = numbersToDigits(words.slice(i + used).filter((w, j) => !(j === 0 && w === "and")));
      const tail = rest[0] && /^\d{1,2}$/.test(rest[0]) ? Number(rest[0]) : 0;
      if (tail > 0) return [...out, String(value + tail), ...rest.slice(1)];
    }
    if (value === null) {
      out.push(word);
      i += 1;
    } else {
      out.push(String(value));
      i += used;
    }
  }
  return out;
}

function clean(answer: string): string {
  return answer
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u2018\u2019\u02bc`]/g, "'")
    .replace(/[\u2010-\u2015]/g, "-")
    .replace(/[£$€৳]/g, " ")
    .replace(/(\d),(?=\d{3}\b)/g, "$1")
    // 9:10 and 9.10 are the same time
    .replace(/(\d):(?=\d)/g, "$1.")
    .replace(/[.,;:!?"']+(?=\s|$)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Two answers that mean the same thing give the same text here. */
export function canonical(answer: string): string {
  const text = clean(answer);
  // A phone number, in any grouping
  if (/^[\d\s-]{6,}$/.test(text)) return text.replace(/\D/g, "");
  const words = text
    .replace(/(\d)(km|cm|mm|kg|m|g|l)\b/g, "$1 $2")
    .replace(/\b(\d+)(st|nd|rd|th)\b/g, "$1")
    .split(/[\s-]+/)
    .filter(Boolean);
  return numbersToDigits(words)
    .map((word) => SAME_WORD[word] ?? word)
    .join(" ");
}

/** "(gate) key" stands for both "gate key" and "key". */
export function variants(accepted: string): string[] {
  const match = /\(([^)]*)\)/.exec(accepted);
  if (!match) return [accepted.replace(/\s+/g, " ").trim()];
  const before = accepted.slice(0, match.index);
  const after = accepted.slice(match.index + match[0].length);
  return [...variants(`${before}${match[1]}${after}`), ...variants(`${before} ${after}`)];
}

/** Words as the exam counts them: a hyphenated word is one, a number is not a word. */
export function countWords(answer: string): { words: number; numbers: number } {
  const parts = clean(answer).split(" ").filter(Boolean);
  const numbers = parts.filter((part) => /^\d[\d.:/,-]*(st|nd|rd|th)?$/.test(part)).length;
  return { words: parts.length - numbers, numbers };
}

/** Number of single-letter changes between two words, stopping at 3. */
function distance(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3;
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  let before: number[] = [];
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      const change = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(row[j]! + 1, current[j - 1]! + 1, row[j - 1]! + change);
      // two neighbouring letters swapped, as in "recieve"
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        current[j] = Math.min(current[j]!, before[j - 2]! + 1);
      }
    }
    before = row;
    row = current;
  }
  return Math.min(row[b.length]!, 3);
}

/** Close enough to be the same word badly spelt. Short words need the same letters: "ikn", but not "inn", for "ink". */
function isMisspelling(given: string, answer: string): boolean {
  if (answer.length < 4) return [...given].sort().join("") === [...answer].sort().join("");
  return distance(given, answer) <= (answer.length < 7 ? 1 : 2);
}

function isPluralPair(a: string, b: string): boolean {
  const [short, long] = a.length < b.length ? [a, b] : [b, a];
  return (
    long === `${short}s` ||
    long === `${short}es` ||
    (short.endsWith("y") && long === `${short.slice(0, -1)}ies`)
  );
}

export type Reason = "blank" | "spelling" | "plural" | "too_long" | "wrong";
export type Mark = { correct: boolean; reason: Reason | null };

const RIGHT: Mark = { correct: true, reason: null };
const wrong = (reason: Reason): Mark => ({ correct: false, reason });

const WRITTEN = new Set<QuestionType>([
  "notes",
  "form",
  "table",
  "flow_chart",
  "summary",
  "sentence",
  "diagram",
  "short_answer",
]);

/** True when the learner writes a word, false when they choose a letter. */
export function isWritten(type: QuestionType): boolean {
  return WRITTEN.has(type);
}

export function markWritten(value: string, accepted: string[]): Mark {
  const given = canonical(value);
  if (!given) return wrong("blank");

  const right = accepted.flatMap(variants).map(canonical);
  if (right.includes(given)) return RIGHT;

  const words = right.filter((answer) => /[a-z]/.test(answer));
  if (words.some((answer) => isPluralPair(given, answer))) return wrong("plural");
  if (right.some((answer) => ` ${given} `.includes(` ${answer} `))) return wrong("too_long");
  if (words.some((answer) => isMisspelling(given, answer))) {
    return wrong("spelling");
  }
  return wrong("wrong");
}

export function markChoice(value: string, accepted: string[]): Mark {
  const given = value.trim().toLowerCase();
  if (!given) return wrong("blank");
  return accepted.some((answer) => answer.toLowerCase() === given) ? RIGHT : wrong("wrong");
}

export type MarkableGroup = {
  type: QuestionType;
  questions: { number: number; accepted: string[] }[];
};

/** Responses are kept by question number. */
export type Responses = Record<string, string>;

export function markGroup(group: MarkableGroup, responses: Responses): Map<number, Mark & { value: string }> {
  const marks = new Map<number, Mark & { value: string }>();
  const valueOf = (number: number) => responses[number]?.trim() ?? "";

  if (group.type === "mcq_multi") {
    // "Choose TWO": order does not matter. A wrong letter goes to the question
    // whose right letter was missed, so the explanation beside it is the useful one.
    const given = [...new Set(group.questions.map((question) => valueOf(question.number).toUpperCase()))].filter(Boolean);
    const right = new Set(group.questions.flatMap((question) => question.accepted));
    const wrongLetters = given.filter((letter) => !right.has(letter));
    for (const question of group.questions) {
      const found = given.find((letter) => question.accepted.includes(letter));
      const value = found ?? wrongLetters.shift() ?? "";
      marks.set(question.number, { value, ...(found ? RIGHT : wrong(value ? "wrong" : "blank")) });
    }
    return marks;
  }

  for (const question of group.questions) {
    const value = valueOf(question.number);
    const mark = isWritten(group.type) ? markWritten(value, question.accepted) : markChoice(value, question.accepted);
    marks.set(question.number, { value, ...mark });
  }
  return marks;
}
