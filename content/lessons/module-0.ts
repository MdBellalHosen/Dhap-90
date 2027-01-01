import type { Lesson } from "@/features/lessons/types";

import { intro, point, t } from "./format";

/* What IELTS is, for someone who has never heard of it. Facts: see the sources in PRD.md. */

export const MODULE_0: Lesson[] = [
  intro(1, t("What IELTS is, and who needs it", "IELTS কী, কার লাগে"), 10, {
    why: t("Know what you are preparing for before you start.", "কীসের জন্য তৈরি হচ্ছেন, শুরুর আগে সেটা জানা দরকার।"),
    points: [
      point("IELTS is a test of how well you can use English: listening, reading, writing and speaking. It does not test general knowledge.", "IELTS একটা পরীক্ষা, যা দেখে আপনি English কতটা ব্যবহার করতে পারেন: শোনা, পড়া, লেখা আর বলা। সাধারণ জ্ঞান দেখে না।"),
      point("Nobody passes or fails. You get a score, called a band, from 0 to 9. The university or the office you apply to decides which band is enough.", "পাস বা ফেল নেই। আপনি একটা নম্বর পান, নাম band, 0 থেকে 9। কত band হলে চলবে তা ঠিক করে যেখানে আবেদন করছেন সেই বিশ্ববিদ্যালয় বা অফিস।"),
      point("People take it to study abroad, to work abroad, or to move to another country. A result is normally accepted for two years.", "মানুষ এটা দেয় বিদেশে পড়তে, কাজ করতে বা থাকতে যাওয়ার জন্য। একটা ফল সাধারণত দুই বছর পর্যন্ত মানা হয়।"),
      point("The British Council and IDP run the test. Book only through them or a centre they name.", "পরীক্ষা নেয় British Council আর IDP। Booking শুধু তাদের কাছে, বা তাদের তালিকার কেন্দ্রে করবেন।"),
    ],
    practice: `
What does IELTS test? | How well you use English / General knowledge / How fast you type | It tests the four skills of English. | English-এর চারটা skill দেখে।
What does "band" mean? | Your score, from 0 to 9 / Your class / The name of the exam room | Band is the word for the score. | Band মানে নম্বর।
Who decides which band you need? | The place you apply to / The examiner / Your teacher | Each university or office sets its own limit. | প্রতিটা বিশ্ববিদ্যালয় বা অফিস নিজে ঠিক করে।
Can you fail IELTS? | No, you only get a score / Yes, below 6 / Yes, below 5 | There is no pass mark. | পাস নম্বর বলে কিছু নেই।`,
  }),
  intro(2, t("Academic or General Training", "Academic না General Training"), 10, {
    why: t("There are two kinds of IELTS. The wrong one will not be accepted.", "IELTS দুই রকম। ভুলটা দিলে কাজে লাগবে না।"),
    points: [
      point("Academic is for study: most universities ask for it, and so do some professional bodies, for example for doctors and nurses.", "Academic হলো পড়াশোনার জন্য: বেশির ভাগ বিশ্ববিদ্যালয় এটা চায়। কিছু পেশার প্রতিষ্ঠানও চায়, যেমন ডাক্তার বা নার্সদের জন্য।"),
      point("General Training is usually for work and for moving to another country.", "General Training সাধারণত কাজ আর অন্য দেশে থাকতে যাওয়ার জন্য।"),
      point("Listening and Speaking are the same in both. Reading and Writing are different.", "Listening আর Speaking দুটোতেই এক। Reading আর Writing আলাদা।", [], {
        table: {
          head: ["", "Academic", "General Training"],
          rows: [
            ["Reading", "3 long texts", "short everyday texts, then one long text"],
            ["Writing Task 1", "describe a chart, map or process", "write a letter"],
            ["Writing Task 2", "an essay", "an essay"],
          ],
        },
      }),
      point("Before you book, read the rules of the place you are applying to. This app teaches Academic.", "Booking-এর আগে যেখানে আবেদন করবেন তাদের নিয়ম পড়ুন। এই app Academic শেখায়।"),
    ],
    practice: `
You want to study for a degree in Canada. Which test is it usually? | Academic / General Training / Either one | Universities usually ask for Academic. | বিশ্ববিদ্যালয় সাধারণত Academic চায়।
Which two parts are the same in both tests? | Listening and Speaking / Reading and Writing / Listening and Reading | Only Reading and Writing change. | শুধু Reading আর Writing বদলায়।
Where do you write a letter? | General Training, Task 1 / Academic, Task 1 / Both, Task 2 | In Academic, Task 1 is about a chart, a map or a process. | Academic-এ Task 1 হয় chart, map বা process নিয়ে।
What should you do before you book? | Check what the place you apply to asks for / Ask a friend / Choose the easier one | Only their rules matter. | তাদের নিয়মই আসল কথা।`,
  }),
  intro(3, t("The day of the test", "পরীক্ষার দিন"), 10, {
    why: t("When you know how the day goes, there is less to worry about.", "দিনটা কীভাবে যায় জানা থাকলে চিন্তা কমে।"),
    points: [
      point("Listening, Reading and Writing are on one day, one after the other, with no break between them. Together they take about 2 hours and 30 minutes.", "Listening, Reading আর Writing এক দিনে, পরপর, মাঝে বিরতি ছাড়া। তিনটায় মোট প্রায় ২ ঘণ্টা ৩০ মিনিট।"),
      point("Speaking is a talk with an examiner. It can be on the same day or on another day close to it.", "Speaking মানে একজন examiner-এর সাথে কথা বলা। একই দিনে হতে পারে, বা কাছাকাছি অন্য দিনে।"),
      point("The test is now on a computer: you type your answers. IDP in Bangladesh ended the paper test after January 2026.", "পরীক্ষা এখন computer-এ: উত্তর টাইপ করতে হয়। IDP বাংলাদেশে কাগজের পরীক্ষা ২০২৬-এর জানুয়ারির পর বন্ধ করেছে।"),
      point("Bring the same passport or ID that you used when you booked. Your phone and watch stay outside.", "Booking-এ যে passport বা পরিচয়পত্র দিয়েছেন সেটাই আনবেন। Phone আর ঘড়ি বাইরে রাখতে হয়।"),
      point("Computer results usually come within a few days. If only one skill goes badly, ask your centre about One Skill Retake: you may be able to take that skill again within 60 days.", "Computer-এর ফল সাধারণত কয়েক দিনের মধ্যে আসে। শুধু একটা skill খারাপ হলে কেন্দ্রে One Skill Retake-এর কথা জিজ্ঞেস করুন: ৬০ দিনের মধ্যে শুধু ওই skill আবার দেওয়ার সুযোগ থাকতে পারে।"),
    ],
    practice: `
Is there a break between Listening and Reading? | No / Yes, 10 minutes / Yes, 30 minutes | The three papers follow one another. | তিনটা পরপর চলে।
Which part may be on another day? | Speaking / Writing / Listening | Your centre tells you the time of the Speaking test. | Speaking-এর সময় কেন্দ্র জানিয়ে দেয়।
What must you bring? | The ID you booked with / Your phone / A dictionary | They check it at the door. | ঢোকার সময় মিলিয়ে দেখে।
Why is typing practice useful? | You type your answers in the test / The examiner types / Speaking is typed | Listening, Reading and Writing are all on a computer. | Listening, Reading, Writing সবই computer-এ।`,
  }),
  intro(4, t("How a band is made", "Band কীভাবে হয়"), 12, {
    why: t("You need to know what 8 means before you aim for it.", "৮ লক্ষ্য করার আগে জানা দরকার ৮ মানে কী।"),
    points: [
      point("Each of the four skills gets a band from 0 to 9. Halves such as 6.5 are possible.", "চারটা skill-এর প্রতিটা 0 থেকে 9 পর্যন্ত একটা band পায়। 6.5-এর মতো আধাও হয়।", [], {
        table: {
          head: ["Band", "What the learner can do"],
          rows: [
            ["9", "expert"],
            ["8", "very good, with a few slips"],
            ["7", "good, with some mistakes"],
            ["6", "competent, understands the main points"],
            ["5", "modest, copes with familiar topics"],
            ["4", "limited, only in well-known situations"],
          ],
        },
      }),
      point("The overall band is the average of the four. An average that ends in .25 goes up to the next half band, and .75 to the next whole band.", "Overall band হলো চারটার গড়। গড়ের শেষে .25 থাকলে পরের আধা band, .75 থাকলে পরের পুরো band।", [
        ["6.5 + 6.5 + 5 + 7 = 25, and 25 ÷ 4 = 6.25, so the overall band is 6.5.", "6.5 + 6.5 + 5 + 7 = 25, আর 25 ÷ 4 = 6.25, তাই overall 6.5।"],
      ]),
      point("So you do not need 8 in every skill for an overall 8. For example, 8.5, 8.5, 7 and 7 make 7.75, which becomes 8.", "তাই overall 8 পেতে চারটাতেই 8 লাগে না। যেমন 8.5, 8.5, 7 আর 7-এর গড় 7.75, যা হয় 8।"),
    ],
    worked: [
      "Listening 7, Reading 6.5, Writing 6, Speaking 6. What is the overall band?",
      "6.5",
      [
        ["Add the four: 7 + 6.5 + 6 + 6 = 25.5.", "চারটা যোগ করুন: 7 + 6.5 + 6 + 6 = 25.5।"],
        ["Divide by 4: 6.375.", "4 দিয়ে ভাগ: 6.375।"],
        ["6.375 is nearer to 6.5 than to 6, so the band is 6.5.", "6.375 সংখ্যাটা 6-এর চেয়ে 6.5-এর কাছে, তাই band 6.5।"],
      ],
    ],
    practice: `
The four bands are 6, 6, 6 and 7. The average is 6.25. What is the overall band? | 6.5 / 6 / 7 | .25 goes up to the next half band. | .25 হলে পরের আধা band।
The average is 7.75. What is the overall band? | 8 / 7.5 / 7.75 | .75 goes up to the next whole band. | .75 হলে পরের পুরো band।
The average is 6.125. What is the overall band? | 6 / 6.5 / 7 | 6.125 is nearer to 6 than to 6.5. | 6.125 সংখ্যাটা 6.5-এর চেয়ে 6-এর কাছে।
Do you need 8 in all four skills for an overall 8? | No, the average counts / Yes / Only in Writing | A higher band in one skill makes up for a lower one. | এক skill-এর বেশি band অন্যটার কমতি পুষিয়ে দেয়।`,
  }),
  intro(5, t("The four parts of Listening", "Listening-এর চার part"), 12, {
    why: t("Many of the 40 marks in Listening are easy to win once you know what is coming.", "কী আসছে জানা থাকলে Listening-এর ৪০ নম্বরের অনেকটাই সহজে পাওয়া যায়।"),
    points: [
      point("There are 4 parts and 40 questions. The recording takes about 30 minutes, and you hear it only once. Then you have 2 minutes to check.", "৪টা part, ৪০টা প্রশ্ন। Recording প্রায় ৩০ মিনিট, একবারই শোনানো হয়। শেষে ২ মিনিট দেখে নেওয়ার সময়।", [], {
        table: {
          head: ["Part", "What you hear"],
          rows: [
            ["1", "two people, everyday life: booking, joining, renting"],
            ["2", "one person, everyday life: a guide, a radio talk"],
            ["3", "two to four people, about study"],
            ["4", "one person, a short lecture"],
          ],
        },
      }),
      point("It starts easy and becomes harder. Each right answer is one mark, and nothing is taken away for a wrong one. So never leave a question empty.", "শুরুটা সহজ, পরে কঠিন। প্রতিটা ঠিক উত্তরে এক নম্বর, ভুলে নম্বর কাটে না। তাই কোনো প্রশ্ন ফাঁকা রাখবেন না।"),
      point("Before each part you get a little time to read the questions. Use it to guess what kind of word is missing: a name, a number, a thing.", "প্রতিটা part-এর আগে প্রশ্ন পড়ার একটু সময় দেয়। তখন আন্দাজ করুন কী ধরনের শব্দ লাগবে: নাম, সংখ্যা, নাকি জিনিস।"),
      point("Spelling counts.", "বানান ঠিক হতে হবে।"),
    ],
    practice: `
How many times do you hear the recording? | Once / Twice / As often as you like | There is no second play. | দ্বিতীয়বার বাজে না।
Which part is usually the easiest? | Part 1 / Part 3 / Part 4 | The parts become harder. | part-গুলো ক্রমে কঠিন হয়।
What is Part 4? | A short lecture by one person / A phone call / A talk between four students | One speaker, and a study topic. | একজন বক্তা, পড়াশোনার বিষয়।
You did not hear the answer to question 7. What should you do? | Write a guess and listen for question 8 / Leave it empty / Stop and think about it | A wrong answer costs nothing. | ভুল উত্তরে নম্বর কাটে না।`,
  }),
  intro(6, t("The three passages of Reading", "Reading-এর তিন passage"), 12, {
    why: t("Reading is a race against time. Most people lose marks because they do not finish.", "Reading আসলে সময়ের সাথে দৌড়। অনেকে নম্বর হারান শেষ করতে না পেরে।"),
    points: [
      point("There are 3 long passages, 40 questions and 60 minutes. That is about 20 minutes for each passage.", "৩টা লম্বা passage, ৪০টা প্রশ্ন, ৬০ মিনিট। অর্থাৎ প্রতিটা passage-এ প্রায় ২০ মিনিট।"),
      point("Every answer is in the passage. You do not need to know anything about the subject.", "প্রতিটা উত্তর passage-এই থাকে। বিষয়টা নিয়ে আগে থেকে কিছু জানা লাগে না।"),
      point("You do not read every word. First you look through the text quickly to see what each part is about. This is skimming. Then you hunt for one name, number or word. This is scanning.", "প্রতিটা শব্দ পড়তে হয় না। আগে দ্রুত চোখ বুলিয়ে দেখেন কোন অংশ কী নিয়ে। এর নাম skimming। তারপর একটা নাম, সংখ্যা বা শব্দ খুঁজে বের করেন। এর নাম scanning।"),
      point("The question says the same thing in other words. This is called paraphrase: for example, the passage says \"children\" and the question says \"young people\".", "প্রশ্নে একই কথা অন্য শব্দে বলা থাকে। এর নাম paraphrase: যেমন passage-এ \"children\", প্রশ্নে \"young people\"।"),
    ],
    practice: `
How long should you spend on one passage? | About 20 minutes / About 30 minutes / About 10 minutes | 60 minutes for 3 passages. | ৩টা passage-এ ৬০ মিনিট।
Where are the answers? | In the passage / In your memory / In the title | You never need outside knowledge. | বাইরের জ্ঞান কখনো লাগে না।
Looking quickly for a date in a text is called | scanning / skimming / writing | Scanning is hunting for one thing. | একটা জিনিস খোঁজাই scanning।
The passage says "a doctor", the question says "a medical expert". This is | paraphrase / a mistake / grammar | The same idea in other words. | একই কথা অন্য শব্দে।`,
  }),
  intro(7, t("The two tasks of Writing", "Writing-এর দুই task"), 12, {
    why: t("Writing is the part where planning helps most.", "Writing-এ আগে ভেবে নেওয়ার লাভ সবচেয়ে বেশি।"),
    points: [
      point("You have 60 minutes for two tasks.", "দুটো task, মোট ৬০ মিনিট।", [], {
        table: {
          head: ["", "Task 1", "Task 2"],
          rows: [
            ["What", "describe a chart, map or process", "write an essay"],
            ["Words", "at least 150", "at least 250"],
            ["Time", "about 20 minutes", "about 40 minutes"],
            ["Weight", "one third", "two thirds"],
          ],
        },
      }),
      point("In Task 1 you only report what you see. Your own opinion does not belong there. In Task 2 you give your opinion and your reasons.", "Task 1-এ শুধু যা দেখছেন তা বলবেন, নিজের মত নয়। Task 2-তে নিজের মত আর কারণ দেবেন।"),
      point("The examiner looks at four things: Did you do what the task asks? Is the text easy to follow? Are the words right and varied? Is the grammar right and varied?", "Examiner চারটা জিনিস দেখেন: যা চেয়েছে তা করেছেন? লেখাটা সহজে বোঝা যায়? শব্দ ঠিক আর নানা রকম? Grammar ঠিক আর নানা রকম?"),
      point("Fewer words than the limit costs marks. Many more words bring no extra marks.", "সীমার চেয়ে কম শব্দ লিখলে নম্বর কমে। অনেক বেশি লিখলেও বাড়তি নম্বর নেই।"),
    ],
    practice: `
Which task brings more marks? | Task 2 / Task 1 / Both the same | Task 2 counts twice as much. | Task 2-এর ওজন দ্বিগুণ।
How many words does Task 2 need? | At least 250 / At least 150 / Exactly 300 | Task 1 needs 150, Task 2 needs 250. | Task 1-এ 150, Task 2-তে 250।
Should you give your opinion in Task 1? | No / Yes / Only at the end | Task 1 only describes what the picture shows. | Task 1 শুধু ছবির তথ্য বলে।
How long should you spend on Task 1? | About 20 minutes / About 40 minutes / About 30 minutes | Keep 40 minutes for Task 2. | Task 2-র জন্য ৪০ মিনিট রাখুন।`,
  }),
  intro(8, t("The three parts of Speaking", "Speaking-এর তিন part"), 12, {
    why: t("Speaking is a talk with a real person. Knowing the three parts takes away most of the fear.", "Speaking মানে একজন মানুষের সাথে কথা বলা। তিনটা part জানা থাকলে ভয় অনেকটাই কাটে।"),
    points: [
      point("The whole test takes 11 to 14 minutes.", "পুরো পরীক্ষা ১১ থেকে ১৪ মিনিট।", [], {
        table: {
          head: ["Part", "What happens", "Time"],
          rows: [
            ["1", "easy questions about you: home, study, food", "4 to 5 minutes"],
            ["2", "a card with a topic: 1 minute to prepare, then you talk", "up to 2 minutes of talking"],
            ["3", "deeper questions about the same topic", "4 to 5 minutes"],
          ],
        },
      }),
      point("The examiner listens for four things: speaking without long stops, good words, right grammar, and clear pronunciation. Your opinion is never wrong, and an accent is not a problem.", "Examiner চারটা জিনিস শোনেন: লম্বা না থেমে বলা, ভালো শব্দ, ঠিক grammar, আর পরিষ্কার উচ্চারণ। আপনার মত কখনো ভুল নয়, আর accent থাকা কোনো সমস্যা নয়।"),
      point("Do not learn long answers by heart. Examiners notice it at once. Learn words and ideas instead.", "লম্বা উত্তর মুখস্থ করবেন না। Examiner সাথে সাথে বুঝে ফেলেন। বরং শব্দ আর ভাবনা শিখুন।"),
      point("If you did not understand, ask: \"Sorry, could you say that again?\" This is normal and costs nothing.", "না বুঝলে বলুন: \"Sorry, could you say that again?\" এটা স্বাভাবিক, এতে নম্বর যায় না।"),
    ],
    practice: `
How long do you have to prepare in Part 2? | 1 minute / 5 minutes / No time | You may write notes in that minute. | ওই এক মিনিটে notes লিখতে পারেন।
Which part has questions about your home and your studies? | Part 1 / Part 2 / Part 3 | Part 1 is about you. | Part 1 আপনাকে নিয়ে।
Is it a good idea to learn answers by heart? | No / Yes / Only for Part 3 | Examiners notice it. | Examiner বুঝে ফেলেন।
You did not understand a question. What is the best thing to do? | Ask the examiner to say it again / Stay silent / Talk about something else | Asking is normal. | জিজ্ঞেস করা স্বাভাবিক।`,
  }),
  intro(9, t("The test on the screen", "পরীক্ষার পর্দা"), 15, {
    why: t("Do not meet the screen for the first time on the day of the test.", "পর্দাটা যেন পরীক্ষার দিন প্রথমবার না দেখেন।"),
    points: [
      point("The tests in this app look different from the real ones, but they work in the same way. Try each of these things in the drill below.", "এই app-এর test দেখতে আসলটার মতো হুবহু নয়, কিন্তু কাজ করে একইভাবে। নিচের drill-এ প্রতিটা জিনিস করে দেখুন।"),
      point("The clock is at the top. The numbers of the questions are at the bottom: press a number to go there.", "ওপরে সময়। নিচে প্রশ্নের নম্বর: নম্বরে চাপলে সেই প্রশ্নে যাবেন।"),
      point("In Reading the passage is on the left and the questions are on the right. Select some words in the passage to highlight them or to write a note.", "Reading-এ বাঁয়ে passage, ডানে প্রশ্ন। Passage-এর কিছু শব্দ select করলে রং দেওয়া বা note লেখা যায়।"),
      point("Not sure of an answer? Choose one, mark the question with Flag, and come back later.", "উত্তর নিয়ে নিশ্চিত নন? একটা বেছে দিন, Flag দিয়ে চিহ্ন রাখুন, পরে ফিরে আসুন।"),
    ],
    practice: `
How do you go quickly from question 3 to question 20? | Press 20 at the bottom / Scroll for a long time / Start again | The numbers are links. | নম্বরগুলোতে চাপলেই যাওয়া যায়।
What is a flag for? | To find a question again later / To hand in the test / To delete an answer | It only marks the question for you. | এটা শুধু আপনার জন্য চিহ্ন।
What happens when the time is up? | The test is handed in by itself / You lose your answers / You get more time | Whatever you have written is marked. | যা লিখেছেন তা-ই দেখা হয়।`,
  }),
  intro(10, t("Set your goal", "লক্ষ্য ঠিক করা"), 12, {
    why: t("A goal you can measure tells you what to do today.", "মাপা যায় এমন লক্ষ্য বলে দেয় আজ কী করতে হবে।"),
    points: [
      point("First find out the band you need. Look at the website of the place you are applying to. Some ask for an overall band and also for a lowest band in each skill.", "আগে জানুন কত band লাগবে। যেখানে আবেদন করবেন তাদের website দেখুন। কেউ কেউ overall band-এর সাথে প্রতিটা skill-এ একটা সর্বনিম্ন band-ও চায়।"),
      point("Be honest about time. In one study, learners gained about 0.3 of a band in three months. If you start at 4, band 8 in 90 days is not realistic. You can repeat the plan.", "সময় নিয়ে সৎ থাকুন। একটা গবেষণায় তিন মাসে গড়ে প্রায় 0.3 band বেড়েছে। 4 থেকে শুরু করলে ৯০ দিনে 8 বাস্তব নয়। Plan-টা আবার করা যায়।"),
      point("Book the exam only when your tests say you are close. Until then keep the date empty.", "নিজের test-এর ফল লক্ষ্যের কাছাকাছি এলে তবেই পরীক্ষা book করুন। ততদিন তারিখ খালি রাখুন।"),
      point("Study at the same time every day. A short day of 90 minutes is much better than no day.", "প্রতিদিন একই সময়ে পড়ুন। একদম না পড়ার চেয়ে ৯০ মিনিটের ছোট দিন অনেক ভালো।"),
    ],
    practice: `
Where do you find the band you need? | On the website of the place you apply to / In this app / From other learners | Only they can tell you. | শুধু তারাই বলতে পারে।
When should you book the exam? | When your tests are close to your goal / On the first day / When a friend books | Booking too early costs money. | বেশি আগে book করলে টাকা নষ্ট হতে পারে।
You have little time today. What is best? | Do the short version / Skip the day / Do two days tomorrow | A short day keeps the habit. | ছোট দিনেও অভ্যাসটা থাকে।`,
  }),
  intro(11, t("Quiz: do you know IELTS?", "Quiz: IELTS চিনেছেন?"), 10, {
    why: t("Eight right answers out of ten, and you are ready for Day 1.", "দশটায় আটটা ঠিক হলে Day 1-এর জন্য তৈরি।"),
    points: [],
    practice: `
How many skills does IELTS test? | Four / Three / Five | Listening, Reading, Writing and Speaking. | Listening, Reading, Writing আর Speaking।
How many questions are there in Listening? | 40 / 30 / 60 | Listening and Reading have 40 each. | Listening আর Reading, দুটোতেই ৪০টা।
How long is the Reading test? | 60 minutes / 30 minutes / 90 minutes | There is no extra time at the end. | শেষে বাড়তি সময় নেই।
What happens if you write a wrong answer in Reading? | Nothing, you just do not get the mark / You lose a mark / You lose two marks | So always guess. | তাই সবসময় আন্দাজে হলেও লিখুন।
Your bands are 7, 7, 6 and 7. What is the overall band? | 7 / 6.5 / 7.5 | The average is 6.75, which goes up to 7. | গড় 6.75, যা হয় 7।
How many words does Writing Task 1 need? | At least 150 / At least 250 / At least 100 | Task 2 needs 250. | Task 2-তে লাগে 250।
In which part of Speaking do you get a card? | Part 2 / Part 1 / Part 3 | You talk about the topic on the card. | Card-এর বিষয় নিয়ে কথা বলেন।
Which parts are different in General Training? | Reading and Writing / Listening and Speaking / All four | Listening and Speaking are the same. | Listening আর Speaking একই।
For how long is a result normally accepted? | Two years / Five years / For ever | Check the rules of the place you apply to. | যেখানে আবেদন করবেন তাদের নিয়ম দেখুন।
Saying the same thing in other words is called | paraphrase / skimming / band | You will meet it in every part of the test. | পরীক্ষার প্রতিটা অংশে এটা পাবেন।`,
  }),
];
