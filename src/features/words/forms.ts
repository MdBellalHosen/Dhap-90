/* Finds a word inside a sentence, in whatever form it takes there. */

const IRREGULAR: Record<string, string[]> = {
  arise: ["arose", "arisen"],
  beat: ["beaten"],
  begin: ["began", "begun"],
  bind: ["bound"],
  breed: ["bred"],
  feed: ["fed"],
  flee: ["fled"],
  forbid: ["forbade", "forbidden"],
  foresee: ["foresaw", "foreseen"],
  forgive: ["forgave", "forgiven"],
  freeze: ["froze", "frozen"],
  hear: ["heard"],
  hide: ["hid", "hidden"],
  lay: ["laid"],
  lie: ["lay", "lain"],
  light: ["lit"],
  mislead: ["misled"],
  overtake: ["overtook", "overtaken"],
  overthrow: ["overthrew", "overthrown"],
  rebuild: ["rebuilt"],
  ride: ["rode", "ridden"],
  shake: ["shook", "shaken"],
  shoot: ["shot"],
  shrink: ["shrank", "shrunk"],
  sing: ["sang", "sung"],
  sink: ["sank", "sunk"],
  sleep: ["slept"],
  strike: ["struck"],
  sweep: ["swept"],
  tear: ["tore", "torn"],
  misunderstand: ["misunderstood"],
  understand: ["understood"],
  uphold: ["upheld"],
  wake: ["woke", "woken"],
  be: ["am", "is", "are", "was", "were", "been", "being"],
  become: ["became"],
  break: ["broke", "broken"],
  burn: ["burnt"],
  grind: ["ground"],
  bring: ["brought"],
  build: ["built"],
  buy: ["bought"],
  catch: ["caught"],
  child: ["children"],
  choose: ["chose", "chosen"],
  come: ["came"],
  cut: ["cut"],
  deal: ["dealt"],
  do: ["did", "done", "does"],
  draw: ["drew", "drawn"],
  drive: ["drove", "driven"],
  eat: ["ate", "eaten"],
  fall: ["fell", "fallen"],
  feel: ["felt"],
  fight: ["fought"],
  find: ["found"],
  fly: ["flew", "flown"],
  forget: ["forgot", "forgotten"],
  get: ["got"],
  give: ["gave", "given"],
  go: ["went", "gone", "goes"],
  grow: ["grew", "grown"],
  have: ["had", "has"],
  hold: ["held"],
  keep: ["kept"],
  know: ["knew", "known"],
  lead: ["led"],
  leave: ["left"],
  lend: ["lent"],
  lose: ["lost"],
  make: ["made"],
  mean: ["meant"],
  meet: ["met"],
  overcome: ["overcame"],
  pay: ["paid"],
  rise: ["rose", "risen"],
  run: ["ran"],
  see: ["saw", "seen"],
  seek: ["sought"],
  sell: ["sold"],
  send: ["sent"],
  set: ["set"],
  speak: ["spoke", "spoken"],
  spend: ["spent"],
  spread: ["spread"],
  stand: ["stood"],
  steal: ["stole", "stolen"],
  swim: ["swam", "swum"],
  take: ["took", "taken"],
  teach: ["taught"],
  tell: ["told"],
  think: ["thought"],
  throw: ["threw", "thrown"],
  undergo: ["underwent", "undergone"],
  undertake: ["undertook", "undertaken"],
  wear: ["wore", "worn"],
  win: ["won"],
  withdraw: ["withdrew", "withdrawn"],
  write: ["wrote", "written"],
  man: ["men"],
  woman: ["women"],
  person: ["people"],
  foot: ["feet"],
  tooth: ["teeth"],
  life: ["lives"],
  half: ["halves"],
  leaf: ["leaves"],
  thief: ["thieves"],
  shelf: ["shelves"],
  crisis: ["crises"],
  analysis: ["analyses"],
  basis: ["bases"],
  hypothesis: ["hypotheses"],
  criterion: ["criteria"],
  phenomenon: ["phenomena"],
  good: ["better", "best"],
  bad: ["worse", "worst"],
};

const VOWEL = /[aeiou]/;

/** Every form of one word: work, works, worked, working. */
export function formsOf(word: string): string[] {
  const w = word.toLowerCase();
  const forms = new Set([w, `${w}s`, `${w}es`, `${w}ed`, `${w}ing`, `${w}er`, `${w}est`, `${w}'s`, ...(IRREGULAR[w] ?? [])]);
  if (w.endsWith("e")) for (const end of ["d", "r", "st"]) forms.add(w + end);
  if (w.endsWith("e")) forms.add(`${w.slice(0, -1)}ing`);
  if (w.endsWith("ie")) forms.add(`${w.slice(0, -2)}ying`);
  if (w.endsWith("y") && !VOWEL.test(w.at(-2) ?? "a")) for (const end of ["ies", "ied", "ier", "iest"]) forms.add(w.slice(0, -1) + end);
  // stop, stopped, stopping
  const last = w.at(-1) ?? "";
  if (/[bdglmnprt]/.test(last) && VOWEL.test(w.at(-2) ?? "") && !VOWEL.test(w.at(-3) ?? "a")) {
    for (const end of ["ed", "ing", "er", "est"]) forms.add(w + last + end);
  }
  return [...forms];
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Where the word stands in the sentence, or null. "look after" also finds "looked after". */
export function findWord(sentence: string, word: string): { start: number; end: number } | null {
  const [first = "", ...rest] = word.split(" ");
  const tail = rest.map((part) => ` ${escape(part)}(?:s|es)?`).join("");
  const forms = formsOf(first)
    .sort((a, b) => b.length - a.length)
    .map(escape)
    .join("|");
  const match = new RegExp(`(?<![\\w'-])(?:${forms})${tail}(?![\\w-])`, "i").exec(sentence);
  return match ? { start: match.index, end: match.index + match[0].length } : null;
}
