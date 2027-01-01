import type { ListenSet } from "@/features/labs/types";

import { t } from "../helpers";

/* Short recordings to write down. say | answer(s) | Bangla. An empty answer means: write the whole sentence. */

function set(
  id: string,
  kind: ListenSet["kind"],
  level: string,
  title: ListenSet["title"],
  voice: string,
  lines: string,
): ListenSet {
  return {
    id,
    kind,
    level,
    title,
    voice,
    items: lines
      .trim()
      .split("\n")
      .map((line) => {
        const [say, answers, bn, ask] = line.split(" | ").map((part) => part.trim()) as [string, string, string, string?];
        if (!bn) throw new Error(`An item needs three parts: ${line}`);
        return { say, accepted: answers === "-" ? [say] : answers.split(";"), bn, ask: ask ?? null };
      }),
  };
}

export const DICTATION: ListenSet[] = [
  set("dictation-1", "dictation", "A1", t("At home", "বাড়িতে"), "bf_emma", `
My sister has a new job. | - | আমার বোনের নতুন চাকরি হয়েছে।
We live in a small flat. | - | আমরা ছোট একটা flat-এ থাকি।
Are there any eggs in the kitchen? | - | রান্নাঘরে কি ডিম আছে?
He gets up at six every day. | - | সে প্রতিদিন ছয়টায় ওঠে।
Our neighbours are very friendly. | - | আমাদের প্রতিবেশীরা খুব বন্ধুসুলভ।
The children are in the garden. | - | শিশুরা বাগানে।
I don't like cold weather. | - | ঠান্ডা আবহাওয়া আমার ভালো লাগে না।
Please close the window. | - | জানালাটা বন্ধ করুন।`),
  set("dictation-2", "dictation", "A1", t("Around town", "শহরে"), "bm_fable", `
The bank opens at ten o'clock. | - | Bank দশটায় খোলে।
Where can I buy a ticket? | - | টিকিট কোথায় কিনতে পারি?
The bus stop is next to the school. | - | Bus stop স্কুলের পাশে।
It takes twenty minutes on foot. | - | হেঁটে বিশ মিনিট লাগে।
There is a big market on Fridays. | - | শুক্রবারে বড় বাজার বসে।
I often walk along the river. | - | আমি প্রায়ই নদীর ধারে হাঁটি।
How much does this bag cost? | - | এই ব্যাগটার দাম কত?
She works in a hospital near here. | - | সে কাছের একটা হাসপাতালে কাজ করে।`),
  set("dictation-3", "dictation", "A2", t("Study and work", "পড়াশোনা ও কাজ"), "bf_isabella", `
I have been learning English for two years. | - | আমি দুই বছর ধরে English শিখছি।
The library is quieter in the morning. | - | সকালে library বেশি শান্ত।
You must hand in your essay by Thursday. | - | বৃহস্পতিবারের মধ্যে essay জমা দিতে হবে।
She is looking for a part-time job. | - | সে part-time চাকরি খুঁজছে।
We were late because the train stopped twice. | - | Train দুবার থেমেছিল বলে আমাদের দেরি হয়েছে।
His office is on the other side of the street. | - | তার অফিস রাস্তার ওপারে।
I'd rather work in a small company. | - | আমি বরং ছোট কোম্পানিতে কাজ করতে চাই।
Don't forget to write your name on the form. | - | Form-এ নাম লিখতে ভুলবেন না।`),
  set("dictation-4", "dictation", "A2", t("Food and health", "খাবার ও স্বাস্থ্য"), "am_michael", `
Most of the vegetables come from local farms. | - | বেশির ভাগ সবজি আসে স্থানীয় খামার থেকে।
He has given up sugar in his tea. | - | সে চায়ে চিনি ছেড়ে দিয়েছে।
Doctors say we should sleep for eight hours. | - | ডাক্তারেরা বলেন আট ঘণ্টা ঘুমানো উচিত।
If you feel tired, take a short break. | - | ক্লান্ত লাগলে একটু বিরতি নিন।
There isn't much milk left in the fridge. | - | Fridge-এ বেশি দুধ নেই।
Walking is cheaper than going to a gym. | - | Gym-এ যাওয়ার চেয়ে হাঁটা সস্তা।
The soup was too hot to eat. | - | Soup এত গরম ছিল যে খাওয়া যাচ্ছিল না।
Her cough has been getting worse since Monday. | - | সোমবার থেকে তার কাশি বাড়ছে।`),
  set("dictation-5", "dictation", "B1", t("The environment", "পরিবেশ"), "bf_emma", `
The river used to be much cleaner than it is now. | - | নদীটা আগে এখনকার চেয়ে অনেক পরিষ্কার ছিল।
Plastic bags were banned in several cities last year. | - | গত বছর কয়েকটা শহরে plastic ব্যাগ নিষিদ্ধ করা হয়।
If we planted more trees, the streets would be cooler. | - | আরও গাছ লাগালে রাস্তাগুলো ঠান্ডা হতো।
Farmers have noticed that the rains arrive later. | - | কৃষকেরা লক্ষ করেছেন বৃষ্টি দেরিতে আসে।
Most of the energy in the village comes from the sun. | - | গ্রামের বেশির ভাগ শক্তি আসে সূর্য থেকে।
The beach has to be cleaned every single morning. | - | সৈকতটা প্রতিদিন সকালে পরিষ্কার করতে হয়।
Nobody knows how many species have already disappeared. | - | কত প্রজাতি এর মধ্যেই হারিয়ে গেছে কেউ জানে না।
Cycling to work saves money as well as fuel. | - | সাইকেলে কাজে গেলে জ্বালানির সাথে টাকাও বাঁচে।`),
  set("dictation-6", "dictation", "B1", t("Technology", "প্রযুক্তি"), "bm_george", `
The battery lasts about three hours longer than the old one. | - | Battery-টা পুরোনোটার চেয়ে প্রায় তিন ঘণ্টা বেশি চলে।
Many people check their phones as soon as they wake up. | - | অনেকে ঘুম ভাঙতেই phone দেখেন।
The website that I told you about has been closed. | - | যে website-এর কথা বলেছিলাম সেটা বন্ধ হয়ে গেছে।
It might be easier to explain this with a diagram. | - | এটা diagram দিয়ে বোঝানো হয়তো সহজ হবে।
He asked me whether I had saved the file. | - | সে জিজ্ঞেস করল আমি file-টা save করেছি কিনা।
Robots are now used to pack fruit in some factories. | - | কিছু কারখানায় এখন ফল প্যাকেট করতে robot ব্যবহার হয়।
Children learn to type before they learn to write neatly. | - | শিশুরা সুন্দর করে লেখার আগেই type করতে শেখে।
Without a password, nobody can open the document. | - | Password ছাড়া কেউ document-টা খুলতে পারে না।`),
  set("dictation-7", "dictation", "B2", t("Society", "সমাজ"), "bf_isabella", `
Had the warning been given earlier, fewer homes would have been lost. | - | সতর্কবার্তা আগে দেওয়া হলে কম বাড়ি নষ্ট হতো।
The government is likely to raise the tax on sugary drinks. | - | সরকার সম্ভবত মিষ্টি পানীয়ের ওপর কর বাড়াবে।
What surprised the researchers was how quickly attitudes changed. | - | মানুষের মনোভাব কত তাড়াতাড়ি বদলায়, সেটাই গবেষকদের অবাক করেছে।
Young people are often blamed for problems they did not cause. | - | যে সমস্যা তরুণেরা ঘটায়নি, তার জন্য প্রায়ই তাদের দোষ দেওয়া হয়।
Despite the cost, most residents support the new hospital. | - | খরচ সত্ত্বেও বেশির ভাগ বাসিন্দা নতুন হাসপাতালের পক্ষে।
The law was introduced in order to protect small shops. | - | ছোট দোকান বাঁচাতে আইনটা করা হয়।
Volunteers have been distributing food since the flood. | - | বন্যার পর থেকে স্বেচ্ছাসেবীরা খাবার বিতরণ করছেন।
It is believed that the population will fall after 2050. | It is believed that the population will fall after 2050. | ধারণা করা হয় ২০৫০-এর পর জনসংখ্যা কমবে।`),
  set("dictation-8", "dictation", "C1", t("Research", "গবেষণা"), "am_michael", `
The results, which were published in March, have yet to be confirmed. | - | মার্চে প্রকাশিত ফলাফল এখনও নিশ্চিত করা হয়নি।
Not until the samples were compared did the pattern become clear. | - | নমুনাগুলো তুলনা করার আগে ধাঁচটা পরিষ্কার হয়নি।
Participants were asked to keep a diary for six weeks. | - | অংশগ্রহণকারীদের ছয় সপ্তাহ diary রাখতে বলা হয়।
There is growing evidence that sleep strengthens memory. | - | ঘুম স্মৃতি মজবুত করে, এর প্রমাণ বাড়ছে।
The study was criticised for relying on a small sample. | - | ছোট নমুনার ওপর নির্ভর করায় গবেষণাটা সমালোচিত হয়।
Whether the method works elsewhere remains to be seen. | - | পদ্ধতিটা অন্য জায়গায় কাজ করে কিনা তা এখনও দেখার বাকি।
Having reviewed the data, the team abandoned its original theory. | - | তথ্য আবার দেখে দলটা তাদের প্রথম তত্ত্ব বাদ দেয়।
Such findings should be treated with a degree of caution. | - | এমন ফলাফল কিছুটা সাবধানে নেওয়া উচিত।`),
];

export const NUMBERS: ListenSet[] = [
  set("numbers-1", "numbers", "A1", t("Names", "নাম"), "bf_emma", `
My name is Peter Lowry. That's L, O, W, R, Y. | Lowry | L, O, W, R, Y | Surname
It's Mrs Jenner. J, E, double N, E, R. | Jenner | Double N মানে NN | Surname
The teacher is Miss Gaved. G, A, V, E, D. | Gaved | G শোনায় jee, V শোনায় vee | Surname
You spell it M, A, H, I, E, U. Mahieu. | Mahieu | M, A, H, I, E, U | Surname
I'm Ruth Quigley. Q, U, I, G, L, E, Y. | Quigley | Q, U, I, G, L, E, Y | Surname
Ask for Mr Wyeth. W, Y, E, T, H. | Wyeth | W হলো double-you, Y হলো why | Surname
The street is called Bexley Road. B, E, X, L, E, Y. | Bexley | B, E, X, L, E, Y | Street name
Our hotel is the Arundel. A, R, U, N, D, E, L. | Arundel | A শোনায় ay, E শোনায় ee | Hotel name`),
  set("numbers-2", "numbers", "A1", t("Phone numbers and codes", "Phone নম্বর ও code"), "bm_fable", `
My number is oh one six three, double four, nine eight one. | 016344981 | Double four মানে 44 | Phone number
You can reach me on oh two oh, seven one five, three double eight. | 020715388 | 388-এর শেষে double eight | Phone number
It's oh seven nine, six oh two, five one four. | 079602514 | Oh মানে 0 | Phone number
The code for the door is four seven two nine. | 4729 | চারটা সংখ্যা | Door code
Your booking number is B T five oh eight. | BT508 | অক্ষর আর সংখ্যা মিলিয়ে | Booking number
The postcode is N W six, two D J. | NW6 2DJ;NW62DJ | D আর J আলাদা করে শুনুন | Postcode
My student number is six one one, three oh, four. | 611304 | Double না বলে one one বলা হয়েছে | Student number
The flight is E K five eight five. | EK585 | E শোনায় ee, K শোনায় kay | Flight number`),
  set("numbers-3", "numbers", "A2", t("Prices and amounts", "দাম ও পরিমাণ"), "bf_isabella", `
The full price is two hundred and fifteen pounds. | 215 | দুইশো পনেরো | Full price: £
It costs eighteen pounds fifty for a day. | 18.50;18.5 | আঠারো পাউন্ড পঞ্চাশ | Price for a day: £
Around one thousand four hundred people came. | 1400;1,400 | এক হাজার চারশো | Number of people
We need forty chairs, not fourteen. | 40 | চৌদ্দ নয়, চল্লিশ | Chairs needed
The bag must not be heavier than twenty-three kilos. | 23 | তেইশ কেজি | Heaviest bag, in kg
Members pay a quarter less than other people. | 25 | এক-চতুর্থাংশ মানে ২৫ শতাংশ | Discount for members, in %
The lake is about three and a half kilometres long. | 3.5 | সাড়ে তিন | Length of the lake, in km
The old price was ninety pounds, but now it's only seventy. | 70 | এখনকার দামটা চাই | Price now: £`),
  set("numbers-4", "numbers", "A2", t("Dates and times", "তারিখ ও সময়"), "am_puck", `
The course begins on the twenty-first of September. | 21 September;September 21 | একুশে সেপ্টেম্বর | Start date
Let's meet at twenty to eight. | 7.40;7:40 | আটটা বাজার বিশ মিনিট আগে | Time
He was born in two thousand and six. | 2006 | দুই হাজার ছয় | Year
The office is closed on the first of May. | 1 May;May 1 | পয়লা মে | Date
The film starts at five past nine. | 9.05;9:05 | নয়টা পাঁচ | Time
We moved here in nineteen eighty-eight. | 1988 | উনিশশো আটাশি | Year
I can come on Thursday. Sorry, I mean Tuesday. | Tuesday | Sorry, I mean বললে আগেরটা বাতিল | Day
The museum shuts at a quarter to six. | 5.45;5:45 | ছয়টা বাজার পনেরো মিনিট আগে | Closing time`),
  set("numbers-5", "numbers", "B1", t("Words that are hard to spell", "কঠিন বানান"), "bf_emma", `
We need better accommodation for students. | accommodation | দুটো c, দুটো m | Missing word: better ___
The government has announced a new plan. | government | n আছে, শোনা যায় না | Missing word: the ___
Wednesday is the best day for me. | Wednesday | মাঝের d শোনা যায় না | Day
Your passport is necessary for the journey. | necessary | একটা c, দুটো s | Missing word: passport is ___
The library is open until eight. | library | দুটো r | Place
It is an interesting environment to work in. | environment | r-এর আগে n আছে | Missing word: interesting ___
We had a temporary teacher last month. | temporary | o আর r দুটোই লিখতে হবে | Missing word: a ___ teacher
The questionnaire takes ten minutes. | questionnaire | দুটো n | What takes ten minutes
You will receive a letter next week. | receive | c-এর পরে ei | Missing word: you will ___
The two rooms are separate. | separate | মাঝে a, e নয় | Missing word: the rooms are ___`),
  set("numbers-6", "numbers", "B1", t("With a change of mind", "কথা বদলে গেলে"), "bm_george", `
We'll need six tickets. No, wait, Sarah is coming too, so seven. | 7 | Sarah যোগ হলেন | Number of tickets
It was twelve pounds last year, and this year they've added three. | 15 | বারো আর তিন | Price this year: £
The train is at nine fifteen on weekdays, but today is Sunday, so it's nine forty. | 9.40;9:40 | আজ রবিবার | Train today
I thought it was number eighteen, but it's actually eighty. | 80 | Actually-র পরেরটা ঠিক | House number
You can park for two hours here, or for the whole day behind the church. | church | সারা দিন রাখার জায়গা | All-day parking: behind the
He's not my brother, he's my cousin. | cousin | Not-এর পরেরটা নয় | Who he is
The meeting room is on the third floor. Oh, they've moved it to the first. | 1;1st;first floor | বদলে দোতলায় (first floor) এসেছে | Floor
She ordered the chicken, but they only had fish left. | fish | শেষে যা পেলেন | What she ate`),
];
