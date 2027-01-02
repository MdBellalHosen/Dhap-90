import type { Text } from "@/lib/i18n";

/* The places in the app. The first four are tabs on a phone; the rest are under More. */

export type MenuItem = { href: string; text: Text; icon: string };

export const TABS: MenuItem[] = [
  { href: "/", text: { en: "Today", bn: "আজ" }, icon: "M5 4h14M5 9h14M5 14h9M5 19h6" },
  { href: "/lessons", text: { en: "Lessons", bn: "Lesson" }, icon: "M4 6c3-1 6-1 8 1 2-2 5-2 8-1v12c-3-1-6-1-8 1-2-2-5-2-8-1zM12 7v12" },
  { href: "/words", text: { en: "Words", bn: "শব্দ" }, icon: "M4 18l4.5-12L13 18M5.5 14h6M15.5 12.5a3 3 0 0 1 5 1.5v4M20.5 15h-3a1.75 1.75 0 0 0 0 3.5c1.7 0 3-1 3-2.5" },
  { href: "/tests", text: { en: "Tests", bn: "Test" }, icon: "M7 3h10v18H7zM10 8h4M10 12h4M10 16h2" },
];

export const MORE: (MenuItem & { about: Text })[] = [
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
    href: "/plan",
    text: { en: "Plan", bn: "Plan" },
    icon: "M4 5h16v15H4zM4 10h16M9 10v10M15 10v10",
    about: { en: "All 90 days.", bn: "৯০ দিনের সব কাজ।" },
  },
  {
    href: "/mistakes",
    text: { en: "Mistakes", bn: "ভুল" },
    icon: "M5 12a7 7 0 1 1 2.5 5.4M5 19v-4h4",
    about: { en: "Every wrong answer, until you have it right.", bn: "প্রতিটা ভুল, ঠিক না হওয়া পর্যন্ত।" },
  },
  {
    href: "/practice",
    text: { en: "Practice", bn: "Practice" },
    icon: "M4 6h3M10 6h10M4 12h3M10 12h10M4 18h3M10 18h10",
    about: { en: "Question types, dictation, speed reading, collocations.", bn: "প্রশ্নের ধরন, dictation, দ্রুত পড়া, collocation।" },
  },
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
];

export const MORE_TAB: MenuItem = {
  href: "/more",
  text: { en: "More", bn: "আরও" },
  icon: "M5 12h.01M12 12h.01M19 12h.01",
};
