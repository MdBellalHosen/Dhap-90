import type { GuideStep, Resource } from "@/features/guide/types";

import { t } from "../helpers";

/*
 * Checked on 2 January 2027 against the pages of ielts.org, the British Council and IDP Bangladesh (see PRD, sources).
 * Fees and rules change: the page says so, and links to the official pages.
 */

export const GUIDE: GuideStep[] = [
  {
    id: "book",
    title: t("Before you book", "Booking-এর আগে"),
    about: t(
      "In Bangladesh the British Council and IDP both hold the test. It is the same test, and both now offer it on a computer. Book on their own websites, not through somebody who promises a band.",
      "Bangladesh-এ British Council আর IDP দুজনেই পরীক্ষা নেয়। পরীক্ষা একই, আর এখন দুজনেই computer-এ নেয়। Booking করুন তাদের নিজের website-এ, band-এর নিশ্চয়তা দেয় এমন কারও মাধ্যমে নয়।",
    ),
    items: [
      { id: "which", text: t("Ask the university or the visa office which test they want: Academic or General Training, and which band.", "University বা visa অফিসকে জিজ্ঞেস করুন কোনটা লাগবে: Academic না General Training, আর কত band।") },
      { id: "passport", text: t("Check your passport: it must still be valid on the day of the test.", "Passport দেখুন: পরীক্ষার দিনও মেয়াদ থাকতে হবে।") },
      { id: "fee", text: t("Look up the fee on the official page. In December 2026 it was about 31,100 taka.", "অফিসিয়াল পাতায় fee দেখে নিন। December 2026-এ ছিল প্রায় ৩১,১০০ টাকা।") },
      { id: "date", text: t("Choose a date that leaves time for the result, and for a second try if you need one.", "এমন তারিখ নিন যাতে ফল আসার, আর দরকার হলে আবার দেওয়ার সময় থাকে।") },
      { id: "name", text: t("Write your name exactly as it is in the passport.", "নাম লিখুন ঠিক passport-এ যেভাবে আছে।") },
    ],
  },
  {
    id: "week",
    title: t("In the last week", "শেষ সপ্তাহে"),
    about: t(
      "The Speaking test can be on another day, up to a week before or after the rest. Your confirmation says when.",
      "Speaking অন্য দিনেও হতে পারে, বাকি পরীক্ষার এক সপ্তাহ আগে বা পরে। কবে, তা confirmation-এ লেখা থাকে।",
    ),
    items: [
      { id: "mail", text: t("Read the confirmation again: date, time, address, and the day of Speaking.", "Confirmation আবার পড়ুন: তারিখ, সময়, ঠিকানা, আর Speaking-এর দিন।") },
      { id: "route", text: t("Find the way to the centre, and add an hour for traffic.", "Centre-এর রাস্তা দেখে রাখুন, যানজটের জন্য এক ঘণ্টা বাড়তি ধরুন।") },
      { id: "screen", text: t("Do one whole test on a computer, with a mouse and a real keyboard.", "একটা পুরো test computer-এ দিন, mouse আর আসল keyboard দিয়ে।") },
      { id: "nothing-new", text: t("Learn nothing new in the last two days. Look at your own mistakes, and sleep.", "শেষ দুই দিন নতুন কিছু শিখবেন না। নিজের ভুলগুলো দেখুন, আর ঘুমান।") },
    ],
  },
  {
    id: "bag",
    title: t("What to take", "সাথে যা নেবেন"),
    about: t(
      "Without the right ID you cannot take the test. Your photo is taken at the centre, and paper and pencils are there.",
      "ঠিক পরিচয়পত্র ছাড়া পরীক্ষা দেওয়া যায় না। ছবি centre-ই তোলে, আর কাগজ-পেন্সিল ওখানেই থাকে।",
    ),
    items: [
      { id: "id", text: t("The same original ID that you booked with: your passport, or your NID if you used that.", "যেটা দিয়ে booking করেছেন ঠিক সেই আসল পরিচয়পত্র: passport, বা NID দিয়ে করে থাকলে NID।") },
      { id: "water", text: t("Water in a clear bottle without a label.", "Label ছাড়া স্বচ্ছ বোতলে পানি।") },
      { id: "jumper", text: t("Something warm. Test rooms are often cold.", "গরম কিছু। পরীক্ষার ঘর প্রায়ই ঠান্ডা থাকে।") },
      { id: "leave", text: t("Leave smart watches, notes and valuables at home. The phone is switched off and stays outside.", "Smart watch, নোট আর দামি জিনিস বাসায় রাখুন। Phone বন্ধ করে বাইরে রাখতে হয়।") },
    ],
  },
  {
    id: "day",
    title: t("On the day", "পরীক্ষার দিন"),
    about: t(
      "Listening, Reading and Writing come one after the other, about 2 hours and 45 minutes, without a break.",
      "Listening, Reading, Writing পরপর, প্রায় ২ ঘণ্টা ৪৫ মিনিট, মাঝে কোনো বিরতি নেই।",
    ),
    items: [
      { id: "eat", text: t("Eat something that you eat every day.", "রোজ যা খান তেমন কিছু খেয়ে নিন।") },
      { id: "early", text: t("Be there 45 minutes early. If you come late, they may not let you in.", "৪৫ মিনিট আগে পৌঁছান। দেরি হলে ঢুকতে না-ও দিতে পারে।") },
      { id: "toilet", text: t("Go to the toilet before you enter the room.", "ঘরে ঢোকার আগে toilet সেরে নিন।") },
      { id: "sound", text: t("Try the headphones at once. If you cannot hear well, raise your hand before the test begins.", "Headphone সাথে সাথে পরীক্ষা করুন। ভালো শোনা না গেলে শুরুর আগেই হাত তুলুন।") },
      { id: "answers", text: t("In Listening you type while you listen, and have 2 minutes to check at the end.", "Listening-এ শুনতে শুনতে type করবেন, শেষে দেখে নেওয়ার জন্য ২ মিনিট।") },
      { id: "empty", text: t("Leave no answer empty. A wrong one costs nothing.", "কোনো উত্তর খালি রাখবেন না। ভুল হলে নম্বর কাটে না।") },
      { id: "examiner", text: t("In Speaking, say so if you did not understand: “Sorry, could you repeat that?”", "Speaking-এ না বুঝলে বলুন: “Sorry, could you repeat that?”") },
    ],
  },
  {
    id: "after",
    title: t("After the test", "পরীক্ষার পর"),
    about: t(
      "Results of the computer test usually come within a few days, and count for two years.",
      "Computer test-এর ফল সাধারণত কয়েক দিনেই আসে, আর দুই বছর চলে।",
    ),
    items: [
      { id: "result", text: t("Write the result in this app, under Book scores.", "ফলটা এই app-এ \"বইয়ের score\"-এ লিখে রাখুন।") },
      { id: "retake", text: t("One skill too low? Ask about One Skill Retake. It has to be booked within 60 days, and not every university accepts it.", "একটা skill-এ কম? One Skill Retake-এর কথা জিজ্ঞেস করুন। ৬০ দিনের মধ্যে booking করতে হয়, আর সব university এটা নেয় না।") },
      { id: "remark", text: t("Sure that a mark is wrong? You can ask for a re-mark within six weeks. You pay for it, and get the money back if the band changes.", "কোনো নম্বর ভুল মনে হলে ছয় সপ্তাহের মধ্যে আবার দেখাতে পারেন। টাকা লাগে, band বদলালে ফেরত পাওয়া যায়।") },
    ],
  },
];

export const OFFICIAL: Resource[] = [
  {
    href: "https://takeielts.britishcouncil.org",
    name: "British Council: Take IELTS",
    about: t("Dates, centres and booking.", "তারিখ, centre আর booking।"),
  },
  {
    href: "https://ielts.idp.com/bangladesh",
    name: "IDP Bangladesh",
    about: t("Dates, centres, the current fee and booking.", "তারিখ, centre, এখনকার fee আর booking।"),
  },
  {
    href: "https://ielts.org",
    name: "ielts.org",
    about: t("The rules, and what each band means, from the people who make the test.", "নিয়মকানুন আর কোন band মানে কী, পরীক্ষার নির্মাতাদের কাছ থেকে।"),
  },
];
