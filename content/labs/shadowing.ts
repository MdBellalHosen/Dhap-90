import type { ShadowTalk } from "@/features/labs/types";

import { t } from "../helpers";

/* Short talks to say together with the voice. */

export const SHADOWING: ShadowTalk[] = [
  {
    id: "morning", level: "A2", title: t("My morning", "আমার সকাল"), voice: "bf_emma",
    lines: [
      ["I usually wake up at about six o'clock.", "আমি সাধারণত ছয়টার দিকে উঠি।"],
      ["First, I open the window and make a cup of tea.", "আগে জানালা খুলি আর এক কাপ চা বানাই।"],
      ["The street is still quiet at that time.", "ওই সময় রাস্তাটা তখনও চুপচাপ থাকে।"],
      ["I like to sit on the balcony for ten minutes before everyone else gets up.", "সবাই ওঠার আগে দশ মিনিট বারান্দায় বসতে ভালো লাগে।"],
      ["Then I have breakfast with my family, and we talk about the day.", "তারপর পরিবারের সাথে নাশতা করি, আর দিনটা নিয়ে কথা বলি।"],
      ["It's my favourite part of the day.", "দিনের এই সময়টাই আমার সবচেয়ে প্রিয়।"],
    ],
  },
  {
    id: "market", level: "A2-B1", title: t("At the market", "বাজারে"), voice: "bm_fable",
    lines: [
      ["There's a market near my house that opens every Friday.", "আমার বাসার কাছে একটা বাজার আছে, প্রতি শুক্রবার বসে।"],
      ["People come from the villages to sell fruit, fish and vegetables.", "গ্রাম থেকে মানুষ ফল, মাছ আর সবজি বেচতে আসে।"],
      ["It gets really crowded, so you have to go early.", "ভীষণ ভিড় হয়, তাই তাড়াতাড়ি যেতে হয়।"],
      ["What I like most is talking to the sellers.", "সবচেয়ে ভালো লাগে বিক্রেতাদের সাথে কথা বলতে।"],
      ["They'll tell you exactly how to cook whatever you've bought.", "যা কিনলেন তা কীভাবে রাঁধতে হয় ঠিকঠাক বলে দেবে।"],
      ["You don't get that in a supermarket.", "Supermarket-এ এটা পাবেন না।"],
    ],
  },
  {
    id: "lost-phone", level: "B1", title: t("The lost phone", "হারানো phone"), voice: "bf_emma",
    lines: [
      ["Last month I left my phone in a taxi.", "গত মাসে একটা taxi-তে phone ফেলে এসেছিলাম।"],
      ["I didn't notice until I got home, and by then the driver had gone.", "বাসায় পৌঁছানোর আগে টেরই পাইনি, ততক্ষণে driver চলে গেছেন।"],
      ["I tried calling it, but nobody answered.", "ফোন করলাম, কেউ ধরল না।"],
      ["I was about to give up when my neighbour knocked on the door.", "হাল ছাড়তে যাচ্ছিলাম, এমন সময় প্রতিবেশী দরজায় টোকা দিলেন।"],
      ["The driver had come all the way back and given it to her.", "Driver এতটা পথ ফিরে এসে তাঁর কাছে দিয়ে গেছেন।"],
      ["He wouldn't take any money for it, which really surprised me.", "টাকা কিছুতেই নিলেন না, আমি সত্যিই অবাক হয়েছিলাম।"],
    ],
  },
  {
    id: "city-trees", level: "B2", title: t("Trees in the city", "শহরের গাছ"), voice: "bm_fable",
    lines: [
      ["If you've ever walked down a street with trees in the middle of summer, you'll know what a difference they make.", "গরমের দিনে গাছওয়ালা রাস্তায় হেঁটে থাকলে জানেন, গাছে কতটা তফাত হয়।"],
      ["They keep the pavement cool, they clean the air, and they make people slow down.", "ফুটপাত ঠান্ডা রাখে, বাতাস পরিষ্কার করে, আর মানুষকে একটু ধীর হতে শেখায়।"],
      ["The trouble is that young trees need water for several years.", "সমস্যা হলো, ছোট গাছে কয়েক বছর পানি দিতে হয়।"],
      ["Cities are good at planting them, but not so good at looking after them.", "শহর গাছ লাগাতে পটু, কিন্তু যত্ন নিতে ততটা নয়।"],
      ["In some places, neighbours have started to share the job.", "কিছু জায়গায় প্রতিবেশীরা কাজটা ভাগ করে নিতে শুরু করেছেন।"],
      ["Each family takes care of one tree, and it works surprisingly well.", "প্রতিটা পরিবার একটা গাছের যত্ন নেয়, আর ব্যাপারটা আশ্চর্য রকম ভালো চলে।"],
    ],
  },
  {
    id: "opinion", level: "B2-C1", title: t("Giving an opinion", "মত দেওয়া"), voice: "bf_emma",
    lines: [
      ["To be honest, I'm in two minds about this.", "সত্যি বলতে, এটা নিয়ে আমি দোটানায় আছি।"],
      ["On the one hand, online classes have opened doors for people who could never afford to travel.", "একদিকে, online class এমন মানুষের জন্য দরজা খুলেছে যাদের যাতায়াতের সামর্থ্য ছিল না।"],
      ["On the other hand, there's something you only get when you're all in the same room.", "অন্যদিকে, সবাই এক ঘরে থাকলে এমন কিছু পাওয়া যায় যা আর কোথাও মেলে না।"],
      ["I suppose it depends on what you're trying to learn.", "আসলে নির্ভর করে কী শিখতে চাইছেন তার ওপর।"],
      ["You can pick up a language online, but I wouldn't want to meet a dentist who had never touched a tooth.", "Online-এ ভাষা শেখা যায়, কিন্তু কখনো দাঁতে হাত দেননি এমন dentist-এর কাছে যেতে চাইব না।"],
      ["So if I had to choose, I'd say a mixture of the two is best.", "তাই বাছতে হলে বলব, দুটো মিলিয়েই সবচেয়ে ভালো।"],
    ],
  },
  {
    id: "sleep-talk", level: "C1", title: t("A short lecture on sleep", "ঘুম নিয়ে ছোট lecture"), voice: "bm_fable",
    lines: [
      ["Today I'd like to look at what happens in the brain while we're asleep.", "আজ দেখব, ঘুমের সময় মস্তিষ্কে কী হয়।"],
      ["For a long time, sleep was thought of as nothing more than rest.", "অনেক দিন ধরে ঘুমকে বিশ্রামের বেশি কিছু ভাবা হতো না।"],
      ["We now know that the brain is remarkably busy during the night.", "এখন আমরা জানি, রাতে মস্তিষ্ক অসাধারণ ব্যস্ত থাকে।"],
      ["Among other things, it goes back over what we've learned and decides what's worth keeping.", "অন্য কাজের সাথে এটা শেখা জিনিসগুলো আবার দেখে, আর ঠিক করে কোনটা রাখার মতো।"],
      ["This is why studying all night before an exam tends to do more harm than good.", "এই কারণেই পরীক্ষার আগে সারা রাত পড়লে সাধারণত লাভের চেয়ে ক্ষতি বেশি।"],
      ["You may have read every page, but you haven't given your brain the chance to file it.", "সব পাতা হয়তো পড়েছেন, কিন্তু মস্তিষ্ককে গুছিয়ে রাখার সুযোগ দেননি।"],
    ],
  },
];
