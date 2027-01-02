import type { Lesson } from "@/features/lessons/types";

import { advanced, point, slip, speak, t, write } from "./format";

/* From band 7 to band 8 and more: three lessons for each skill. They belong to no day, and can be taken when Week 8 is done. */

export const ADVANCED: Lesson[] = [
  /* Listening */
  advanced(1, ["Listening: when the speaker takes it back", "Listening: বক্তা যখন কথা ফিরিয়ে নেন"], 30, {
    why: t("At band 8 you may lose only four or five marks in the whole paper. Most of them are lost to an answer that was said first and then corrected.", "Band 8-এ পুরো paper-এ মাত্র চার-পাঁচটা ভুল করা যায়। তার বেশির ভাগই যায় এমন উত্তরে, যা আগে বলে পরে শুধরে নেওয়া হয়েছে।"),
    points: [
      point("Open corrections are easy: No, sorry, I mean the fourteenth. The hard ones are quiet: We were going to ..., It was supposed to be ..., I'd originally thought ...", "খোলাখুলি সংশোধন ধরা সহজ: No, sorry, I mean the fourteenth। কঠিনগুলো নীরব: We were going to ..., It was supposed to be ..., I'd originally thought ..."),
      point("A past form often means that the plan is dead.", "অতীতের রূপ প্রায়ই বোঝায় পরিকল্পনাটা আর নেই।", [["We were hoping to meet in the library.", "ভেবেছিলাম library-তে দেখা করব (কিন্তু হচ্ছে না)।"], ["The start used to be in front of the town hall.", "আগে শুরু হতো town hall-এর সামনে (এখন নয়)।"]]),
      point("Some answers are refused politely, without the word no: I'd love to, but ..., That would be ideal if ..., I can see why you'd say that.", "কিছু উত্তর ভদ্রভাবে না বলা হয়, no শব্দটা ছাড়াই: I'd love to, but ..., That would be ideal if ..., I can see why you'd say that।"),
      point("Keep your pencil moving. Write the first answer, and be ready to cross it out until the speaker goes on to the next question.", "Pencil থামাবেন না। প্রথম উত্তরটা লিখুন, আর বক্তা পরের প্রশ্নে না যাওয়া পর্যন্ত কেটে দিতে তৈরি থাকুন।"),
    ],
    worked: ["The guests will meet at the ___.", "station", [
      ["You hear: Let's meet at the hotel. Oh, hang on, they're repairing the entrance. I'll tell everyone to wait at the station instead.", "শুনলেন: Let's meet at the hotel. Oh, hang on, they're repairing the entrance. I'll tell everyone to wait at the station instead।"],
      ["Hotel comes first, and it sounds final. Then hang on warns you that something will change.", "Hotel আগে আসে, শুনতে চূড়ান্ত। তারপর hang on সাবধান করে যে কিছু বদলাবে।"],
      ["Instead tells you which of the two is right: station.", "Instead বলে দেয় দুটোর কোনটা ঠিক: station।"]]],
    practice: `
@The tickets were going to be twelve pounds, but we've managed to bring that down to nine. >> Price of a ticket: £___ | =9;nine | Were going to be: the old price. | Were going to be মানে পুরোনো দাম।
@I'd have preferred the Tuesday, to be honest. Still, Friday it is. >> Day: ___ | =Friday | Friday it is means that Friday has been decided. | Friday it is মানে শুক্রবারই ঠিক হলো।
@We used to keep the keys in the office. These days you'll find them behind the bar. >> The keys are behind the ___. | =bar | Used to belongs to the past. | Used to মানে আগের কথা।
@You'd think the biggest problem would be the cold. In fact it's the wind. >> The biggest problem is the ___. | =wind | You'd think introduces a wrong idea. | You'd think দিয়ে ভুল ধারণা শুরু হয়।
@It says eight hundred words on the sheet, but Dr Hill told us that six hundred would do. >> Number of words: ___ | =600;six hundred | Would do means is enough. | Would do মানে যথেষ্ট।
@A dictionary would have been useful, but there wasn't one, so we ended up using a map. >> They used a ___. | =map | We ended up using: what really happened. | We ended up using মানে শেষে যা হলো।
Which words tell you that a plan has changed? | We were meant to leave at six. / We are leaving at six. / We always leave at six. | Were meant to, like was supposed to, speaks of a plan that did not happen. | Were meant to, was supposed to-র মতো, বাতিল হওয়া পরিকল্পনা বোঝায়।
"I can see why you'd say that." What will probably come next? | a different opinion / more reasons for the same opinion / a question about the time | It is a polite way to begin to disagree. | এটা ভদ্রভাবে দ্বিমত শুরু করার উপায়।`,
    use: t("Do one Listening part from a Full Test today. Mark every place where a speaker changes something, and only then check your answers.", "আজ কোনো Full Test-এর একটা Listening part করুন। বক্তা যেখানে যেখানে কিছু বদলান চিহ্ন দিন, তারপর উত্তর মেলান।"),
  }),
  advanced(2, ["Listening: the same idea in other words", "Listening: একই কথা অন্য শব্দে"], 30, {
    why: t("In Parts 3 and 4 the recording hardly ever uses the words of the question. Strong listeners listen for the idea.", "Part 3 আর 4-এ recording প্রায় কখনোই প্রশ্নের শব্দ ব্যবহার করে না। যারা ভালো শোনে তারা ভাবটা শোনে।"),
    points: [
      point("While you read the questions, think of two other ways to say each answer. Expensive: it costs a fortune, beyond our budget.", "প্রশ্ন পড়ার সময় প্রতিটা উত্তর আর কীভাবে বলা যায় দুটো করে ভাবুন। Expensive: it costs a fortune, beyond our budget।"),
      point("Opposites with not are the favourite trick of Part 3.", "Not দিয়ে উল্টো করে বলা Part 3-এর প্রিয় কৌশল।", [["It wasn't exactly difficult.", "মানে বেশ সহজই ছিল।"], ["I can't say I was bored.", "মানে একঘেয়ে লাগেনি।"]]),
      point("A choice that repeats a strong word from the recording is often wrong. The right one usually sounds different.", "যে option recording-এর জোরালো শব্দটা হুবহু বলে, তা প্রায়ই ভুল। ঠিকটা সাধারণত অন্য রকম শোনায়।"),
    ],
    practice: `
@To be frank, the book was heavy going, and I gave up half way. >> What does the student say about the book? | It was hard to read. / It weighed a lot. / It was only half finished. | Heavy going means difficult, not heavy. | Heavy going মানে কঠিন, ভারী নয়।
@The results weren't exactly what you'd call convincing. >> The results were | weak / clear / surprising | Not exactly convincing is a polite way to say weak. | Not exactly convincing হলো দুর্বল বলার ভদ্র উপায়।
@There's no shortage of studies on this. What's missing is one that looks at older people. >> What is the problem with the research? | It leaves out a group of people. / There is too little of it. / It is too old. | No shortage means that there are plenty. Older people are missing. | No shortage মানে অনেক আছে। বাদ পড়েছে বয়স্করা।
@I wouldn't have minded if she'd told me beforehand. >> Why is he annoyed? | He was not informed in time. / He does not like her plan. / She told everybody. | I wouldn't have minded if: she did not tell him. | I wouldn't have minded if মানে সে আগে বলেনি।
@It's not so much the money as the time. >> What is the bigger problem? | the time / the money / both are the same | Not so much A as B: B is what counts. | Not so much A as B মানে আসল কথা B।
@By the time we arrived, the best seats had long gone. >> The best seats were | taken / broken / far away | Had gone means that other people had them. | Had gone মানে অন্যরা নিয়ে নিয়েছে।
@Her talk went down well, on the whole. >> The audience | liked the talk. / left early. / found it too long. | To go down well is to be liked. | Go down well মানে পছন্দ হওয়া।
"It's anything but simple" means that it is | complicated / quite simple / a little boring | Anything but means not at all. | Anything but মানে মোটেই না।`,
  }),
  advanced(3, ["Listening: words that disappear", "Listening: যে শব্দ হারিয়ে যায়"], 30, {
    why: t("In fast speech small words shrink to almost nothing, and two words melt into one. If you expect the full form, you miss it.", "দ্রুত কথায় ছোট শব্দ প্রায় মিলিয়ে যায়, আর দুটো শব্দ গলে একটা হয়। পুরো রূপ আশা করলে কানে ধরা পড়বে না।"),
    points: [
      point("Weak words: can sounds like kn, of like v, to like tə, them like əm. Can't keeps its long vowel, and that is often the only difference.", "দুর্বল শব্দ: can শোনায় kn, of শোনায় v, to শোনায় tə, them শোনায় əm। Can't-এর স্বর লম্বা থাকে, প্রায়ই পার্থক্য শুধু ওটুকুই।"),
      point("Would have and should have: you hear would've, should've. It is never would of.", "Would have আর should have: শুনবেন would've, should've। কখনোই would of নয়।"),
      point("Words join: an_apple, first_of_all, pick_it_up. If a group of sounds makes no sense, move the border.", "শব্দ জুড়ে যায়: an_apple, first_of_all, pick_it_up। ধ্বনিগুচ্ছের অর্থ না হলে সীমানাটা সরিয়ে ভাবুন।"),
      point("Grammar helps your ears. After has comes a third form, after two comes a plural. What you did not hear, you can often work out.", "Grammar কানকে সাহায্য করে। Has-এর পরে third form-ই হবে, two-এর পরে বহুবচন। যা শোনেননি তা অনুমান করা যায়।"),
    ],
    practice: `
@She can't have seen the sign. >> She ___ have seen the sign. | =can't;cannot | The long vowel tells you that it is can't. | লম্বা স্বর বলে দেয় এটা can't।
@You should've asked for an invoice. >> You should ___ asked for an invoice. | =have;'ve | Should've is should have. | Should've মানে should have।
@I'll pick them up at a quarter to eight. >> Time: ___ | =7.45;7:45 | A quarter to eight is 7.45. | আটটা বাজতে পনেরো মানে 7.45।
@There are a lot of old oaks at the end of the lane. >> What is at the end of the lane? ___ | =oaks;old oaks | Old oaks: the d joins the o. | Old oaks: d আর o জুড়ে যায়।
@He's been offered an office in the annexe. >> He has been offered an ___. | =office | He's been is he has been. | He's been মানে he has been।
@They'd rather we didn't use the front stairs. >> They do not want people to use the front ___. | =stairs | They'd rather we didn't: they would prefer us not to. | They'd rather we didn't মানে তারা চায় না।
Which sentence has the same sounds as "I scream"? | ice cream / eyes green / I see cream | The border between the words moves. | শব্দের সীমানা সরে যায়।
* I would of told you. | =I would have told you.;I would've told you.;I'd have told you. | It sounds like of, but it is have. | শুনতে of, কিন্তু আসলে have।`,
    use: t("Take one minute of a Part 4 recording from a test that you have finished, and write down every word. Then compare it with the script. Ten minutes of this are worth an hour of passive listening.", "শেষ করা কোনো test-এর Part 4 থেকে এক মিনিট নিন, প্রতিটা শব্দ লিখুন, তারপর script-এর সাথে মেলান। এর দশ মিনিট এক ঘণ্টা এমনি শোনার সমান।"),
  }),

  /* Reading */
  advanced(4, ["Reading: one word decides", "Reading: একটা শব্দই ঠিক করে দেয়"], 30, {
    why: t("The last hard questions in TRUE, FALSE, NOT GIVEN turn on a single small word: most, only, until, may.", "TRUE, FALSE, NOT GIVEN-এর শেষ কঠিন প্রশ্নগুলো ঘোরে একটা ছোট শব্দে: most, only, until, may।"),
    points: [
      point("Check the amount: all, most, many, some, hardly any. Most students is not all students.", "পরিমাণ দেখুন: all, most, many, some, hardly any। Most students মানে all students নয়।"),
      point("Check how sure the text is: may, is believed to, is said to. A fact in the statement against a possibility in the text is not TRUE.", "লেখা কতটা নিশ্চিত দেখুন: may, is believed to, is said to। Statement-এ নিশ্চিত, লেখায় সম্ভাবনা হলে সেটা TRUE নয়।"),
      point("Check comparisons. If the text says that A is good and B is good, nothing is said about which is better: NOT GIVEN.", "তুলনা দেখুন। লেখা যদি বলে A ভালো, B-ও ভালো, কোনটা বেশি ভালো তা বলা নেই: NOT GIVEN।"),
      point("FALSE needs a sentence that you can put your finger on. If you have to add a reason of your own, it is NOT GIVEN.", "FALSE হলে আঙুল রাখার মতো একটা sentence থাকতে হবে। নিজের যুক্তি যোগ করতে হলে সেটা NOT GIVEN।"),
    ],
    passage: { title: "The ferry at Varo", paragraphs: [
      ["The ferry between Varo and the mainland was the islanders' only link until the bridge was opened in 1998. It is said to have carried more goats than people in its first years. Few islanders mourned it when it stopped, although several of them had worked on it all their lives.", "১৯৯৮-এ সেতু চালু হওয়া পর্যন্ত Varo আর মূল ভূখণ্ডের মাঝের ferry-ই ছিল দ্বীপবাসীর একমাত্র যোগাযোগ। শোনা যায় প্রথম কয়েক বছর মানুষের চেয়ে ছাগল বেশি বয়েছে। বন্ধ হলে খুব কম দ্বীপবাসী শোক করেছিল, যদিও কয়েকজন সারা জীবন ওতেই কাজ করেছে।"],
      ["The bridge has brought doctors and students. It may also have helped the hotels, whose number has doubled, but the owners themselves give the credit to a television series that was filmed here in the same year.", "সেতু ডাক্তার আর ছাত্র এনেছে। হয়তো hotel-গুলোরও উপকার হয়েছে, সংখ্যা দ্বিগুণ হয়েছে, তবে মালিকরা নিজেরা কৃতিত্ব দেন একটা television series-কে, যা একই বছরে এখানে ধারণ করা হয়।"],
    ] },
    practice: `
Before 1998 there was no other way to reach Varo than the ferry. | TRUE / FALSE / NOT GIVEN | Only link until the bridge was opened. | সেতু চালুর আগে একমাত্র যোগাযোগ।
It is a fact that the ferry carried more goats than people. | FALSE / TRUE / NOT GIVEN | The text says only that it is said to have done so. It is a story, not a fact. | লেখা বলে শোনা যায়। গল্প, তথ্য নয়।
Most islanders were sad when the ferry stopped. | FALSE / TRUE / NOT GIVEN | Few islanders mourned it. | খুব কম মানুষ শোক করেছিল।
The workers of the ferry found new jobs on the bridge. | NOT GIVEN / TRUE / FALSE | Nothing is said about their later jobs. | পরের কাজ নিয়ে কিছু বলা নেই।
There are more hotels on Varo than there were in 1998. | TRUE / FALSE / NOT GIVEN | Their number has doubled. | সংখ্যা দ্বিগুণ হয়েছে।
According to the hotel owners, the bridge is the reason for their success. | FALSE / TRUE / NOT GIVEN | They give the credit to a television series. | তাঁরা কৃতিত্ব দেন television series-কে।
The television series was more popular abroad than at home. | NOT GIVEN / TRUE / FALSE | No such comparison is made. | এমন কোনো তুলনা নেই।
Which word makes a statement hardest to prove TRUE? | always / sometimes / often | One exception is enough to make always wrong. | একটা ব্যতিক্রমেই always ভুল হয়ে যায়।`,
  }),
  advanced(5, ["Reading: what the writer really thinks", "Reading: লেখক আসলে কী ভাবেন"], 30, {
    why: t("Passage 3 is often an argument. The questions ask for the writer's own view, and the passage is full of other people's views.", "Passage 3 প্রায়ই একটা যুক্তিতর্ক। প্রশ্ন চায় লেখকের নিজের মত, আর লেখা ভরা থাকে অন্যদের মতে।"),
    points: [
      point("Ask of every sentence: who is speaking? Critics argue, it is often claimed, some of my colleagues believe: that is not the writer.", "প্রতিটা sentence-এ জিজ্ঞেস করুন: কে বলছে? Critics argue, it is often claimed, some of my colleagues believe: এটা লেখক নন।"),
      point("Concessions come before the real point: It is true that ..., To be fair ..., Admittedly ... But ... The writer's view stands after but.", "আসল কথার আগে ছাড় দেওয়া হয়: It is true that ..., To be fair ..., Admittedly ... But ...। লেখকের মত থাকে but-এর পরে।"),
      point("Irony says the opposite of what is meant. If a sentence is too polite or too absurd, read it again.", "বিদ্রূপে যা বলা হয় তার উল্টোটা বোঝানো হয়। কোনো sentence বেশি ভদ্র বা বেশি উদ্ভট লাগলে আবার পড়ুন।"),
      point("Small words show the attitude: merely, only too, so-called, at last, of all things.", "ছোট শব্দে মনোভাব ধরা পড়ে: merely, only too, so-called, at last, of all things।"),
    ],
    passage: { title: "The museum without labels", paragraphs: [
      ["Our city museum has removed the labels from its walls. Visitors, the director explains, should meet the objects without prejudice. It is a beautiful thought, and I am sure that it saved a good deal of printing ink.", "আমাদের শহরের museum দেয়াল থেকে সব label সরিয়ে ফেলেছে। পরিচালক বোঝান, দর্শকদের উচিত পূর্বধারণা ছাড়া জিনিসের মুখোমুখি হওয়া। চমৎকার ভাবনা, আর আমি নিশ্চিত এতে ছাপার কালিও অনেক বেঁচেছে।"],
      ["Admittedly, the old labels were dreadful. Nobody needs to know the width of a pot in millimetres. But a pot of which one knows nothing is not a mystery. It is a pot. Some critics have demanded that the labels should be put back as they were, which would be to cure a headache with last year's headache. What we need is better sentences, and somebody who can write them costs less than a new lamp.", "মানতেই হয়, পুরোনো label-গুলো ভয়াবহ ছিল। হাঁড়ির চওড়া কত মিলিমিটার তা কারও জানার দরকার নেই। কিন্তু যে হাঁড়ি নিয়ে কিছুই জানা নেই তা রহস্য নয়। সেটা একটা হাঁড়ি। কিছু সমালোচক দাবি করেছেন label-গুলো আগের মতো ফেরানো হোক, যা হবে গত বছরের মাথাব্যথা দিয়ে মাথাব্যথা সারানো। আমাদের দরকার আরও ভালো sentence, আর তা লিখতে পারেন এমন মানুষের খরচ একটা নতুন বাতির চেয়ে কম।"],
    ] },
    practice: `
The writer admires the director's idea. | NO / YES / NOT GIVEN | The remark about the printing ink is ironic. | ছাপার কালির কথাটা বিদ্রূপ।
The old labels gave visitors useless information. | YES / NO / NOT GIVEN | Nobody needs to know the width of a pot in millimetres. | হাঁড়ির চওড়া কারও জানার দরকার নেই।
The labels should be put back exactly as they were. | NO / YES / NOT GIVEN | That is the demand of some critics. The writer makes fun of it. | ওটা কিছু সমালোচকের দাবি। লেখক ঠাট্টা করেন।
The number of visitors has fallen since the labels were removed. | NOT GIVEN / YES / NO | Nothing is said about numbers. | সংখ্যা নিয়ে কিছু বলা নেই।
Good texts for a museum do not have to be expensive. | YES / NO / NOT GIVEN | The person costs less than a new lamp. | সেই মানুষের খরচ বাতির চেয়েও কম।
"It is a pot." Why is this sentence so short? | to make fun of the word mystery / to describe the object exactly / to save space | After the big word mystery, the plain sentence is funny. | Mystery-র মতো বড় শব্দের পরে সাদামাটা sentence-টা মজার।
Which word introduces a concession? | admittedly / therefore / moreover | Admittedly means: I accept that this is true. | Admittedly মানে: মানছি, এটা সত্যি।
"The so-called expert" means that the writer | doubts that he is one / respects him / knows him well | So-called shows doubt. | So-called সন্দেহ দেখায়।`,
  }),
  advanced(6, ["Reading: long sentences, step by step", "Reading: লম্বা sentence, ধাপে ধাপে"], 30, {
    why: t("In Passage 3 a sentence may have fifty words. You do not have to read it faster. You have to find its skeleton.", "Passage 3-এ একটা sentence-এ পঞ্চাশটা শব্দ থাকতে পারে। জোরে পড়তে হবে না। কঙ্কালটা খুঁজতে হবে।"),
    points: [
      point("Find the main verb first. Everything between two commas, and everything after who, which or that, can wait.", "আগে মূল verb খুঁজুন। দুই comma-র মাঝের সব, আর who, which, that-এর পরের সব অপেক্ষা করতে পারে।"),
      point("Long subjects hide the verb: The idea that a city whose streets are empty at night must be dangerous is wrong. Skeleton: The idea is wrong.", "লম্বা subject verb-কে লুকায়: The idea that a city whose streets are empty at night must be dangerous is wrong। কঙ্কাল: The idea is wrong।"),
      point("Sentences that begin with Not only, Hardly, Only when or Never turn the order round: Only when the rain stopped did they see the damage.", "Not only, Hardly, Only when বা Never দিয়ে শুরু হলে ক্রম উল্টে যায়: Only when the rain stopped did they see the damage।"),
      point("Twenty minutes for each passage: two to read the questions, eight for the first reading, ten for the answers. If one question takes more than a minute, guess, mark it and go on.", "প্রতি passage বিশ মিনিট: প্রশ্ন দেখতে দুই, প্রথমবার পড়তে আট, উত্তরে দশ। একটা প্রশ্নে এক মিনিটের বেশি লাগলে আন্দাজ করে চিহ্ন দিয়ে এগিয়ে যান।"),
    ],
    worked: ["What is wrong? \"The belief that children who begin to read later than others will never catch up with them, which many parents share, has been disproved.\"", "The belief has been disproved.", [
      ["Take away which many parents share. It stands between commas.", "Which many parents share বাদ দিন। দুই comma-র মাঝে আছে।"],
      ["Take away that children ... with them. It only says which belief.", "That children ... with them বাদ দিন। শুধু বলে কোন বিশ্বাস।"],
      ["What is left is the skeleton: The belief has been disproved. So late readers can catch up.", "যা থাকে তা কঙ্কাল: The belief has been disproved। মানে দেরিতে শুরু করলেও ধরে ফেলা যায়।"]]],
    practice: `
The letters that the soldiers wrote to their families during the long winter, most of which never arrived, ___ now in an archive. | are / is / was | The subject is letters. | Subject হলো letters।
"Hardly had the train left when the bridge collapsed." What happened first? | The train left. / The bridge collapsed. / Both at the same time. | Hardly had A when B: first A, then at once B. | Hardly had A when B: আগে A, সাথে সাথে B।
"Only after her death did her paintings become famous." Was she famous during her life? | no / yes / we do not know | Only after her death: not before. | Only after her death মানে আগে নয়।
"What surprised the team was not that the bees came back but how soon." What was surprising? | the speed / the return / the number | Not A but B: B is the point. | Not A but B মানে আসল কথা B।
"Far from ruining the village, the road saved it." The road | helped the village. / ruined the village. / was far from the village. | Far from doing: the opposite of doing. | Far from doing মানে করার ঠিক উল্টো।
"Had it not been for the fog, they would have been seen." Were they seen? | no / yes / perhaps | There was fog, so they were not seen. | কুয়াশা ছিল, তাই দেখা যায়নি।
"Few, if any, of these claims have been tested." How many have been tested? | almost none / a few / most | Few, if any: perhaps none at all. | Few, if any মানে হয়তো একটাও না।
Not only ___ cheaper, but it also lasts longer. | is it / it is / it has | After Not only the verb comes before the subject. | Not only-র পরে verb আগে, subject পরে।`,
  }),

  /* Writing */
  advanced(7, ["Writing Task 2: from a list of reasons to one argument", "Writing Task 2: কারণের তালিকা থেকে একটা যুক্তি"], 45, {
    why: t("An essay at 7 gives reasons. An essay at 8 thinks them through: how it works, where it leads and where it stops being true.", "7-এর essay কারণ দেয়। 8-এর essay তা ভেবে শেষ করে: কীভাবে কাজ করে, কোথায় নিয়ে যায়, কোথায় গিয়ে আর সত্যি থাকে না।"),
    points: [
      point("Build each paragraph in four steps: claim, how it works, a concrete case, the limit or the consequence.", "প্রতিটা paragraph চার ধাপে গড়ুন: দাবি, কীভাবে কাজ করে, নির্দিষ্ট একটা ঘটনা, সীমা বা ফল।"),
      point("Two ideas with depth beat four ideas without it. 270 to 300 words are enough.", "গভীর দুটো ভাবনা অগভীর চারটার চেয়ে ভালো। ২৭০ থেকে ৩০০ শব্দই যথেষ্ট।"),
      point("Let the other side speak at its best, and then show what it has overlooked. Nobody is convinced by a weak opponent.", "উল্টো পক্ষকে সবচেয়ে ভালোভাবে বলতে দিন, তারপর দেখান কী এড়িয়ে গেছে। দুর্বল প্রতিপক্ষকে হারিয়ে কাউকে বোঝানো যায় না।"),
      point("Be exact about your position: not I agree, but I agree for large cities, or provided that ...", "অবস্থান নিখুঁত করুন: শুধু I agree নয়, বরং I agree for large cities, বা provided that ..."),
    ],
    worked: ["Claim: Public libraries should stay open at night. Write the rest of the paragraph.", "Libraries should stay open late because the people who need them most are those who work during the day. A student in a crowded flat has no other quiet room, and a mother who cleans offices until six finds the door locked. In one or two branches this could be tested at little cost. It would not make sense in every village, but in a large city an empty reading room at nine in the evening is simply a waste.", [
      ["Claim: the first sentence says why, not only what.", "দাবি: প্রথম sentence শুধু কী নয়, কেন তা-ও বলে।"],
      ["Two concrete people show how it works. No statistics are needed.", "দুজন নির্দিষ্ট মানুষ দেখায় ব্যাপারটা কীভাবে কাজ করে। পরিসংখ্যান লাগে না।"],
      ["The limit, not in every village, makes the writer more believable, not less.", "সীমাটা, প্রতিটা গ্রামে নয়, লেখককে কম নয়, বেশি বিশ্বাসযোগ্য করে।"]]],
    slips: [
      slip("There are many advantages and disadvantages of this topic.", "The main benefit is speed, but it comes at a price.", "The first sentence says nothing. Every essay could begin like that.", "প্রথম sentence কিছুই বলে না। যেকোনো essay এভাবে শুরু হতে পারে।"),
      slip("According to a recent survey, 78% of people agree with this.", "Most people who have waited for a late bus would agree.", "Invented numbers convince nobody. An everyday observation is honest and works better.", "বানানো সংখ্যায় কেউ বিশ্বাস করে না। রোজকার অভিজ্ঞতা সৎ, কাজও বেশি করে।"),
    ],
    practice: `
Which sentence goes deepest? | Free buses help the poor, because a cleaner who starts at five has no other way to work. / Free buses are good for poor people. / Free buses have many advantages for society. | It names a person and a reason. | একজন মানুষ আর একটা কারণ আছে।
Which sentence states a limit? | This holds for cities, but hardly for farms. / This is very important for cities. / This is true in all cases. | At 8 you show where your claim ends. | 8-এ দেখাতে হয় দাবিটা কোথায় শেষ।
A good paragraph has ___ main idea. | one / two / three | One idea, thought through to the end. | একটাই ভাবনা, শেষ পর্যন্ত ভাবা।
I would support the plan, ___ that small shops are protected. | provided / although / despite | Provided that gives a condition. | Provided that শর্ত দেয়।
Supporters have a point, but they ___ the cost. | overlook / oversee / look over | To overlook is not to notice. | Overlook মানে খেয়াল না করা।
It is often argued that homework builds discipline. ___, the evidence is thin. | However / Therefore / For example | The second sentence goes against the first. | দ্বিতীয়টা প্রথমটার উল্টো।
* Despite of the cost, the plan is worth it. | =Despite the cost, the plan is worth it.;In spite of the cost, the plan is worth it. | Despite stands without of. | Despite-এর পরে of বসে না।
* This will give a big effect to the children. | =This will have a big effect on the children. | Have an effect on. | ঠিক রূপ: have an effect on।`,
    task: write(120, ["Write one body paragraph of at least 120 words: Should mobile phones be banned in schools? Use the four steps: claim, how it works, a concrete case, a limit.", "কমপক্ষে ১২০ শব্দের একটা body paragraph লিখুন: স্কুলে কি mobile phone নিষিদ্ধ হওয়া উচিত? চার ধাপ ব্যবহার করুন: দাবি, কীভাবে কাজ করে, নির্দিষ্ট ঘটনা, সীমা।"],
      [["My first sentence makes a claim and gives the reason.", "প্রথম sentence-এ দাবি আর কারণ দুটোই আছে।"], ["There is one person or place that the reader can see.", "একজন মানুষ বা জায়গা আছে যা পাঠক চোখে দেখতে পায়।"], ["I say where my claim is no longer true.", "দাবিটা কোথায় আর সত্যি নয় তা বলেছি।"]],
      "The strongest case for a ban is that a telephone costs attention even when nobody is using it. A pupil who knows that a message may arrive at any moment keeps one ear open for it, and what is left for the lesson is a divided mind. Teachers describe the same scene again and again: a class is discussing a poem, something buzzes in a bag, and thirty heads turn. The thread is lost, and it takes minutes to pick it up again. In the break the effect is more subtle, but perhaps more serious, since children who are looking at a screen do not learn how to begin a conversation or end a quarrel. I would not extend the rule to older students, who have to learn to manage their own distractions before they leave, but for those under fourteen a locked drawer is a kindness.",
      "নিষেধাজ্ঞার সবচেয়ে জোরালো যুক্তি হলো, কেউ ব্যবহার না করলেও phone মনোযোগ কেড়ে নেয়। যে ছাত্র জানে যেকোনো মুহূর্তে বার্তা আসতে পারে সে একটা কান খোলা রাখে, আর ক্লাসের জন্য থাকে ভাগ হয়ে যাওয়া মন। শিক্ষকরা বারবার একই দৃশ্যের কথা বলেন: ক্লাসে কবিতা নিয়ে আলোচনা চলছে, ব্যাগে কিছু একটা কাঁপল, আর ত্রিশটা মাথা ঘুরে গেল। সুতো ছিঁড়ে যায়, আবার ধরতে কয়েক মিনিট। বিরতিতে প্রভাবটা সূক্ষ্ম, কিন্তু হয়তো আরও গুরুতর, কারণ screen-এ তাকিয়ে থাকা শিশু কথা শুরু করতে বা ঝগড়া মেটাতে শেখে না। বড় ছাত্রদের বেলায় নিয়মটা বাড়াতাম না, স্কুল ছাড়ার আগে তাদের নিজেদের মনোযোগ সামলানো শিখতে হবে, কিন্তু চৌদ্দর নিচে একটা তালা দেওয়া drawer আসলে দয়া।"),
  }),
  advanced(8, ["Writing: exact words, and fewer of them", "Writing: নিখুঁত শব্দ, আর কম শব্দ"], 40, {
    why: t("Band 8 vocabulary is not longer vocabulary. It is the word that fits, next to the words it usually lives with.", "Band 8-এর শব্দ লম্বা শব্দ নয়। যে শব্দটা মানায় সেটা, আর তার পাশে যেসব শব্দ সাধারণত থাকে।"),
    points: [
      point("Replace very + adjective by one exact word: very tired, exhausted; very important, vital; very big, vast.", "Very + adjective-এর বদলে একটা নিখুঁত শব্দ: very tired হলে exhausted, very important হলে vital, very big হলে vast।"),
      point("Learn the partner words.", "সাথে বসা শব্দসহ শিখুন।", [], { table: { head: ["Verb", "Partner"], rows: [["raise", "awareness, a question, taxes"], ["meet", "a need, a deadline, a demand"], ["pose", "a threat, a risk, a problem"], ["bear", "the cost, the responsibility"], ["widen", "the gap, the choice"]] } }),
      point("Hedge what you cannot prove: tends to, is likely to, in many cases, to some extent. But only once in a sentence.", "যা প্রমাণ করতে পারবেন না তা নরম করুন: tends to, is likely to, in many cases, to some extent। তবে এক sentence-এ একবারই।"),
      point("Cut empty words: in today's modern world, it is a well-known fact that, each and every. The examiner reads them a hundred times a day.", "ফাঁকা কথা কাটুন: in today's modern world, it is a well-known fact that, each and every। Examiner দিনে একশোবার পড়েন।"),
    ],
    slips: [
      slip("In this modern era of science and technology, the pollution is a burning issue.", "Air pollution shortens lives in every large city.", "Memorised openings lower the mark, because the examiner knows them all.", "মুখস্থ শুরু নম্বর কমায়, কারণ examiner সবগুলো চেনেন।"),
      slip("The government should take proper steps.", "The government should limit the number of cars in the centre.", "Proper steps could be anything. Name the step.", "Proper steps যেকোনো কিছু হতে পারে। পদক্ষেপটার নাম বলুন।"),
    ],
    practice: `
Plastic bags ___ a serious threat to sea animals. | pose / make / do | Pose a threat is the natural pair. | স্বাভাবিক জোড়া: pose a threat।
The new homes will not ___ the demand. | meet / reach / catch | Meet a demand, a need, a deadline. | জোড়া: meet a demand, a need, a deadline।
Rising rents have ___ the gap between rich and poor. | widened / largened / grown | One widens or narrows a gap. | জোড়া: widen বা narrow a gap।
Taxpayers will have to ___ the cost. | bear / carry on / hold | Bear the cost means pay it in the end. | Bear the cost মানে শেষে খরচটা বহন করা।
Campaigns have raised ___ of the problem. | =awareness | Raise awareness of something. | ঠিক রূপ: raise awareness of something।
Which sentence is hedged well? | Young drivers tend to take more risks. / Young drivers always take risks. / It may possibly perhaps be risky. | One hedge is enough. | একবার নরম করাই যথেষ্ট।
One exact word for "very important": | vital / big / interesting | Vital comes from the word for life. | Vital শব্দটার মূলে আছে জীবন।
* The number of crimes has been raised since 2020. | =The number of crimes has risen since 2020. | Numbers rise by themselves. Somebody raises something. | সংখ্যা নিজে rise করে। কেউ কিছু raise করে।
* People should be more aware about the danger. | =People should be more aware of the danger. | Aware of. | ঠিক রূপ: aware of।`,
    use: t("Take your last essay. Underline every very, every thing and every good or bad, and find an exact word for each. Then cut ten words without losing an idea.", "শেষ essay-টা নিন। প্রতিটা very, thing, good বা bad-এর নিচে দাগ দিন, প্রতিটার নিখুঁত শব্দ খুঁজুন। তারপর কোনো ভাবনা না হারিয়ে দশটা শব্দ কাটুন।"),
  }),
  advanced(9, ["Writing Task 1: choose, group, compare", "Writing Task 1: বাছাই, ভাগ, তুলনা"], 45, {
    why: t("Everybody describes the numbers. At band 8 you choose the few that matter and put together what belongs together.", "সংখ্যা সবাই বর্ণনা করে। Band 8-এ গুরুত্বপূর্ণ কয়েকটা বাছতে হয়, আর যা একসাথে যায় তা একসাথে রাখতে হয়।"),
    points: [
      point("Before you write, sort the lines or rows into two groups: those that rose and those that fell, the large and the small, the steady and the changing.", "লেখার আগে রেখা বা সারিগুলো দুই দলে ভাগ করুন: যা বেড়েছে আর যা কমেছে, বড় আর ছোট, স্থির আর বদলানো।"),
      point("Overview without numbers, in two sentences. It is the most important paragraph of the report.", "Overview-তে সংখ্যা নয়, দুটো sentence। Report-এর সবচেয়ে জরুরি paragraph।"),
      point("Vary how you give a figure: a third, one in five, three times as high as, just under half, ahead of, followed by.", "সংখ্যা নানাভাবে বলুন: a third, one in five, three times as high as, just under half, ahead of, followed by।"),
      point("Be careful with per cent and percentage points: from 20% to 30% is ten percentage points, but an increase of half.", "Per cent আর percentage points-এ সাবধান: 20% থেকে 30% মানে দশ percentage point, কিন্তু বৃদ্ধি অর্ধেক।"),
    ],
    worked: ["Bread 40, rice 38, fish 12, cheese 9 (kg per person). Write one sentence that groups them.", "Bread and rice were eaten in almost equal amounts, at around 40 kg per person, whereas the figures for fish and cheese were only about a quarter as high.", [
      ["Two numbers are close: put them together with almost equal.", "দুটো সংখ্যা কাছাকাছি: almost equal দিয়ে একসাথে রাখুন।"],
      ["The other two are small: one comparison for both.", "বাকি দুটো ছোট: দুটোর জন্য একটাই তুলনা।"],
      ["Whereas joins the groups in one sentence.", "Whereas দুই দলকে এক sentence-এ জোড়ে।"]]],
    practice: `
20 in 2010, 60 in 2020. The figure | tripled. / doubled. / rose by 60%. | Three times as high. | তিন গুণ হয়েছে।
From 40% to 50% is a rise of ten ___. | percentage points / per cent / numbers | Per cent would be wrong: it is 25 per cent of 40. | Per cent ভুল হতো: 40-এর 25 per cent বেড়েছে।
Which sentence belongs in the overview? | Sales rose in all regions, most of all in the south. / Sales in the south were 4,215 in May. / I think sales rose because of the weather. | A main feature, without exact numbers and without reasons. | মূল বৈশিষ্ট্য, সঠিক সংখ্যা বা কারণ ছাড়া।
Tea cost 2 euros and coffee 4. Coffee was ___ as expensive as tea. | twice / two times more / double | Twice as expensive as. | ঠিক রূপ: twice as expensive as।
Spain came first, ___ by Italy and Greece. | followed / following / follows | Followed by lists the next ones. | Followed by দিয়ে পরেরগুলো আসে।
49% of the students: ___ half of them | just under / well over / exactly | 49 is a little less than 50. | 49 হলো 50-এর একটু কম।
The figures for A, B and C were 10, 20 and 30 ___. | =respectively | It links each number to its letter, in the same order. | একই ক্রমে প্রতিটা সংখ্যা প্রতিটা অক্ষরের সাথে জোড়ে।
* The amount of visitors rose. | =The number of visitors rose. | Visitors can be counted: number, not amount. | দর্শক গোনা যায়: number, amount নয়।
* Sales increased to 20%, from 100 to 120. | =Sales increased by 20%, from 100 to 120. | By for the difference, to for the new level. | পার্থক্যে by, নতুন মাত্রায় to।`,
    task: write(150, ["Write a full report. Hours of television a day, by age, 2010 and 2025. Under 18: 2.5 and 1.0. 18 to 35: 2.8 and 1.2. 36 to 60: 3.4 and 3.0. Over 60: 4.6 and 5.1.", "পুরো report লিখুন। বয়স অনুযায়ী দিনে কত ঘণ্টা television, 2010 আর 2025। ১৮-এর নিচে: 2.5 আর 1.0। ১৮ থেকে ৩৫: 2.8 আর 1.2। ৩৬ থেকে ৬০: 3.4 আর 3.0। ৬০-এর ওপরে: 4.6 আর 5.1।"],
      [["I put the age groups into two larger groups.", "বয়সের দলগুলো দুটো বড় দলে ভাগ করেছি।"], ["My overview has no numbers.", "Overview-তে কোনো সংখ্যা নেই।"], ["I compared the groups, not only the years.", "শুধু বছর নয়, দলগুলোর মধ্যেও তুলনা করেছি।"]],
      "The figures compare how many hours a day four age groups spent watching television in 2010 and in 2025. Overall, television lost most of its younger audience during this period, while older people remained loyal to it. As a result, the difference between the generations became far greater than it had been. In 2010, those under 18 and those between 18 and 35 watched for a similar length of time, at 2.5 and 2.8 hours respectively. By 2025 both figures had fallen by more than half, to about an hour a day. The picture is different for the two older groups. People aged 36 to 60 reduced their viewing only slightly, from 3.4 to 3.0 hours. The over-60s, who had already been the keenest viewers in 2010 with 4.6 hours, were the only group to watch more in 2025, when the figure reached 5.1 hours. This means that they now spent about five times as long in front of the screen as the youngest group, whereas in 2010 it had been less than twice as long.",
      "সংখ্যাগুলো তুলনা করে 2010 আর 2025-এ চার বয়সের দল দিনে কত ঘণ্টা television দেখেছে। মোটের ওপর, এই সময়ে television কমবয়সী দর্শকের বেশির ভাগ হারিয়েছে, বয়স্করা সাথে থেকেছে। ফলে প্রজন্মের পার্থক্য আগের চেয়ে অনেক বেড়েছে। 2010-এ ১৮-এর নিচে আর ১৮ থেকে ৩৫, দুই দলই প্রায় একই সময় দেখত, যথাক্রমে 2.5 আর 2.8 ঘণ্টা। 2025-এ দুটোই অর্ধেকের বেশি কমে দিনে প্রায় এক ঘণ্টা। বড় দুই দলের ছবি আলাদা। ৩৬ থেকে ৬০ সামান্যই কমিয়েছে, 3.4 থেকে 3.0। ৬০-এর ওপরের দল 2010-এই সবচেয়ে বেশি দেখত, 4.6 ঘণ্টা, আর শুধু তারাই 2025-এ বেশি দেখেছে, 5.1 ঘণ্টা। মানে এখন সবচেয়ে ছোট দলের প্রায় পাঁচ গুণ সময় screen-এর সামনে, 2010-এ যা ছিল দুই গুণেরও কম।"),
  }),

  /* Speaking */
  advanced(10, ["Speaking Part 3: thinking aloud", "Speaking Part 3: মুখে মুখে ভাবা"], 35, {
    why: t("In Part 3 the examiner wants to see how far you can go. Short, safe answers keep you at 6, even without a mistake.", "Part 3-এ examiner দেখতে চান আপনি কতদূর যেতে পারেন। ছোট, নিরাপদ উত্তর নির্ভুল হলেও 6-এ আটকে রাখে।"),
    points: [
      point("Four moves make a full answer: say what you think, explain it, look at it from another side, come back to your point.", "চার চালে পুরো উত্তর: কী ভাবেন বলুন, ব্যাখ্যা করুন, অন্য দিক থেকে দেখুন, নিজের কথায় ফিরুন।"),
      point("Generalise: on the whole, by and large, it tends to be the case that, generally speaking.", "সাধারণ কথা বলুন: on the whole, by and large, it tends to be the case that, generally speaking।"),
      point("Speculate: I suspect that, it might well be that, I wouldn't be surprised if, had it not been for.", "অনুমান করুন: I suspect that, it might well be that, I wouldn't be surprised if, had it not been for।"),
      point("Questions you have never thought about are the best ones. Say so, and think aloud: I've never really considered that. My first thought would be ...", "যে প্রশ্ন নিয়ে কখনো ভাবেননি সেটাই সেরা। সেটা বলুন, আর মুখে মুখে ভাবুন: I've never really considered that. My first thought would be ..."),
    ],
    worked: ["Why do people follow fashion?", "On the whole, I'd say it's about belonging rather than beauty. If everyone at work wears the same shoes, you feel slightly outside without them. Having said that, there are people who use fashion to stand out, teenagers especially. But even they usually end up looking like their friends, which rather proves the point.", [
      ["On the whole, I'd say: a general view, not too strong.", "On the whole, I'd say: সাধারণ মত, বেশি জোর নয়।"],
      ["Having said that opens the other side.", "Having said that অন্য দিকটা খোলে।"],
      ["Which rather proves the point brings the answer home, with a smile.", "Which rather proves the point হাসিমুখে উত্তরটা গুছিয়ে শেষ করে।"]]],
    practice: `
Which phrase opens the other side? | Having said that, / That's why / In other words, | Having said that means: but it is also true that. | Having said that মানে: তবে এটাও সত্যি।
I ___ that people will simply get used to it. | suspect / doubt it / know maybe | I suspect means I think it is probable. | I suspect মানে আমার মনে হয় সম্ভবত।
I wouldn't be surprised ___ shops disappeared altogether. | =if | I wouldn't be surprised if + past form. | I wouldn't be surprised if, তারপর past form।
By and ___, people are more honest than we think. | large / big / far | By and large means in general. | By and large মানে মোটের ওপর।
"That's an interesting question." What should come next, at once? | a real answer / a long silence / the same sentence again | Used once it gives you time. Used every time it sounds learnt. | একবার বললে সময় দেয়। প্রতিবার বললে মুখস্থ শোনায়।
How long is a good answer in Part 3? | about 30 to 45 seconds / five seconds / three minutes | Four or five sentences. | চার-পাঁচটা sentence।
It ___ well be that our children will laugh at us. | =might;may;could | Might well means quite probably. | Might well মানে বেশ সম্ভব।
* I am agree with this idea, to some extent. | =I agree with this idea, to some extent. | Agree is a verb: I agree. | Agree নিজেই verb: I agree।
* It depends of the person. | =It depends on the person. | Depend on. | ঠিক রূপ: depend on।`,
    task: speak([10, 60], ["Answer with all four moves: Do people today have less patience than their grandparents had?", "চারটা চাল দিয়েই উত্তর দিন: আজকের মানুষের ধৈর্য কি দাদা-দাদির চেয়ে কম?"],
      [["I gave a general view first.", "আগে সাধারণ একটা মত দিয়েছি।"], ["I looked at the other side.", "অন্য দিকটাও দেখেছি।"], ["I came back to my point at the end.", "শেষে নিজের কথায় ফিরেছি।"]],
      "By and large, I think they do, though I'd say it's the world that has changed rather than people themselves. If you can have a film, a meal and an answer within seconds, waiting for a bus starts to feel like an insult. My grandfather wrote letters and expected a reply in three weeks. I get nervous after three minutes. Having said that, I'm not sure our grandparents were patient by choice. They simply had no alternative. And there are things that people still wait for quite happily, like a table in a good restaurant or a new telephone. So perhaps we haven't lost our patience. We've just become more selective about what deserves it.",
      "মোটের ওপর মনে হয় তাই, তবে বলব মানুষ নয়, বদলেছে পৃথিবীটা। কয়েক সেকেন্ডে film, খাবার আর উত্তর পেলে bus-এর জন্য অপেক্ষা অপমান মনে হতে শুরু করে। দাদা চিঠি লিখে তিন সপ্তাহে উত্তর আশা করতেন। আমি তিন মিনিট পরেই অস্থির। তবে এটাও ঠিক, দাদা-দাদিরা ইচ্ছে করে ধৈর্যশীল ছিলেন কি না নিশ্চিত নই। ওঁদের আর উপায় ছিল না। আর কিছু জিনিসের জন্য মানুষ এখনও খুশি মনে অপেক্ষা করে, যেমন ভালো restaurant-এ একটা table বা নতুন phone। তাই হয়তো ধৈর্য হারাইনি। শুধু কোনটা এর যোগ্য তা বেছে নিতে শিখেছি।"),
  }),
  advanced(11, ["Speaking: sounding natural", "Speaking: স্বাভাবিক শোনানো"], 35, {
    why: t("Fluency at 8 does not mean speaking fast. It means speaking in groups of words, with the weight on the right ones.", "8-এর fluency মানে জোরে বলা নয়। মানে শব্দের গুচ্ছে কথা বলা, আর ঠিক শব্দে জোর দেওয়া।"),
    points: [
      point("Pause between ideas, never inside a phrase. When I was a child | we used to spend every summer | at my uncle's place.", "ভাবনার মাঝে থামুন, phrase-এর ভেতরে কখনো নয়। When I was a child | we used to spend every summer | at my uncle's place।"),
      point("Stress the word that is new. I didn't buy the red one. I bought the BLUE one.", "নতুন তথ্যের শব্দে জোর দিন। I didn't buy the red one. I bought the BLUE one।"),
      point("Natural helpers, used lightly: actually, to be honest, I mean, sort of, the thing is. One or two in an answer are plenty.", "স্বাভাবিক সহায়ক শব্দ, হালকা হাতে: actually, to be honest, I mean, sort of, the thing is। এক উত্তরে এক-দুটোই যথেষ্ট।"),
      point("Correct yourself once and go on: He go, he goes there every week. Good speakers do this all the time.", "একবার নিজেকে শুধরে এগিয়ে যান: He go, he goes there every week। ভালো বক্তারা সবসময়ই করেন।"),
      point("For Bangla speakers: keep v and b, s and sh, and short and long vowels apart. Ship is not sheep, and very is not berry.", "বাংলাভাষীদের জন্য: v আর b, s আর sh, ছোট আর লম্বা স্বর আলাদা রাখুন। Ship আর sheep এক নয়, very আর berry-ও নয়।"),
    ],
    practice: `
Where can you pause? "When the rain stopped we went outside." | after stopped / after the / after went | Between two ideas. | দুই ভাবনার মাঝে।
"I didn't say he stole it. I said he BORROWED it." Why is borrowed loud? | It is the new information. / It is the longest word. / It is a verb. | New information carries the weight. | নতুন তথ্যেই জোর পড়ে।
@I've never been there, actually. >> What does actually do here? | It gently corrects what the other person thought. / It means now. / It shows that the speaker is angry. | Actually never means at present. | Actually মানে কখনোই এখন নয়।
@He lives on a ship. >> You hear | ship / sheep / chip | A short i. | ছোট i।
@It was a very old van. >> You hear | van / ban / than | Teeth on the lip for v. | v-তে দাঁত ঠোঁটে।
@The thing is, I can't really afford it. >> What is coming after "the thing is"? | the real reason / a list of things / a question | The thing is introduces the problem. | The thing is-এর পরে আসল সমস্যাটা আসে।
To be ___, I'd rather stay at home. | =honest;frank;fair | To be honest opens a personal view. | To be honest দিয়ে নিজের মনের কথা শুরু হয়।
You made a small mistake. What is best? | Correct it once and go on. / Stop and say sorry. / Begin the whole answer again. | Examiners do not mind a quick correction. | দ্রুত একবার শুধরে নিলে examiner কিছু মনে করেন না।`,
    task: speak([15, 60], ["Talk for a minute about something you do every evening. Record it. Then listen and mark every pause: is it between ideas or inside a phrase?", "রোজ সন্ধ্যায় যা করেন তা নিয়ে এক মিনিট বলুন। Record করুন। তারপর শুনে প্রতিটা বিরতি দেখুন: ভাবনার মাঝে, নাকি phrase-এর ভেতরে?"],
      [["My pauses are between ideas.", "বিরতিগুলো ভাবনার মাঝে।"], ["I stressed the important words.", "জরুরি শব্দে জোর দিয়েছি।"], ["I used one or two natural helpers, not more.", "এক-দুটো সহায়ক শব্দ বলেছি, বেশি নয়।"]],
      "Most evenings, once I've eaten, I go for a walk. It's nothing special, really, just twenty minutes round the block. The thing is, I sit at a desk all day, and if I don't get out I can't sleep. I usually take the same route, past the tea stall and the mosque and back along the canal, and I've got to know quite a few people that way. There's an old man who sits outside his gate with a radio, and he always asks me what I've learnt today. At first I thought it was a joke. Now I actually try to have an answer ready. To be honest, I think that's done more for me than the walking.",
      "বেশির ভাগ সন্ধ্যায় খাওয়ার পর হাঁটতে বেরোই। বিশেষ কিছু নয় আসলে, পাড়াটা ঘুরে বিশ মিনিট। ব্যাপার হলো, সারাদিন desk-এ বসে থাকি, না বেরোলে ঘুম আসে না। সাধারণত একই পথে যাই, চায়ের দোকান আর মসজিদ পেরিয়ে খালের ধার দিয়ে ফেরা, আর এভাবে বেশ কজনের সাথে চেনা হয়ে গেছে। এক বৃদ্ধ radio নিয়ে দরজার বাইরে বসে থাকেন, সবসময় জিজ্ঞেস করেন আজ কী শিখলে। প্রথমে ভেবেছি ঠাট্টা। এখন সত্যিই একটা উত্তর তৈরি রাখার চেষ্টা করি। সত্যি বলতে, হাঁটার চেয়ে ওটাই বোধহয় বেশি কাজে দিয়েছে।"),
  }),
  advanced(12, ["Speaking Part 2: a story with a shape", "Speaking Part 2: গোছানো একটা গল্প"], 35, {
    why: t("Four points answered one after another sound like a form. A band 8 talk has a beginning that makes one curious and an end that means something.", "চারটা point একটার পর একটা বললে form পূরণের মতো শোনায়। Band 8-এর কথায় এমন শুরু থাকে যা কৌতূহল জাগায়, আর এমন শেষ যার একটা অর্থ আছে।"),
    points: [
      point("In your minute of notes, write only four things: how it starts, what went differently than expected, one small detail, what it means to you now.", "নোটের এক মিনিটে শুধু চারটা জিনিস লিখুন: শুরু কীভাবে, কী অন্য রকম হলো, একটা ছোট খুঁটিনাটি, এখন আপনার কাছে এর মানে কী।"),
      point("Mix your past forms: I was walking home when ..., I'd forgotten ..., I used to ..., we'd sit there for hours.", "অতীতের রূপ মেশান: I was walking home when ..., I'd forgotten ..., I used to ..., we'd sit there for hours।"),
      point("One small detail is worth ten adjectives: not a beautiful old house, but a house where every door had been painted blue.", "একটা ছোট খুঁটিনাটি দশটা adjective-এর সমান: a beautiful old house নয়, বরং a house where every door had been painted blue।"),
      point("If you have finished and there is still time, look back: If it happened today, I'd probably ...", "কথা শেষ অথচ সময় বাকি থাকলে পেছনে তাকান: If it happened today, I'd probably ..."),
    ],
    practice: `
Which beginning makes people curious? | I nearly didn't go that day. / I am going to talk about a trip. / My topic is a trip that I enjoyed. | It opens a question: why not? | একটা প্রশ্ন জাগায়: কেন?
I ___ home when I heard the music. | was walking / walked / have walked | The long action, interrupted by the short one. | লম্বা কাজ, মাঝে ছোট একটা ঘটনা।
When we arrived, everybody had already ___. | =left;gone | Past perfect: it happened earlier. | Past perfect: আগেই ঘটেছে।
Every evening we'd ___ on the roof and count the kites. | =sit;stand;lie;be | We'd + plain form: a habit in the past. | We'd + মূল রূপ: অতীতের অভ্যাস।
Which detail is strongest? | She kept every letter in a biscuit tin. / She was a very nice person. / She had many good qualities. | One can see the tin. | কৌটাটা চোখে দেখা যায়।
Which ending is best? | I still have the ticket in my wallet. / That's all. / Thank you, I have finished. | It shows what the day means to you. | দিনটার অর্থ বোঝায়।
If it happened today, I ___ probably laugh. | =would;'d | If + past form, would + plain form. | If + past form, তারপর would + মূল রূপ।
* I was used to go there every summer. | =I used to go there every summer. | Used to go: a habit in the past. | অতীতের অভ্যাস: used to go।
* It was the first time I saw the sea in my life, I had never saw it before. | =It was the first time I had seen the sea in my life, I had never seen it before.;It was the first time I had seen the sea in my life. I had never seen it before.;It was the first time I saw the sea in my life, I had never seen it before.;It was the first time I saw the sea in my life. I had never seen it before. | Had never seen: see, saw, seen. | ঠিক রূপ: had never seen।`,
    task: speak([60, 120], ["Describe a small thing that somebody did for you and that you have never forgotten. You should say who it was, what the person did, when it happened, and explain why you still remember it.", "ছোট একটা কাজের কথা বলুন যা কেউ আপনার জন্য করেছিল আর আপনি কখনো ভোলেননি। বলুন কে, কী করেছিলেন, কখন, আর কেন এখনও মনে আছে।"],
      [["My first sentence makes the listener curious.", "প্রথম sentence-এ কৌতূহল জাগে।"], ["There is one detail that one can see.", "চোখে দেখা যায় এমন একটা খুঁটিনাটি আছে।"], ["I used three different past forms.", "অতীতের তিনটা আলাদা রূপ ব্যবহার করেছি।"], ["The end says what it means to me now.", "শেষে বলেছি এখন এর মানে কী।"]],
      "I don't even know the name of the person I'd like to talk about. It must have been about eight years ago. I was on my way to the most important job interview of my life, and I'd been standing at the bus stop for so long that my shirt was wet through. It was the middle of the monsoon, and I'd forgotten my umbrella, of all days. There was a man selling vegetables next to the stop. He'd been watching me, I think, because suddenly he got up, pulled the plastic sheet off his own stall and held it over my head. His tomatoes were getting soaked, and he didn't seem to care in the least. I told him he really didn't have to do that, and he said, \"They'll dry. Your paper won't.\" I hadn't even noticed that I was holding my certificates in my hand. Anyway, the bus came, I got the job, and when I went back a week later to thank him, there was somebody else in his place. I looked for him for months. Looking back, what strikes me is how little he had and how quickly he decided. He didn't think it over. I've done quite a few favours since then, but I nearly always catch myself working out what they'll cost me. If I met him today, I'd probably just buy every tomato he had.",
      "যাঁর কথা বলব তাঁর নামও জানি না। প্রায় আট বছর আগের কথা। জীবনের সবচেয়ে জরুরি চাকরির interview-তে যাচ্ছিলাম, bus stop-এ এতক্ষণ দাঁড়িয়ে যে shirt ভিজে চুপচুপে। ভরা বর্ষা, আর সেদিনই ছাতা ভুলেছি। পাশে একজন সবজি বেচছিলেন। বোধহয় আমাকে দেখছিলেন, কারণ হঠাৎ উঠে নিজের দোকানের plastic-এর চাদরটা টেনে আমার মাথার ওপর ধরলেন। তাঁর টমেটো ভিজছিল, কোনো পরোয়াই নেই। বললাম সত্যিই দরকার নেই, উনি বললেন, \"ওগুলো শুকাবে। তোমার কাগজ শুকাবে না।\" খেয়ালই করিনি যে হাতে certificate ধরে আছি। যাই হোক, bus এলো, চাকরি পেলাম, এক সপ্তাহ পরে ধন্যবাদ দিতে গিয়ে দেখি তাঁর জায়গায় অন্য কেউ। কয়েক মাস খুঁজেছি। এখন ভাবলে অবাক লাগে, কত কম ছিল তাঁর, আর কত দ্রুত সিদ্ধান্ত নিলেন। ভাবেনওনি। এরপর অনেকের উপকার করেছি, কিন্তু প্রায় সবসময় ধরা পড়ি মনে মনে হিসাব করছি আমার কত খরচ হবে। আজ দেখা হলে হয়তো তাঁর সব টমেটোই কিনে নিতাম।"),
  }),
];
