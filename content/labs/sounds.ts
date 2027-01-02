import type { SoundSet, StressWord } from "@/features/labs/types";

import { t } from "../helpers";

/*
 * Sounds that often cause trouble for Bangla speakers. Studies of Bangla speakers report f, v, z and th, long and
 * short vowels, and an extra vowel before s + another consonant. The pair s and sh follows common teaching practice.
 */

export const SOUNDS: SoundSet[] = [
  {
    id: "f-p",
    title: t("f and p", "f আর p"),
    how: [
      { sound: "f", text: t("Put your top teeth on your lower lip and blow. The air never stops, so you can hold it: ffff.", "ওপরের দাঁত নিচের ঠোঁটে রেখে ফুঁ দিন। বাতাস থামে না, টেনে রাখা যায়: ffff।") },
      { sound: "p", text: t("Close both lips, then open them with a small burst of air. Hold a paper in front of your mouth: it has to move.", "দুই ঠোঁট বন্ধ করে একটু বাতাসসহ খুলুন। মুখের সামনে কাগজ ধরলে সেটা নড়বে।") },
    ],
    pairs: [["fan", "pan"], ["fast", "past"], ["coffee", "copy"], ["leaf", "leap"], ["few", "pew"], ["full", "pull"], ["laugh", "lap"], ["feel", "peel"]],
  },
  {
    id: "v-b",
    title: t("v and b", "v আর b"),
    how: [
      { sound: "v", text: t("The same place as f, top teeth on the lower lip, but your voice is on. Feel your throat shake: vvvv.", "f-এর মতোই, ওপরের দাঁত নিচের ঠোঁটে, কিন্তু গলা কাঁপবে: vvvv।") },
      { sound: "b", text: t("Both lips close. The sound cannot be held.", "দুই ঠোঁট বন্ধ হয়। এই শব্দ টেনে রাখা যায় না।") },
    ],
    pairs: [["vest", "best"], ["vote", "boat"], ["very", "berry"], ["van", "ban"], ["vet", "bet"], ["curve", "curb"], ["marvel", "marble"], ["vat", "bat"]],
  },
  {
    id: "z-j",
    title: t("z and j", "z আর j"),
    how: [
      { sound: "z", text: t("Say sss, then turn your voice on. The tongue does not touch the top of the mouth: zzzz.", "sss বলুন, তারপর গলা কাঁপান। জিভ তালু ছোঁয় না: zzzz।") },
      { sound: "j", text: t("The tongue touches the top of the mouth first, then lets go: judge.", "জিভ আগে তালু ছোঁয়, তারপর ছাড়ে: judge।") },
    ],
    pairs: [["zest", "jest"], ["zealous", "jealous"], ["raise", "rage"], ["buzz", "budge"], ["pays", "page"], ["ways", "wage"], ["stays", "stage"], ["zoos", "juice"]],
  },
  {
    id: "th-t",
    title: t("th and t", "th আর t"),
    how: [
      { sound: "th", text: t("Put the tip of your tongue between your teeth and blow. You should see your tongue in a mirror: think.", "জিভের ডগা দুই দাঁতের মাঝে রেখে ফুঁ দিন। আয়নায় জিভ দেখা যাবে: think।") },
      { sound: "t", text: t("The tongue stays behind the teeth and the air stops for a moment: tin.", "জিভ দাঁতের পেছনে থাকে, বাতাস একটু থামে: tin।") },
    ],
    pairs: [["thin", "tin"], ["three", "tree"], ["thank", "tank"], ["thought", "taught"], ["both", "boat"], ["tenth", "tent"], ["thick", "tick"], ["theme", "team"]],
  },
  {
    id: "th-d",
    title: t("th in they, and d", "they-র th, আর d"),
    how: [
      { sound: "th", text: t("The tongue is between the teeth again, and your voice is on: they, this, mother.", "জিভ আবার দুই দাঁতের মাঝে, তবে গলা কাঁপে: they, this, mother।") },
      { sound: "d", text: t("The tongue is behind the teeth and the sound stops at once: day.", "জিভ দাঁতের পেছনে, শব্দ সাথে সাথে থামে: day।") },
    ],
    pairs: [["they", "day"], ["then", "den"], ["those", "doze"], ["breathe", "breed"], ["there", "dare"], ["worthy", "wordy"], ["though", "dough"], ["loathe", "load"]],
  },
  {
    id: "s-sh",
    title: t("s and sh", "s আর sh"),
    how: [
      { sound: "s", text: t("The lips are flat, as in a small smile. The sound is thin: see.", "ঠোঁট চ্যাপ্টা, হালকা হাসির মতো। শব্দটা সরু: see।") },
      { sound: "sh", text: t("Push the lips forward, as if you want silence in a room: she.", "ঠোঁট সামনে গোল করুন, যেন কাউকে চুপ করতে বলছেন: she।") },
    ],
    pairs: [["see", "she"], ["sip", "ship"], ["seat", "sheet"], ["save", "shave"], ["sort", "short"], ["same", "shame"], ["mass", "mash"], ["sign", "shine"]],
  },
  {
    id: "ee-i",
    title: t("long ee and short i", "লম্বা ee আর ছোট i"),
    how: [
      { sound: "ee", text: t("Smile and hold it: sheep, leave. The lips are wide and tight.", "হাসির মতো ঠোঁট টেনে ধরে রাখুন: sheep, leave।") },
      { sound: "i", text: t("Short and relaxed, the mouth a little more open: ship, live. It is not a shorter ee.", "ছোট আর ঢিলা, মুখ একটু বেশি খোলা: ship, live। এটা ছোট করা ee নয়।") },
    ],
    pairs: [["leave", "live"], ["seat", "sit"], ["reach", "rich"], ["sleep", "slip"], ["feel", "fill"], ["sheep", "ship"], ["heat", "hit"], ["steal", "still"]],
  },
  {
    id: "oo-u",
    title: t("long oo and short u", "লম্বা oo আর ছোট u"),
    how: [
      { sound: "oo", text: t("Lips round and forward, and hold: pool, food.", "ঠোঁট গোল করে সামনে, টেনে ধরুন: pool, food।") },
      { sound: "u", text: t("Short, the lips almost relaxed: pull, good.", "ছোট, ঠোঁট প্রায় ঢিলা: pull, good।") },
    ],
    pairs: [["pool", "pull"], ["fool", "full"], ["Luke", "look"], ["suit", "soot"], ["cooed", "could"], ["shooed", "should"]],
  },
  {
    id: "ar-u",
    title: t("heart and hut", "heart আর hut"),
    how: [
      { sound: "ar", text: t("Open wide and hold, as for the doctor: heart, car.", "ডাক্তারকে গলা দেখানোর মতো বড় হাঁ, টেনে: heart, car।") },
      { sound: "u", text: t("Short, the mouth half open: hut, cup.", "ছোট, মুখ আধখোলা: hut, cup।") },
    ],
    pairs: [["heart", "hut"], ["barn", "bun"], ["cart", "cut"], ["calm", "come"], ["march", "much"], ["dark", "duck"], ["last", "lust"], ["park", "puck"]],
  },
  {
    id: "ay-e",
    title: t("late and let", "late আর let"),
    how: [
      { sound: "ay", text: t("Two sounds in one: start with e and slide to i: late, paper.", "দুটো শব্দ মিলে একটা: e থেকে i-তে গড়িয়ে যান: late, paper।") },
      { sound: "e", text: t("One short sound, no slide: let, pepper.", "একটাই ছোট শব্দ, গড়ায় না: let, pepper।") },
    ],
    pairs: [["late", "let"], ["paper", "pepper"], ["sale", "sell"], ["wait", "wet"], ["taste", "test"], ["age", "edge"], ["pain", "pen"], ["main", "men"]],
  },
  {
    id: "oh-aw",
    title: t("coat and caught", "coat আর caught"),
    how: [
      { sound: "oh", text: t("The lips move from half open to round: coat, go, make the end of the sound rounder.", "ঠোঁট আধখোলা থেকে গোল হয়: coat, go। শেষটা বেশি গোল।") },
      { sound: "aw", text: t("The lips stay still and the sound is long: caught, law.", "ঠোঁট নড়ে না, শব্দ লম্বা: caught, law।") },
    ],
    pairs: [["coat", "caught"], ["low", "law"], ["boat", "bought"], ["so", "saw"], ["woke", "walk"], ["hole", "hall"], ["cold", "called"], ["bowl", "ball"]],
  },
  {
    id: "clusters",
    title: t("sport, not “isport”", "sport, “ইস্পোর্ট” নয়"),
    how: [
      { sound: "s + p, t, k", text: t("Begin with a long s and add the rest with nothing before it: ssssport, ssssteam.", "লম্বা s দিয়ে শুরু, আগে কিছু নয়: ssssport, ssssteam।") },
      { sound: "two together", text: t("In blow and drive, go straight from the first letter to the second. No vowel between them.", "Blow আর drive-এ প্রথম অক্ষর থেকে সোজা দ্বিতীয়টায়। মাঝে স্বর নেই।") },
    ],
    pairs: [["sport", "support"], ["state", "estate"], ["steam", "esteem"], ["blow", "below"], ["drive", "derive"], ["prayed", "parade"], ["sleep", "asleep"], ["scape", "escape"]],
  },
  {
    id: "ch-s",
    title: t("ch and s", "ch আর s"),
    how: [
      { sound: "ch", text: t("The tongue stops the air first and then lets it go: chip, match.", "জিভ আগে বাতাস আটকায়, তারপর ছাড়ে: chip, match।") },
      { sound: "s", text: t("The air never stops: sip, mass.", "বাতাস থামে না: sip, mass।") },
    ],
    pairs: [["chip", "sip"], ["match", "mass"], ["cheat", "seat"], ["chew", "sue"], ["chin", "sin"], ["chop", "sop"], ["chain", "sane"], ["leech", "lease"]],
  },
  {
    id: "v-w",
    title: t("v and w", "v আর w"),
    how: [
      { sound: "v", text: t("Top teeth on the lower lip, voice on: vest.", "ওপরের দাঁত নিচের ঠোঁটে, গলা কাঁপে: vest।") },
      { sound: "w", text: t("No teeth. Make the lips small and round, as for a kiss, then open: west.", "দাঁত লাগে না। ঠোঁট ছোট করে গোল, তারপর খুলুন: west।") },
    ],
    pairs: [["vest", "west"], ["vine", "wine"], ["vet", "wet"], ["veil", "whale"], ["verse", "worse"], ["vow", "wow"], ["very", "wary"], ["viper", "wiper"]],
  },
];

const stress = (lines: string): StressWord[] =>
  lines
    .trim()
    .split("\n")
    .map((line) => {
      const [word, parts, bn] = line.split("|").map((part) => part.trim()) as [string, string, string];
      const list = parts.split(" ");
      const strong = list.findIndex((part) => part === part.toUpperCase());
      if (!bn || strong < 0) throw new Error(`Write it as word | parts with one in capitals | bangla: ${line}`);
      return { word, parts: list.map((part) => part.toLowerCase()), strong, bn };
    });

/** In English one part of a word is longer, louder and higher. In Bangla it is usually the first; here it moves. */
export const STRESS: StressWord[] = stress(`
photograph|PHO to graph|ছবি
photographer|pho TO gra pher|ছবি তোলেন যিনি
photographic|pho to GRA phic|ছবি সংক্রান্ত
economy|e CO no my|অর্থনীতি
economic|e co NO mic|অর্থনৈতিক
develop|de VE lop|গড়ে তোলা
comfortable|COMFOR ta ble|আরামদায়ক
vegetable|VEGE ta ble|সবজি
hotel|ho TEL|hotel
advertisement|ad VER tise ment|বিজ্ঞাপন
education|e du CA tion|শিক্ষা
environment|en VI ron ment|পরিবেশ
politics|PO li tics|রাজনীতি
political|po LI ti cal|রাজনৈতিক
university|u ni VER si ty|বিশ্ববিদ্যালয়
technology|tech NO lo gy|প্রযুক্তি`);
