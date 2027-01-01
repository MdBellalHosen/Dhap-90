import type { SoundSet, StressWord } from "@/features/labs/types";

import { t } from "../helpers";

/* Sounds that often cause trouble for Bangla speakers. The choice follows common teaching practice, not a study. */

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
