import type { Text } from "@/lib/i18n";

/* The places in the app. Five tabs on a phone; on a wide screen everything stands in groups at the side. */

export type MenuItem = { href: string; text: Text; icon: string };
export type Place = MenuItem & { about: Text };
export type Group = { key: string; name: Text; items: Place[] };

const TODAY: MenuItem = { href: "/", text: { en: "Today", bn: "আজ" }, icon: "M5 4h14M5 9h14M5 14h9M5 19h6" };
const WORDS: MenuItem = {
  href: "/words",
  text: { en: "Words", bn: "শব্দ" },
  icon: "M4 18l4.5-12L13 18M5.5 14h6M15.5 12.5a3 3 0 0 1 5 1.5v4M20.5 15h-3a1.75 1.75 0 0 0 0 3.5c1.7 0 3-1 3-2.5",
};
const MOCK: MenuItem = {
  href: "/mock",
  text: { en: "Mock Test", bn: "Mock Test" },
  icon: "M12 7a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM12 10.5V14l2.5 1.5M9.5 3h5M12 3v4",
};

/** The bottom of a phone. */
export const TABS: MenuItem[] = [
  TODAY,
  { href: "/skills", text: { en: "Skills", bn: "Skill" }, icon: "M12 3l3 3-3 3-3-3zM6 9l3 3-3 3-3-3zM18 9l3 3-3 3-3-3zM12 15l3 3-3 3-3-3z" },
  WORDS,
  { ...MOCK, text: { en: "Mock", bn: "Mock" } },
  { href: "/more", text: { en: "More", bn: "আরও" }, icon: "M5 12h.01M12 12h.01M19 12h.01" },
];

/** The side of a wide screen. On a phone "skills" has its own page, and the rest stands under More. */
export const GROUPS: Group[] = [
  {
    key: "days",
    name: { en: "Your days", bn: "আপনার দিন" },
    items: [
      { ...TODAY, about: { en: "What to do now.", bn: "এখন কী করবেন।" } },
      {
        href: "/plan",
        text: { en: "Plan", bn: "Plan" },
        icon: "M4 5h16v15H4zM4 10h16M9 10v10M15 10v10",
        about: { en: "All 90 days.", bn: "৯০ দিনের সব কাজ।" },
      },
    ],
  },
  {
    key: "skills",
    name: { en: "Skills", bn: "Skill" },
    items: [
      {
        href: "/listening",
        text: { en: "Listening", bn: "Listening" },
        icon: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5.5A1.5 1.5 0 0 1 4 18.5zM20 14h-3v6h1.5a1.5 1.5 0 0 0 1.5-1.5z",
        about: { en: "Rules, exercises and drills for your ears.", bn: "নিয়ম, exercise আর drill, কানের জন্য।" },
      },
      {
        href: "/reading",
        text: { en: "Reading", bn: "Reading" },
        icon: "M5 4h10l4 4v12H5zM15 4v4h4M8.5 12h7M8.5 16h5",
        about: { en: "Rules, how to get better, exercises and drills.", bn: "নিয়ম, কীভাবে ভালো করবেন, exercise আর drill।" },
      },
      {
        href: "/writing",
        text: { en: "Writing", bn: "Writing" },
        icon: "M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19zM13 20h7",
        about: { en: "Essays and reports, with feedback, and your own versions side by side.", bn: "Essay আর report, feedback সহ, আর নিজের version পাশাপাশি।" },
      },
      {
        href: "/speaking",
        text: { en: "Speaking", bn: "Speaking" },
        icon: "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6",
        about: { en: "An examiner who asks, listens and helps.", bn: "প্রশ্ন করেন, শোনেন আর সাহায্য করেন এমন examiner।" },
      },
      {
        href: "/grammar",
        text: { en: "Grammar", bn: "Grammar" },
        icon: "M4 6h9M4 11h6M4 16h4M11 20l2-5 6.5-6.5a1.8 1.8 0 0 1 2.5 2.5L15.5 17.5z",
        about: { en: "All of it, from the first sentence to band 8, in one place.", bn: "প্রথম sentence থেকে band 8 পর্যন্ত সব, এক জায়গায়।" },
      },
      { ...WORDS, about: { en: "More than 3,000 words, with Bangla and sound.", bn: "৩,০০০-এর বেশি শব্দ, বাংলা অর্থ আর উচ্চারণ সহ।" } },
    ],
  },
  {
    key: "tests",
    name: { en: "Tests", bn: "Test" },
    items: [
      { ...MOCK, about: { en: "The real exam from start to end, with your score at once.", bn: "শুরু থেকে শেষ পর্যন্ত আসল পরীক্ষার মতো, score সঙ্গে সঙ্গে।" } },
      {
        href: "/tests",
        text: { en: "All tests", bn: "সব test" },
        icon: "M7 3h10v18H7zM10 8h4M10 12h4M10 16h2",
        about: { en: "Weekly tests, short tests and the level test.", bn: "সাপ্তাহিক test, ছোট test আর level test।" },
      },
      {
        href: "/mistakes",
        text: { en: "Mistakes", bn: "ভুল" },
        icon: "M5 12a7 7 0 1 1 2.5 5.4M5 19v-4h4",
        about: { en: "Every wrong answer, until you have it right.", bn: "প্রতিটা ভুল, ঠিক না হওয়া পর্যন্ত।" },
      },
    ],
  },
  {
    key: "study",
    name: { en: "Study", bn: "পড়া" },
    items: [
      {
        href: "/lessons",
        text: { en: "Lessons", bn: "Lesson" },
        icon: "M4 6c3-1 6-1 8 1 2-2 5-2 8-1v12c-3-1-6-1-8 1-2-2-5-2-8-1zM12 7v12",
        about: { en: "Every lesson of the 90 days, by topic.", bn: "৯০ দিনের সব lesson, বিষয় ধরে।" },
      },
      {
        href: "/practice",
        text: { en: "Practice", bn: "Practice" },
        icon: "M4 6h3M10 6h10M4 12h3M10 12h10M4 18h3M10 18h10",
        about: { en: "Question types, dictation, speed reading, collocations.", bn: "প্রশ্নের ধরন, dictation, দ্রুত পড়া, collocation।" },
      },
    ],
  },
  {
    key: "you",
    name: { en: "You", bn: "আপনি" },
    items: [
      {
        href: "/progress",
        text: { en: "Progress", bn: "অগ্রগতি" },
        icon: "M4 19l5-6 4 3 7-10",
        about: { en: "Your bands, your week, and whether you are ready.", bn: "আপনার band, সপ্তাহের রিপোর্ট, আর পরীক্ষার জন্য তৈরি কিনা।" },
      },
      {
        href: "/bands",
        text: { en: "Bands and target", bn: "Band ও লক্ষ্য" },
        icon: "M3 16h18M5 16v-6M9 16v-3M13 16v-6M17 16v-3",
        about: { en: "What you need in each skill.", bn: "কোন skill-এ কত লাগবে।" },
      },
      {
        href: "/books",
        text: { en: "Book scores", bn: "বইয়ের score" },
        icon: "M5 4h6v16H5zM13 4h6v16h-6",
        about: { en: "Results of tests from your own books.", bn: "নিজের বই থেকে দেওয়া test-এর ফল।" },
      },
    ],
  },
  {
    key: "help",
    name: { en: "Help", bn: "সাহায্য" },
    items: [
      {
        href: "/exam-day",
        text: { en: "Exam day", bn: "পরীক্ষার দিন" },
        icon: "M5 5h14v15H5zM9 3v4M15 3v4M8.5 14l2.5 2.5 4.5-5",
        about: { en: "Booking in Bangladesh, what to take, and the day itself.", bn: "Bangladesh-এ booking, সাথে কী নেবেন, আর দিনটা কেমন যাবে।" },
      },
      {
        href: "/resources",
        text: { en: "Free resources", bn: "বিনামূল্যের উৎস" },
        icon: "M10 14l8-8M12 5h7v7M18 14v5H5V6h5",
        about: { en: "Official practice tests, and other accents to listen to.", bn: "অফিসিয়াল practice test, আর শোনার মতো অন্য accent।" },
      },
    ],
  },
  {
    key: "app",
    name: { en: "The app", bn: "App" },
    items: [
      {
        href: "/ai",
        text: { en: "AI and changes", bn: "AI ও পরিবর্তন" },
        icon: "M12 4v3M12 17v3M4 12h3M17 12h3M8 8h8v8H8z",
        about: { en: "Which services are set up, how much is used, and what the chat changed.", bn: "কোন service বসানো, কতটা ব্যবহার হয়েছে, আর chat কী বদলেছে।" },
      },
      {
        href: "/content",
        text: { en: "Content", bn: "Content" },
        icon: "M4 7h16M4 12h16M4 17h9M17 15v5M14.5 17.5h5",
        about: { en: "What is in the app, what you made, and what you changed.", bn: "App-এ কী আছে, আপনি কী বানিয়েছেন, আর কী বদলেছেন।" },
      },
      {
        href: "/settings",
        text: { en: "Settings", bn: "Settings" },
        icon: "M4 7h9M17 7h3M15 5v4M4 17h3M11 17h9M9 15v4",
        about: { en: "Target, exam, reminder, backup, colours, sign out.", bn: "লক্ষ্য, পরীক্ষা, reminder, backup, রং, sign out।" },
      },
    ],
  },
];

/** Everything on a phone that has no tab of its own. */
export const UNDER_MORE: Group[] = GROUPS.filter((group) => group.key !== "skills").map((group) => ({
  ...group,
  items: group.items.filter((item) => !TABS.some((tab) => tab.href === item.href)),
}));

export const PLACES: Place[] = GROUPS.flatMap((group) => group.items);
