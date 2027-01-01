import { point, skill, speak, t, write } from "./format";

/* Weeks 8 to 10: the Writing and Speaking lessons. */

export const SKILLS_04 = [
  skill(51, "second", {
    why: t("A comparison inside your story shows range without sounding like a grammar exercise.", "গল্পের ভেতরে একটা তুলনা থাকলে ভাষার বৈচিত্র্য দেখা যায়, grammar exercise-এর মতোও শোনায় না।"),
    points: [
      point("Compare with what you expected: It was far more interesting than I had expected. It wasn't nearly as difficult as people say.", "যা ভেবেছিলেন তার সাথে তুলনা করুন: It was far more interesting than I had expected. It wasn't nearly as difficult as people say।"),
      point("Compare with the past: I'm a lot more patient than I used to be.", "অতীতের সাথে তুলনা করুন: I'm a lot more patient than I used to be।"),
      point("The more ..., the more ...: The more I practised, the more I enjoyed it.", "The more ..., the more ... ছাঁচ: The more I practised, the more I enjoyed it।"),
    ],
    practice: `
The more I read, ___ I understood. | the more / more / the most | Both halves begin with the. | দুই অংশই the দিয়ে শুরু।
It was ___ better than I had expected. | far / very / more | Before better: far, much, a lot. | better-এর আগে far, much বা a lot।
It wasn't nearly ___ hard as I thought. | =as;so | Not nearly as ... as. | ঠিক রূপ: not nearly as ... as।
I am more patient than I ___ to be. | =used | Than I used to be. | অতীতের সাথে তুলনা: than I used to be।
* It was the most happiest day of my life. | =It was the happiest day of my life. | One superlative is enough. | Superlative একবারই যথেষ্ট।`,
    task: speak([60, 120], ["Describe a skill that took you a long time to learn. Say what it was, how you learnt it, what was difficult, and how you felt when you could do it.", "শিখতে অনেক সময় লেগেছে এমন একটা দক্ষতার কথা বলুন: কী, কীভাবে শিখলেন, কী কঠিন ছিল, পারার পর কেমন লেগেছে।"],
      [["I compared the past with today.", "অতীতের সাথে আজকের তুলনা করেছি।"], ["I used the more ..., the more ... once.", "the more ..., the more ... একবার বলেছি।"], ["I spoke for about two minutes.", "প্রায় দুই মিনিট বলেছি।"]],
      "I'd like to talk about learning to swim, which took me nearly three years. I started at twenty-four, much later than most people. My friends had all learnt in the village pond as children, and they couldn't understand why I was so frightened. I went to a pool every Saturday, and for the first few months I didn't let go of the side. What was difficult wasn't moving my arms; it was trusting the water. My teacher kept telling me that the harder I fought, the faster I would sink, and she was right. Then one morning I simply forgot to be afraid. I swam the whole length, and it was far easier than I had imagined. I stood at the other end and laughed out loud. I'm still slower than everyone else, but I don't mind. I'm a lot more patient with myself than I used to be, and I think that's worth more than speed.",
      "সাঁতার শেখার কথা বলতে চাই, প্রায় তিন বছর লেগেছিল। চব্বিশ বছর বয়সে শুরু, বেশির ভাগ মানুষের চেয়ে অনেক পরে। বন্ধুরা সবাই ছোটবেলায় গ্রামের পুকুরে শিখেছে, বুঝতে পারত না আমি এত ভয় পাই কেন। প্রতি শনিবার pool-এ যেতাম, প্রথম কয়েক মাস ধারটা ছাড়িইনি। হাত নাড়ানো কঠিন ছিল না, কঠিন ছিল পানিকে বিশ্বাস করা। শিক্ষিকা বলতেন, যত লড়বে তত তাড়াতাড়ি ডুববে, ঠিকই বলতেন। তারপর এক সকালে ভয় পেতেই ভুলে গেলাম। পুরোটা সাঁতরালাম, যা ভেবেছিলাম তার চেয়ে অনেক সহজ। ওপারে দাঁড়িয়ে জোরে হেসে ফেললাম। এখনও সবার চেয়ে ধীর, তাতে কিছু না। নিজের প্রতি আগের চেয়ে অনেক ধৈর্যশীল হয়েছি, গতির চেয়ে তার দাম বেশি।"),
    prompt: "s2-skill",
  }),
  skill(52, "main", {
    why: t("Two charts together are a question about a connection. The report has to bring them together in the overview.", "দুটো chart একসাথে মানে প্রশ্নটা সম্পর্ক নিয়ে। Overview-তে দুটোকে এক জায়গায় আনতে হবে।"),
    points: [
      point("First sentence: say what each chart shows. The line graph shows ..., while the bar chart gives ...", "প্রথম sentence: কোন chart কী দেখায়। The line graph shows ..., while the bar chart gives ..."),
      point("Overview: one main feature from each chart, and how they fit together.", "Overview: প্রতিটা chart থেকে একটা মূল বৈশিষ্ট্য, আর দুটো কীভাবে মেলে।"),
      point("One paragraph for each chart is the safest plan. Do not explain the reasons: the charts do not give them.", "প্রতিটা chart-এর জন্য এক paragraph সবচেয়ে নিরাপদ। কারণ ব্যাখ্যা করবেন না: chart-এ কারণ থাকে না।"),
    ],
    practice: `
Which overview brings two charts together? | Overall, the number of pupils rose, and sport became their favourite activity. / Overall, there are two charts. / Overall, pupils like sport because it is healthy. | One feature from each, and no reasons. | প্রতিটা থেকে একটা, কারণ ছাড়া।
The line graph shows visitors, ___ the pie chart shows where they came from. | while / because / unless | While joins two facts. | While দুটো তথ্য জোড়ে।
Which sentence does NOT belong in Task 1? | This happened because the weather was good. / The number peaked in 2015. / Most visitors came from Asia. | The chart gives no reasons. | Chart-এ কারণ দেওয়া নেই।
How many words do you need for Task 1? | At least 150 / At least 250 / Exactly 100 | 150, in about 20 minutes. | কমপক্ষে ১৫০, প্রায় ২০ মিনিটে।
* The both charts show an increase. | =Both charts show an increase.;Both of the charts show an increase.;Both the charts show an increase. | Both comes first: both charts, or both of the charts. | Both আগে বসে: both charts, বা both of the charts।`,
    task: write(150, ["Chart 1, online orders of a bookshop: 2015: 5,000, 2020: 18,000, 2025: 30,000. Chart 2, what was ordered in 2025: novels 45%, school books 30%, children's books 20%, other 5%. Write a full report.", "Chart ১, একটা বইয়ের দোকানের online order: 2015: 5,000, 2020: 18,000, 2025: 30,000। Chart ২, 2025-এ কী order হয়েছে: উপন্যাস 45%, স্কুলের বই 30%, শিশুদের বই 20%, অন্যান্য 5%। পুরো report লিখুন।"],
      [["The overview speaks about both charts.", "Overview-তে দুটো chart-ই আছে।"], ["Each chart has its own paragraph.", "প্রতিটা chart-এর নিজের paragraph আছে।"], ["I gave no reasons.", "কোনো কারণ দিইনি।"]],
      "The first chart shows how many orders a bookshop received through its website in three different years, and the second one breaks down the orders of 2025 by type of book. Overall, online orders became six times as common within a decade, and novels were by far the most popular choice at the end of the period. In 2015, customers placed only 5,000 orders on the website. Over the following five years, this figure more than tripled and reached 18,000. Growth continued after that, although a little more slowly, and in 2025 the shop handled 30,000 orders. Of these, nearly half were for novels, at 45%. School books came second with 30%, which means that the two largest groups together accounted for three quarters of all orders. Books for children made up a fifth. All other types, such as maps or cookery books, represented no more than 5% of what was sold online in that year.",
      "প্রথম chart দেখায় তিনটা আলাদা বছরে একটা বইয়ের দোকান website দিয়ে কত order পেয়েছে, দ্বিতীয়টা 2025-এর order বইয়ের ধরন অনুযায়ী ভাগ করে। মোটের ওপর, দশ বছরে online order ছয় গুণ হয়েছে, আর শেষে উপন্যাসই সবচেয়ে জনপ্রিয়। 2015-এ মাত্র 5,000 order। পরের পাঁচ বছরে তিন গুণেরও বেশি হয়ে 18,000। এরপর একটু ধীরে হলেও বাড়তে থাকে, 2025-এ 30,000। এর প্রায় অর্ধেক উপন্যাস, 45%। স্কুলের বই দ্বিতীয়, 30%, অর্থাৎ সবচেয়ে বড় দুই দল মিলে তিন-চতুর্থাংশ। শিশুদের বই এক-পঞ্চমাংশ। বাকি সব ধরন, যেমন map বা রান্নার বই, ওই বছরের online বিক্রির 5%-এর বেশি নয়।"),
    prompt: "w1-tea",
  }),
  skill(53, "main", {
    why: t("Band 7 asks for less common words. It does not ask for difficult words in the wrong place.", "Band 7-এ কম প্রচলিত শব্দ চাই। ভুল জায়গায় কঠিন শব্দ চাই না।"),
    points: [
      point("Learn phrases, not single words: a close-knit family, to lose track of time, a last resort, to be fed up with.", "একলা শব্দ নয়, phrase শিখুন: a close-knit family (ঘনিষ্ঠ পরিবার), lose track of time (সময়ের খেয়াল না থাকা), a last resort (শেষ উপায়), be fed up with (বিরক্ত হয়ে যাওয়া)।"),
      point("If you would not say it to a friend, do not say it in the test. Hello plethora, goodbye band.", "বন্ধুকে যা বলতেন না, পরীক্ষাতেও বলবেন না। Plethora-র মতো শব্দ জোর করে ঢোকালে নম্বর কমে।"),
      point("Idioms only when they fit, and one is enough. It was raining cats and dogs is old and sounds learnt.", "Idiom শুধু মানালে, আর একটাই যথেষ্ট। It was raining cats and dogs পুরোনো, মুখস্থ শোনায়।"),
    ],
    practice: `
My family is very close-___. | =knit | A close-knit family. | ঘনিষ্ঠ পরিবার: a close-knit family।
I was reading and completely lost ___ of time. | track / road / way | Lose track of time. | সময়ের খেয়াল না থাকা: lose track of time।
Which sounds natural? | I'm a bit fed up with the noise. / I possess a plethora of irritation about noise. / The noise is raining cats and dogs. | A phrase that people really use. | মানুষ সত্যি বলে এমন phrase।
I only take a taxi as a last ___. | =resort | When nothing else works. | আর কোনো উপায় না থাকলে।
Which word fits? The film was absolutely ___. | brilliant / very good / nice a lot | Absolutely goes with strong words. | Absolutely-র সাথে জোরালো শব্দ বসে।`,
    task: speak([30, 100], ["Talk about your family and your free time. Use three of these: close-knit, lose track of time, a last resort, fed up with, look forward to, take after.", "পরিবার আর অবসর নিয়ে বলুন। এর মধ্যে তিনটা ব্যবহার করুন: close-knit, lose track of time, a last resort, fed up with, look forward to, take after।"],
      [["I used three phrases, and they fitted.", "তিনটা phrase ব্যবহার করেছি, মানিয়েছে।"], ["Nothing sounded learnt by heart.", "কিছুই মুখস্থ শোনায়নি।"]],
      "We're a very close-knit family. My sister lives downstairs, so we see each other every day, whether we want to or not. People say I take after my mother, because we both talk too much. In my free time I repair old radios. I know it sounds strange, but when I open one of them I lose track of time completely, and my wife has to call me for dinner three times. She's a little fed up with the boxes under our bed, I have to admit. What I look forward to most is the moment when a radio that has been silent for thirty years suddenly starts to play.",
      "আমরা খুব ঘনিষ্ঠ পরিবার। বোন নিচতলায় থাকে, তাই চাই বা না চাই, রোজ দেখা হয়। লোকে বলে মায়ের মতো হয়েছি, কারণ দুজনেই বেশি কথা বলি। অবসরে পুরোনো radio সারাই। শুনতে অদ্ভুত, কিন্তু একটা খুললে সময়ের খেয়ালই থাকে না, স্ত্রীকে রাতের খাবারের জন্য তিনবার ডাকতে হয়। খাটের নিচের বাক্সগুলো নিয়ে সে একটু বিরক্ত, মানতেই হবে। সবচেয়ে অপেক্ষায় থাকি সেই মুহূর্তের, যখন ত্রিশ বছর চুপ থাকা radio হঠাৎ বেজে ওঠে।"),
  }),
  skill(53, "second", {
    why: t("Many essays stay at 6 because ideas are only named. To develop an idea means to answer the reader's next question.", "অনেক essay 6-এ আটকে থাকে, কারণ ভাবনাগুলো শুধু বলা হয়, এগোয় না। ভাবনা এগোনো মানে পাঠকের পরের প্রশ্নের উত্তর দেওয়া।"),
    points: [
      point("After each sentence ask: so what? or how exactly? Write the answer as the next sentence.", "প্রতি sentence-এর পর জিজ্ঞেস করুন: তাতে কী? ঠিক কীভাবে? উত্তরটাই পরের sentence।", [["Trees cool a city. Their shade keeps the pavement up to ten degrees cooler, so that people can walk even at noon.", "গাছ শহর ঠান্ডা রাখে। ছায়ায় ফুটপাত দশ ডিগ্রি পর্যন্ত ঠান্ডা থাকে, তাই দুপুরেও হাঁটা যায়।"]]),
      point("Three deep sentences are better than three new points.", "তিনটা নতুন কথার চেয়ে তিনটা গভীর sentence ভালো।"),
    ],
    practice: `
"Free buses would help the poor." Which sentence develops it? | A cleaner who takes two buses a day could save a week's food money every month. / Free buses would also help the environment. / Buses are large vehicles. | It shows how exactly. | ঠিক কীভাবে, তা দেখায়।
"Reading to children is important." So what? | They hear words that nobody uses at home, and so start school with a richer language. / It is very, very important. / Children also like games. | It gives the effect. | ফলটা বলে।
Which pair only names two ideas? | Sport is healthy. It is also fun. / Sport is healthy, because the heart becomes stronger with every run. / Sport builds friendship: a team has to trust each other. | Nothing is explained. | কিছুই ব্যাখ্যা করা হয়নি।
Put in one word: Shops close early, which ___ that workers cannot buy fresh food after work. | =means | Which means that gives the result. | Which means that ফল বোঝায়।
People save an hour a day. They can spend this time ___ their children. | =with | Spend time with somebody. | কারও সাথে সময় কাটানো: spend time with।`,
    task: write(70, ["Develop this idea in four or five sentences, without adding a second idea: Learning to cook makes young people independent.", "দ্বিতীয় কোনো ভাবনা না এনে এই ভাবনাটা চার-পাঁচ sentence-এ এগিয়ে নিন: Learning to cook makes young people independent."],
      [["Each sentence answers so what or how.", "প্রতি sentence তাতে কী বা কীভাবে-র উত্তর।"], ["There is only one idea.", "ভাবনা একটাই।"], ["There is one concrete detail.", "একটা বাস্তব খুঁটিনাটি আছে।"]],
      "Learning to cook makes young people independent. A student who can prepare four or five simple dishes does not need to wait for anybody in the evening, nor to spend money that he does not have. When I moved to another city at nineteen, I could make lentils, rice and eggs, and that was enough for the first month. My flatmate could not boil an egg, so he ate in restaurants and had to ask his parents for help after two weeks. The difference between us was not money but a skill that takes a few afternoons to learn.",
      "রান্না শেখা তরুণদের স্বাধীন করে। চার-পাঁচটা সহজ পদ রাঁধতে পারা শিক্ষার্থীকে সন্ধ্যায় কারও জন্য অপেক্ষা করতে হয় না, নেই এমন টাকাও খরচ করতে হয় না। উনিশ বছরে অন্য শহরে গিয়ে ডাল, ভাত আর ডিম রাঁধতে পারতাম, প্রথম মাসের জন্য তা-ই যথেষ্ট ছিল। আমার flatmate ডিম সেদ্ধও পারত না, তাই বাইরে খেত, আর দুই সপ্তাহ পর বাবা-মায়ের কাছে হাত পাততে হলো। আমাদের তফাত টাকায় নয়, কয়েকটা বিকেলে শেখা যায় এমন একটা দক্ষতায়।"),
  }),
  skill(55, "main", {
    why: t("In the exam you have one hour for both tasks. Time is lost more often than marks for grammar.", "পরীক্ষায় দুটো task-এর জন্য এক ঘণ্টা। Grammar-এর চেয়ে সময়ের কারণেই বেশি নম্বর হারায়।"),
    points: [
      point("20 minutes for Task 1, 40 for Task 2, because Task 2 counts twice as much.", "Task 1-এ ২০ মিনিট, Task 2-তে ৪০, কারণ Task 2-র ওজন দ্বিগুণ।"),
      point("Task 1: 3 minutes to look and choose, 14 to write, 3 to check. Task 2: 5 to plan, 30 to write, 5 to check.", "Task 1: ৩ মিনিট দেখা ও বাছা, ১৪ লেখা, ৩ যাচাই। Task 2: ৫ পরিকল্পনা, ৩০ লেখা, ৫ যাচাই।"),
      point("Stop Task 1 after 20 minutes even if it is not perfect. An unfinished Task 2 costs far more.", "Task 1 নিখুঁত না হলেও ২০ মিনিটে থামুন। Task 2 অসমাপ্ত থাকলে ক্ষতি অনেক বেশি।"),
      point("Check in this order: verb endings, a/the, plural s, spelling of the words in the question.", "যাচাইয়ের ক্রম: verb-এর শেষ, a/the, বহুবচনের s, প্রশ্নের শব্দগুলোর বানান।"),
    ],
    practice: `
Which task counts more? | Task 2, twice as much / Task 1, twice as much / Both the same | Two thirds of the Writing band come from Task 2. | Writing band-এর দুই-তৃতীয়াংশ Task 2 থেকে।
After 20 minutes your Task 1 has 150 words but no last sentence. What now? | Go to Task 2 and come back if there is time / Write for ten more minutes / Start Task 1 again | The next minutes are worth more in Task 2. | পরের মিনিটগুলো Task 2-তে বেশি দামি।
Your Task 2 has 180 words, and five minutes are left. What is best? | Write a short conclusion and check / Begin a new main idea / Count every word again | An essay without an end loses marks. | শেষ ছাড়া essay-তে নম্বর কমে।
Can you write Task 2 first? | Yes, the order is free / No, never / Only on paper | The examiner marks both, in any order. | ক্রম স্বাধীন, দুটোই দেখা হয়।
You find "goverment" twice while checking. What is right? | =government | Govern + ment. | বানান: govern + ment।`,
    task: write(60, ["Before you begin the two tasks, write down your own plan for the hour: minutes for each step, and the three mistakes you will look for at the end.", "দুটো task শুরুর আগে এক ঘণ্টার নিজের পরিকল্পনা লিখুন: প্রতি ধাপে কত মিনিট, আর শেষে কোন তিনটা ভুল খুঁজবেন।"],
      [["The minutes add up to 60.", "মিনিটের যোগফল ৬০।"], ["I chose three mistakes that I really make.", "সত্যি যে তিনটা ভুল করি সেগুলোই বেছেছি।"], ["I know when to stop Task 1.", "Task 1 কখন থামাব জানি।"]],
      "I will begin with Task 1 and stop after twenty minutes: three to choose the main features, fourteen to write, and three to read it again. For Task 2 I will use five minutes for a plan, thirty for the essay and five for checking. At the end I will look for three things: the s at the end of verbs, missing articles before singular nouns, and sentences that begin with because but have no second half.",
      "Task 1 দিয়ে শুরু করব, বিশ মিনিটে থামব: মূল বৈশিষ্ট্য বাছতে তিন, লিখতে চৌদ্দ, আবার পড়তে তিন। Task 2-তে পরিকল্পনায় পাঁচ, লেখায় ত্রিশ, যাচাইয়ে পাঁচ মিনিট। শেষে তিনটা জিনিস খুঁজব: verb-এর শেষের s, একবচন noun-এর আগে বাদ পড়া article, আর because দিয়ে শুরু কিন্তু বাকি অর্ধেক নেই এমন sentence।"),
    prompt: "w2-university-aim",
  }),
  skill(55, "second", {
    why: t("A whole interview has a rhythm: short answers, then one long one, then a discussion. Today you feel all three in a row.", "পুরো interview-এর একটা ছন্দ আছে: ছোট উত্তর, তারপর একটা লম্বা, তারপর আলোচনা। আজ তিনটাই পরপর করবেন।"),
    points: [
      point("Part 1: 4 to 5 minutes. Part 2: 3 to 4 minutes with the preparation. Part 3: 4 to 5 minutes.", "Part 1: ৪-৫ মিনিট। Part 2: প্রস্তুতিসহ ৩-৪ মিনিট। Part 3: ৪-৫ মিনিট।"),
      point("A weak answer is over when the next question comes. Do not go back to it in your head.", "একটা উত্তর খারাপ হলে পরের প্রশ্ন আসতেই সেটা শেষ। মাথায় ওটা নিয়ে পড়ে থাকবেন না।"),
      point("You may correct yourself once: I go, sorry, I went there last year. That is good, not bad.", "একবার নিজেকে শুধরে নিতে পারেন: I go, sorry, I went there last year। এটা খারাপ নয়, ভালো।"),
    ],
    practice: `
How long is the whole Speaking test? | 11 to 14 minutes / 20 minutes / 5 minutes | Three parts in 11 to 14 minutes. | তিন part মিলে ১১ থেকে ১৪ মিনিট।
You notice a mistake in the middle of a sentence. What is best? | Correct it quickly and go on / Start the whole answer again / Say sorry three times | One quick correction shows control. | একবার দ্রুত শুধরালে নিয়ন্ত্রণ বোঝা যায়।
In which part does the examiner ask about ideas in general? | Part 3 / Part 1 / Part 2 | Part 3 leaves your own life. | Part 3-এ নিজের জীবনের বাইরে যেতে হয়।
What may you write during the test? | Notes in the one minute of Part 2 / Your answers in Part 1 / Nothing at all | Paper and pencil are given for Part 2. | Part 2-এর জন্য কাগজ-পেন্সিল দেওয়া হয়।
You did not hear the question. What do you say? | Sorry, could you repeat that? / Yes. / I don't like this question. | A normal request. | স্বাভাবিক অনুরোধ।`,
    task: speak([10, 120], ["Warm up before the full interview: talk for two minutes about your week, without stopping and without notes.", "পুরো interview-এর আগে গা গরম করুন: না থেমে, note ছাড়া, দুই মিনিট নিজের সপ্তাহ নিয়ে বলুন।"],
      [["I spoke for two minutes.", "দুই মিনিট বলেছি।"], ["I corrected myself at most twice.", "নিজেকে দুবারের বেশি শুধরাইনি।"], ["I went on after every small mistake.", "ছোট ভুলের পরও এগিয়ে গেছি।"]],
      "This week has been busier than usual. On Sunday I started a new project at work, and it means that I have to talk to customers in English every morning. At first I was nervous, but it's going quite well. On Tuesday my brother came to stay, so the house has been full of noise, and we go, sorry, we went to the old town together on Thursday. He'd never seen it. We had kebabs at a place where my father used to take us as children. Apart from that, I've been studying. I do one lesson every evening after dinner, and on Friday there's always a test. I don't look forward to the test itself, but I do like seeing my mistakes get fewer. Tomorrow I'm going to sleep until ten, if my brother lets me.",
      "এই সপ্তাহটা অন্য সময়ের চেয়ে ব্যস্ত ছিল। রবিবার কাজে নতুন project শুরু করেছি, রোজ সকালে ক্রেতাদের সাথে English-এ কথা বলতে হয়। প্রথমে ঘাবড়েছিলাম, এখন ভালোই চলছে। মঙ্গলবার ভাই থাকতে এলো, তাই বাসা সরগরম, আর বৃহস্পতিবার একসাথে পুরান ঢাকায় গেলাম। সে কখনো দেখেনি। ছোটবেলায় বাবা যেখানে নিয়ে যেতেন সেখানে kebab খেলাম। এ ছাড়া পড়ছি। রোজ রাতের খাবারের পর একটা lesson, শুক্রবার test। Test-এর অপেক্ষায় থাকি না, তবে ভুল কমতে দেখা ভালো লাগে। কাল দশটা পর্যন্ত ঘুমাব, ভাই দিলে।"),
  }),
  skill(58, "second", {
    why: t("Pauses are normal. What costs marks is looking for a word for five seconds, or filling every gap with um.", "থামা স্বাভাবিক। নম্বর কমে একটা শব্দ খুঁজতে পাঁচ সেকেন্ড লাগলে, বা প্রতিটা ফাঁকে um বললে।"),
    points: [
      point("Pause between ideas, not in the middle of a phrase: I went to the market / because we had no rice. Not: I went to the / market because we / had no rice.", "ভাবনার মাঝে থামুন, phrase-এর মাঝখানে নয়: I went to the market / because we had no rice। I went to the / market এভাবে নয়।"),
      point("Real fillers: well, actually, you know, let me see, how shall I put it. Use different ones, and not in every sentence.", "আসল filler: well, actually, you know, let me see, how shall I put it। একেকবার একেকটা, প্রতি sentence-এ নয়।"),
      point("The 4-3-2 exercise: tell the same story in four, then three, then two minutes. Each time you pause less.", "4-3-2 exercise: একই গল্প চার মিনিটে, তারপর তিন, তারপর দুই। প্রতিবার কম থামবেন।"),
    ],
    practice: `
Where is the best place for a pause? | I like this city / because it never sleeps. / I like this / city because it never sleeps. / I like this city because / it never sleeps. | Between the two ideas. | দুই ভাবনার মাঝে।
Which is a natural filler? | Let me see / Um um um / Silence of eight seconds | Let me see wins time in real English. | Let me see আসল English-এ সময় এনে দেয়।
You cannot find the word "generous". What do you do? | Say "someone who likes to give" / Stop and think for ten seconds / Say it in Bangla | Describe the meaning and go on. | অর্থটা বলে এগিয়ে যান।
How shall I ___ it? It's a kind of street theatre. | =put;say | How shall I put it. | কীভাবে বলি: how shall I put it।
What happens in the 4-3-2 exercise? | You tell the same story three times, faster each time / You learn 432 words / You speak to three people | Repeating makes it smooth. | বারবার বললে মসৃণ হয়।`,
    task: speak([30, 120], ["Tell the story of a day when everything went right. Record it, count your um and uh, then tell it once more.", "যেদিন সবকিছু ঠিকঠাক হয়েছিল সেই দিনের গল্প বলুন। Record করুন, um আর uh গুনুন, তারপর আরেকবার বলুন।"],
      [["I paused between ideas.", "ভাবনার মাঝে থেমেছি।"], ["The second time had fewer um and uh.", "দ্বিতীয়বার um আর uh কম।"], ["I used two different fillers.", "দুটো আলাদা filler বলেছি।"]],
      "Well, let me think, it was a day in March, about two years ago. I had an interview in the morning, and for once the bus came exactly on time. I even got a seat. The interview was, how shall I put it, more like a friendly chat. They asked me about a small app that I'd built for my uncle's shop, and I could have talked about that for hours. On the way out it started to rain, and a man I'd never met before gave me his umbrella. He said he was going the other way. Then, at lunch, my sister called: her baby had been born during the night. And at five o'clock the company called and offered me the job. I remember sitting on the roof that evening with a cup of tea, and actually I didn't do anything at all. I just sat there and smiled.",
      "আচ্ছা, ভাবি, দিনটা ছিল মার্চের, বছর দুয়েক আগে। সকালে interview ছিল, আর একবারের জন্য bus ঠিক সময়ে এলো। বসার জায়গাও পেলাম। Interview-টা, কীভাবে বলি, বন্ধুসুলভ গল্পের মতো। চাচার দোকানের জন্য বানানো একটা ছোট app নিয়ে জিজ্ঞেস করল, ওটা নিয়ে ঘণ্টার পর ঘণ্টা বলতে পারতাম। বের হতেই বৃষ্টি, অচেনা এক লোক তাঁর ছাতা দিয়ে দিলেন। বললেন তিনি উল্টো দিকে যাচ্ছেন। দুপুরে বোনের ফোন: রাতে তার বাচ্চা হয়েছে। পাঁচটায় company ফোন করে চাকরিটা দিল। মনে আছে সন্ধ্যায় চা নিয়ে ছাদে বসে ছিলাম, আসলে কিছুই করিনি। শুধু বসে হেসেছি।"),
    prompt: "s2-lost-thing",
  }),
  skill(59, "main", {
    why: t("You learn more from writing one essay again than from writing three new ones.", "তিনটা নতুন essay লেখার চেয়ে একটা essay আবার লিখে বেশি শেখা যায়।"),
    points: [
      point("Choose one goal: the criterion with your lowest band. Leave the rest for the next time.", "একটাই লক্ষ্য বাছুন: যে criterion-এ band সবচেয়ে কম। বাকিটা পরের বার।"),
      point("Task Response: is the answer clear, is every idea explained? Coherence: one idea in each paragraph. Words: replace what you used three times. Grammar: fix it, and join two short sentences.", "Task Response: উত্তর পরিষ্কার কিনা, প্রতিটা ভাবনা ব্যাখ্যা করা কিনা। Coherence: প্রতি paragraph-এ এক ভাবনা। শব্দ: তিনবার আসা শব্দ বদলান। Grammar: ঠিক করুন, দুটো ছোট sentence জোড়া দিন।"),
      point("Do not make it longer. A better essay is often shorter.", "লম্বা করবেন না। ভালো essay প্রায়ই ছোট হয়।"),
    ],
    practice: `
Your bands: Task 7, Coherence 6, Words 7, Grammar 7. What do you work on? | Paragraphs and links / Longer words / More ideas | Begin with the lowest. | সবচেয়ে কমটা দিয়ে শুরু করুন।
"People like parks. Parks are good. People go to parks." Which is the best new version? | People like parks because they can rest there for free. / People like parks, people like parks. / Parks, which are parks, are good. | One sentence, one reason, no repetition. | এক sentence, এক কারণ, পুনরাবৃত্তি নেই।
You used "important" six times. Which word can replace it in "an ___ reason"? | essential / importance / much | An essential reason. | জায়গাটায় adjective লাগে: essential।
Join: "The bridge is old. It is still used." The bridge is ___ it is old. | still used although / still used because / used still although that | Although joins two facts that do not fit. | Although উল্টো দুটো তথ্য জোড়ে।
What is the aim of the second version? | One thing better than before / Twice as many words / A new subject | One goal at a time. | একবারে একটা লক্ষ্য।`,
    task: write(100, ["Take the weakest body paragraph from one of your essays and write it again. Then add one sentence that says what you changed.", "নিজের একটা essay-র সবচেয়ে দুর্বল body paragraph নিয়ে আবার লিখুন। শেষে এক sentence-এ লিখুন কী বদলেছেন।"],
      [["I chose one goal before I began.", "শুরুর আগে একটা লক্ষ্য বেছেছি।"], ["The paragraph still has one idea.", "Paragraph-এ এখনও একটাই ভাবনা।"], ["I can say exactly what is better.", "ঠিক কী ভালো হয়েছে বলতে পারি।"]],
      "Free museums bring in people who would otherwise never come. A family of five has to think twice before spending a day's wage on tickets, and children who have never entered such a building often believe that it is not meant for them. When the national museum in my city opened its doors without charge on Fridays, the queue in front of it changed completely: there were rickshaw drivers with their sons, students, and grandmothers who had brought their lunch. Many of them came back on other days and paid. Removing the price for a few hours had turned strangers into visitors. In this version I kept only one idea and explained it with a place that I know, instead of naming three benefits without any example.",
      "ফ্রি museum এমন মানুষকে আনে যারা অন্যথায় কখনো আসত না। পাঁচজনের পরিবার এক দিনের মজুরি ticket-এ খরচের আগে দুবার ভাবে, আর যে শিশু কখনো এমন building-এ ঢোকেনি সে ভাবে এটা তার জন্য নয়। আমার শহরের জাতীয় museum শুক্রবার ফ্রি করলে সারিটা একেবারে বদলে গেল: ছেলেকে নিয়ে রিকশাচালক, শিক্ষার্থী, দুপুরের খাবার নিয়ে দাদিরা। অনেকে অন্য দিনে টাকা দিয়েও ফিরে এলেন। কয়েক ঘণ্টার জন্য দাম তুলে নেওয়ায় অচেনা মানুষ দর্শক হয়ে গেল। এই version-এ উদাহরণ ছাড়া তিনটা সুবিধার বদলে একটাই ভাবনা রেখেছি, চেনা একটা জায়গা দিয়ে বুঝিয়েছি।"),
  }),
  skill(60, "main", {
    why: t("In Part 3 a band 7 answer does not stop after the example. It looks at another side or at the consequences.", "Part 3-এ band 7-এর উত্তর উদাহরণের পরে থামে না। অন্য দিক বা ফলাফলও দেখে।"),
    points: [
      point("Four ways to go deeper: who is different? (that may be true in cities, but...), what if? (if this goes on, ...), why now? (in the past...), what does it mean? (it depends what we call...).", "গভীরে যাওয়ার চার পথ: কার বেলায় আলাদা (that may be true in cities, but...), এমন চললে কী হবে (if this goes on, ...), এখনই কেন (in the past...), কথাটার মানে কী (it depends what we call...)।"),
      point("Say when you are not sure: I'm not an expert, but I imagine that... Honest thinking sounds good.", "নিশ্চিত না হলে বলুন: I'm not an expert, but I imagine that... সৎভাবে ভাবা শুনতে ভালো লাগে।"),
    ],
    practice: `
Which sentence looks at a different group? | That may be true for young people, but my parents see it differently. / I agree with that. / Young people like it. | It limits the idea and opens a new one. | ভাবনাটা সীমিত করে নতুন দিক খোলে।
If this ___ on, small shops will disappear. | goes / will go / went | If + present, then will. | If-এর পরে present, তারপর will।
It depends what we ___ success. | =call;mean by | It asks for the meaning of the word. | শব্দটার মানে নিয়ে প্রশ্ন তোলে।
I'm not an expert, but I ___ that farmers will suffer most. | imagine / am imagining / imagined to | An opinion that stays open. | খোলা রাখা মত।
Which answer goes deepest? | People read less, and I think we'll notice it first in the way they argue. / People read less. / People read less because of phones. | It follows the idea to its effect. | ভাবনাটা তার ফল পর্যন্ত যায়।`,
    task: speak([20, 120], ["Answer two questions in depth: Is it better to rent a home or to buy one? Do people today expect too much from their work?", "দুটো প্রশ্নের গভীর উত্তর দিন: বাসা ভাড়া নেওয়া ভালো, নাকি কেনা? আজকের মানুষ কি কাজের কাছে বেশি আশা করে?"],
      [["I used two of the four ways.", "চার পথের দুটো ব্যবহার করেছি।"], ["Each answer was longer than 40 seconds.", "প্রতিটা উত্তর ৪০ সেকেন্ডের বেশি।"], ["I did not repeat myself.", "একই কথা আবার বলিনি।"]],
      "In my country most people would say buy, because a house means that you belong somewhere. I see the point, but it depends on your age. At twenty-five, a house can be a kind of chain: if a better job comes up in another city, you can't just leave. What worries me is that if prices go on rising like this, the question will disappear, because young people simply won't be able to choose. As for work, hm, it depends what we call too much. My grandfather wanted a salary and a pension. My friends want those too, but they also want their job to have a meaning. Sometimes I think that's healthy, since you spend half your life there. On the other hand, it puts a lot of pressure on a job. Maybe some of that meaning should come from family, or from a hobby.",
      "আমার দেশে বেশির ভাগ মানুষ বলবে কেনা, কারণ বাড়ি মানে কোথাও নিজের একটা জায়গা। যুক্তিটা বুঝি, তবে বয়সের ওপর নির্ভর করে। পঁচিশে বাড়ি একরকম শিকল: অন্য শহরে ভালো চাকরি এলে চলে যাওয়া যায় না। চিন্তার বিষয়, দাম এভাবে বাড়লে প্রশ্নটাই থাকবে না, কারণ তরুণদের বাছার সুযোগই থাকবে না। কাজের কথা বললে, হুম, বেশি বলতে কী বুঝি তার ওপর নির্ভর করে। দাদা চেয়েছিলেন বেতন আর পেনশন। বন্ধুরাও তা চায়, কিন্তু কাজের একটা অর্থও চায়। কখনো মনে হয় এটা ভালো, কারণ অর্ধেক জীবন সেখানেই কাটে। আবার এতে কাজের ওপর অনেক চাপ পড়ে। হয়তো সেই অর্থের কিছুটা পরিবার বা শখ থেকে আসা উচিত।"),
    prompt: "s2-help",
  }),
  skill(60, "second", {
    why: t("For band 7 the overview has to be clear. For band 8 it also has to show that you understood what matters most.", "Band 7-এর জন্য overview পরিষ্কার হতে হবে। Band 8-এর জন্য দেখাতে হবে যে সবচেয়ে জরুরিটা বুঝেছেন।"),
    points: [
      point("Two sentences: the biggest trend or contrast, and the most important exception.", "দুই sentence: সবচেয়ে বড় প্রবণতা বা বৈপরীত্য, আর সবচেয়ে জরুরি ব্যতিক্রম।"),
      point("Test it: could this sentence belong to another chart? If yes, it is too general.", "যাচাই করুন: এই sentence কি অন্য কোনো chart-এও বসানো যায়? গেলে বেশি সাধারণ হয়ে গেছে।"),
      point("Put groups together: both European countries, the three cheaper courses, all crops except rice.", "দল বানান: both European countries, the three cheaper courses, all crops except rice।"),
    ],
    practice: `
Which overview is too general? | Overall, there were many changes over the years. / Overall, coal fell in all four countries except India. / Overall, women spent more on books, but men spent more on games. | It fits every chart. | যেকোনো chart-এই বসে।
Which one groups well? | Sales fell in every region except the south. / Sales fell in the north, in the east, in the west, and not in the south. / Some fell and some rose. | Except says it in one step. | Except এক ধাপেই বলে দেয়।
All the crops ___ rice needed less water in 2020. | except / accept / expect | Except means but not. | Except মানে ছাড়া।
Where should the exact numbers go? | In the detail paragraphs / In the overview / In the first sentence | The overview shows the whole picture. | Overview পুরো ছবিটা দেখায়।
* Overall, it can be seen that the sales was increased. | =Overall, it can be seen that sales increased.;Overall, sales increased.;Overall, it can be seen that the sales increased. | Sales increase by themselves: no was. | Sales নিজে বাড়ে: was লাগে না।`,
    task: write(50, ["Write only the overview, two sentences each, for two charts in the Chart Lab. Do not look at the model first.", "Chart Lab-এর দুটো chart-এর শুধু overview লিখুন, প্রতিটা দুই sentence। আগে model দেখবেন না।"],
      [["No exact numbers.", "নির্দিষ্ট সংখ্যা নেই।"], ["Each overview fits only its own chart.", "প্রতিটা overview শুধু নিজের chart-এ মানায়।"], ["I grouped at least two things.", "অন্তত দুটো জিনিস একসাথে দল করেছি।"]],
      "Overall, tourism grew in all five regions, but by far the fastest in the two that are close to the sea. The mountain region, which had been the favourite at the beginning, had fallen to third place by the end. Overall, families spent most of their money on food and housing in both years. The share of transport, however, rose so strongly that it overtook clothing and became the third largest part of the budget.",
      "মোটের ওপর পাঁচটা অঞ্চলেই পর্যটন বেড়েছে, তবে সাগরের কাছের দুটোয় সবচেয়ে দ্রুত। শুরুতে সবার প্রিয় পাহাড়ি অঞ্চল শেষে তৃতীয় স্থানে নেমে গেছে। মোটের ওপর দুই বছরেই পরিবারের বেশির ভাগ টাকা গেছে খাবার আর বাসস্থানে। তবে যাতায়াতের অংশ এত বেড়েছে যে কাপড়কে ছাড়িয়ে budget-এর তৃতীয় বড় অংশ হয়েছে।"),
    prompt: "w1-electricity",
  }),
  skill(62, "main", {
    why: t("First you write under time, as in the exam. Then you rewrite without a clock and see what you can really do.", "আগে পরীক্ষার মতো সময় ধরে লিখুন। তারপর ঘড়ি ছাড়া আবার লিখুন, দেখুন আসলে কতটা পারেন।"),
    points: [
      point("The difference between the two versions is your training plan: what you can do slowly, you can learn to do quickly.", "দুই version-এর তফাতটাই আপনার practice-এর তালিকা: ধীরে যা পারেন, তা দ্রুত করতেও শেখা যায়।"),
      point("When you rewrite, first repair the thesis, then the first sentence of every paragraph, and only then the words.", "আবার লেখার সময় আগে thesis, তারপর প্রতি paragraph-এর প্রথম sentence, সবশেষে শব্দ ঠিক করুন।"),
    ],
    practice: `
What do you repair first? | The thesis / The spelling / The last sentence | If the answer is not clear, nothing else helps. | উত্তর পরিষ্কার না হলে বাকি কিছুতে লাভ নেই।
Read only the first sentence of each paragraph. What should you see? | The whole argument in short / Four examples / Nothing useful | That is a good test for structure. | কাঠামো যাচাইয়ের ভালো উপায়।
Which thesis is stronger? | Zoos should stay open, but only those that protect animals in danger. / Zoos are good and bad. / I will write about zoos. | It takes a position with a limit. | সীমাসহ একটা অবস্থান নেয়।
Put in one word: ___ the cost is high, the benefits last for decades. | =Although;Though;While | It joins two facts that pull in different directions. | উল্টো দিকের দুটো তথ্য জোড়ে।
Which ending is best? | For these reasons, I believe the money is well spent. / That is all I know. / Thank you for reading. | It answers the question again. | প্রশ্নটার উত্তর আবার দেয়।`,
    task: write(60, ["After the timed essay, read only the first sentence of each paragraph. Write these sentences here, improved, so that they tell the whole argument.", "সময় ধরে essay লেখার পর প্রতি paragraph-এর শুধু প্রথম sentence পড়ুন। সেগুলো আরও ভালো করে এখানে লিখুন, যেন পুরো যুক্তিটা বোঝা যায়।"],
      [["Four sentences, one for each paragraph.", "চারটা sentence, প্রতি paragraph-এ একটা।"], ["My position is in the first and the last.", "প্রথম আর শেষটায় আমার মত আছে।"], ["Each of the middle ones has one idea.", "মাঝের প্রতিটায় একটা ভাবনা।"]],
      "Protecting wild animals costs money, but I am convinced that it is worth every cent. The strongest reason is that many species keep alive the forests and rivers on which we ourselves depend. A second reason is fairness, because animals have disappeared mainly as a result of what people have done. For these reasons, governments should treat nature as part of the budget and not as a luxury.",
      "বন্যপ্রাণী রক্ষায় টাকা লাগে, কিন্তু আমি নিশ্চিত প্রতিটা পয়সা সার্থক। সবচেয়ে বড় কারণ, অনেক প্রাণী সেই বন আর নদী বাঁচিয়ে রাখে যার ওপর আমরা নিজেরাও নির্ভর করি। দ্বিতীয় কারণ ন্যায্যতা, কারণ প্রাণীগুলো হারিয়েছে মূলত মানুষের কাজের ফলে। তাই সরকারের উচিত প্রকৃতিকে বিলাসিতা নয়, budget-এর অংশ হিসেবে দেখা।"),
    prompt: "w2-wild-places",
  }),
  skill(62, "second", {
    why: t("Good stories have a small surprise. If you plan the surprise first, the rest of the card almost tells itself.", "ভালো গল্পে ছোট একটা চমক থাকে। চমকটা আগে ঠিক করলে card-এর বাকিটা নিজেই এগোয়।"),
    points: [
      point("Plan from the end: what is the last picture? Then ask what the listener has to know before it.", "শেষ থেকে পরিকল্পনা করুন: শেষ ছবিটা কী? তারপর ভাবুন, তার আগে শ্রোতাকে কী জানতে হবে।"),
      point("Mix the past forms: I had been waiting for an hour when the door opened and a boy came out.", "অতীতের রূপ মেশান: I had been waiting for an hour when the door opened and a boy came out।"),
      point("Use direct speech once. It makes the voice lively: And she said, \"You're early.\"", "একবার সরাসরি কথা বলুন। গলা জীবন্ত হয়: And she said, \"You're early.\""),
    ],
    practice: `
I ___ been waiting for an hour when she arrived. | =had | It went on before another past action. | আরেকটা অতীত কাজের আগে চলছিল।
What do you plan first? | The last picture / The first word / The weather | Then you know where you are going. | তাহলে কোথায় যাচ্ছেন জানা থাকে।
Which sentence makes a story lively? | And then he whispered, "Don't move." / He told me not to move at that time. / Moving was not possible. | Direct speech. | সরাসরি কথা।
To my ___, the door was open. | =surprise | To my surprise: I was surprised. | To my surprise মানে অবাক হয়ে দেখলাম।
* When I was opened the box, it was empty. | =When I opened the box, it was empty. | I did it: opened, without was. | আমি খুলেছি: opened, was ছাড়া।`,
    task: speak([60, 120], ["Describe a time when you received a surprise. Say when it was, what you were doing, what happened, and why you still remember it.", "চমকে যাওয়ার মতো একটা ঘটনা বলুন: কখন, কী করছিলেন, কী হলো, কেন এখনও মনে আছে।"],
      [["I kept the surprise for the right moment.", "চমকটা ঠিক সময়ের জন্য রেখেছি।"], ["I used had been or had.", "had been বা had ব্যবহার করেছি।"], ["I used direct speech once.", "একবার সরাসরি কথা বলেছি।"]],
      "This happened on my thirtieth birthday. I don't like parties, and I'd told everybody that I wanted to be left alone. So I was a bit surprised when nobody, not even my mother, called me that day. By the evening I'd been sitting in front of the computer for ten hours, and honestly I was feeling sorry for myself. Then the bell rang. It was the old man from the ground floor. He said, \"There's water coming through my ceiling. Come quickly.\" So I ran down in my slippers, without even combing my hair. He opened the door, and there was no water. There were about twenty people in his living room, my parents, my friends from school, even my first teacher. Nobody shouted. They just stood there and smiled. I still remember it because they'd found a way to respect what I had asked for, and to ignore it at the same time.",
      "আমার ত্রিশতম জন্মদিনের ঘটনা। Party পছন্দ করি না, সবাইকে বলেছিলাম একা থাকতে চাই। তাই একটু অবাক হলাম যখন সেদিন কেউ, এমনকি মা-ও ফোন করলেন না। সন্ধ্যা পর্যন্ত দশ ঘণ্টা computer-এর সামনে, সত্যি বলতে নিজের জন্য মায়াই হচ্ছিল। তখন bell বাজল। নিচতলার বৃদ্ধ। বললেন, ছাদ দিয়ে পানি পড়ছে, তাড়াতাড়ি আসো। Slipper পায়ে চুল না আঁচড়েই দৌড়ালাম। দরজা খুলতেই দেখি পানি নেই। বসার ঘরে জনা বিশেক মানুষ: বাবা-মা, স্কুলের বন্ধুরা, এমনকি প্রথম শিক্ষকও। কেউ চিৎকার করেনি, শুধু দাঁড়িয়ে হাসছিল। এখনও মনে আছে, কারণ আমার ইচ্ছেকে একই সাথে সম্মান আর উপেক্ষা করার একটা পথ ওরা বের করেছিল।"),
    prompt: "s2-gift",
  }),
  skill(65, "second", {
    why: t("Examiners do not want a British or an American accent. They want to understand you without effort, and stress does most of that work.", "Examiner British বা American accent চান না। চান সহজে বুঝতে, আর তার বেশির ভাগটাই করে stress।"),
    points: [
      point("In each group of words one word is the strongest: I bought it in DHAka, not in KHULna.", "প্রতিটা শব্দদলে একটা শব্দ সবচেয়ে জোরে: I bought it in DHAka, not in KHULna।"),
      point("Small words are short: to, of, a, for, and, can. Big words are long: nouns, verbs, adjectives.", "ছোট শব্দ ছোট করে: to, of, a, for, and, can। বড় শব্দ লম্বা করে: noun, verb, adjective।"),
      point("The voice goes down at the end of a statement and of a what/why question, and up at the end of a yes/no question.", "সাধারণ কথা আর what/why প্রশ্নের শেষে গলা নামে, yes/no প্রশ্নের শেষে ওঠে।"),
    ],
    practice: `
I didn't say he took it. I said he BORrowed it. Which word is strongest? | borrowed / he / it | It carries the new idea. | নতুন কথাটা সেখানে।
Which words are usually short and weak? | of, to, a / market, buy, cold / never, always, three | Grammar words are weak. | Grammar-এর শব্দগুলো হালকা।
Where is the stress in photography? | phoTOgraphy / PHOtography / photograPHY | The same word family moves its stress: PHOtograph, phoTOgraphy. | একই পরিবারে stress সরে: PHOtograph, phoTOgraphy।
"Are you ready?" The voice at the end goes | up / down / nowhere | A yes/no question. | Yes/no প্রশ্ন।
"Where do you live?" The voice at the end goes | down / up / nowhere | A question with where, why or what usually falls. | Where, why, what দিয়ে প্রশ্নে গলা সাধারণত নামে।`,
    task: speak([40, 90], ["Read this aloud twice, and then tell it in your own words: \"I thought the exam was on Monday. It was on Sunday. I ran to the station, but the train had gone. A taxi driver saw my face and said, get in. I have never forgotten him.\"", "এটা দুবার জোরে পড়ুন, তারপর নিজের ভাষায় বলুন: \"I thought the exam was on Monday. It was on Sunday. I ran to the station, but the train had gone. A taxi driver saw my face and said, get in. I have never forgotten him.\""],
      [["Sunday was stronger than Monday.", "Sunday শব্দটা Monday-র চেয়ে জোরে ছিল।"], ["to, the and but were short.", "to, the, but ছোট করে বলেছি।"], ["My voice went down at the end of each sentence.", "প্রতি sentence-এর শেষে গলা নেমেছে।"]],
      "I was sure that the exam was on Monday, but in fact it was on Sunday. When I found out, I had forty minutes. I ran to the station, and of course the train had just left. I must have looked terrible, because a taxi driver stopped and simply said, get in. He didn't ask for the address until we were moving. I got there with two minutes to spare, and he wouldn't take the full price. I've never forgotten his face.",
      "নিশ্চিত ছিলাম পরীক্ষা সোমবার, আসলে ছিল রবিবার। জানতে পারলাম যখন, হাতে চল্লিশ মিনিট। স্টেশনে দৌড়ালাম, আর train তখনই ছেড়ে গেছে। নিশ্চয়ই খুব খারাপ দেখাচ্ছিল, কারণ এক taxi driver থেমে শুধু বললেন, উঠুন। গাড়ি চলতে শুরু করার পর ঠিকানা জিজ্ঞেস করলেন। দুই মিনিট হাতে থাকতে পৌঁছালাম, পুরো ভাড়াও নিলেন না। তাঁর মুখটা কখনো ভুলিনি।"),
  }),
  skill(66, "main", {
    why: t("You know all types of Task 1 now. What is left is doing one in twenty minutes without panic.", "Task 1-এর সব ধরন এখন চেনা। বাকি শুধু না ঘাবড়ে বিশ মিনিটে শেষ করা।"),
    points: [
      point("Minute 0 to 3: what is measured, which years, highest, lowest, biggest change, one surprise. Mark them on the paper.", "মিনিট ০-৩: কী মাপা হয়েছে, কোন বছর, সবচেয়ে বেশি, কম, বড় পরিবর্তন, একটা চমক। কাগজে দাগ দিন।"),
      point("Minute 3 to 17: first sentence, overview, two paragraphs. Write the overview second, never last.", "মিনিট ৩-১৭: প্রথম sentence, overview, দুটো paragraph। Overview দ্বিতীয়তে লিখুন, কখনো শেষে নয়।"),
      point("Minute 17 to 20: check units (thousand, million, per cent), tenses and the years.", "মিনিট ১৭-২০: একক (thousand, million, per cent), কাল আর বছর মিলিয়ে দেখুন।"),
    ],
    practice: `
The chart has numbers in millions. You write "35 people". What is wrong? | The unit is missing: 35 million / The number is too small to report / Nothing | Check the units at the end. | শেষে একক মিলিয়ে দেখুন।
The chart goes from 1990 to 2030. Which tense for 2030? | is expected to / was / has been | The future in a chart: is expected to, is likely to. | Chart-এ ভবিষ্যৎ: is expected to, is likely to।
Only four minutes are left and there is no overview. What do you do? | Write it now, even at the end / Leave it out / Write more numbers | Without one, Task Achievement cannot rise above 6. | এটা ছাড়া Task Achievement 6-এর ওপরে ওঠে না।
How many details do you need? | The important ones, with numbers / All of them / None | Choose, and support with numbers. | বাছুন, আর সংখ্যা দিয়ে দেখান।
The figure is expected ___ reach 9 billion by 2050. | =to | Be expected to + verb. | ঠিক রূপ: be expected to + verb।`,
    task: write(40, ["Practise only the first three minutes, with three charts from the Chart Lab. For each one, write in note form: highest, lowest, biggest change, surprise.", "শুধু প্রথম তিন মিনিট practice করুন, Chart Lab-এর তিনটা chart নিয়ে। প্রতিটার জন্য note আকারে লিখুন: সবচেয়ে বেশি, কম, বড় পরিবর্তন, চমক।"],
      [["I needed no more than three minutes for each.", "প্রতিটায় তিন মিনিটের বেশি লাগেনি।"], ["I found one surprise in each chart.", "প্রতি chart-এ একটা চমক পেয়েছি।"]],
      "Chart one: highest Norway in 2020, lowest India in 1990, biggest change India, surprise: the United Kingdom fell after 2010. Chart two: highest food, lowest leisure, biggest change housing, surprise: clothing stayed exactly the same. Chart three: highest in July, lowest in January, biggest change from March to May, surprise: a second peak in October.",
      "Chart এক: সবচেয়ে বেশি 2020-এ Norway, কম 1990-এ India, বড় পরিবর্তন India, চমক: 2010-এর পর United Kingdom কমেছে। Chart দুই: সবচেয়ে বেশি খাবার, কম অবসর, বড় পরিবর্তন বাসস্থান, চমক: কাপড় ঠিক একই থেকেছে। Chart তিন: সবচেয়ে বেশি জুলাই, কম জানুয়ারি, বড় পরিবর্তন মার্চ থেকে মে, চমক: অক্টোবরে দ্বিতীয় চূড়া।"),
    prompt: "w1-meat-fish",
  }),
  skill(67, "main", {
    why: t("You cannot prepare every card. You can prepare six or seven stories and learn to bend them.", "সব card-এর প্রস্তুতি নেওয়া যায় না। ছয়-সাতটা গল্প তৈরি রেখে সেগুলো ঘুরিয়ে নেওয়া শেখা যায়।"),
    points: [
      point("One journey can answer: a time you were late, a person who helped you, a place you remember, a problem you solved.", "একটা যাত্রার গল্প দিয়েই হয়: দেরি হওয়ার ঘটনা, যিনি সাহায্য করেছেন, মনে থাকা জায়গা, সমাধান করা সমস্যা।"),
      point("Change the first and the last sentence so that the card, not your story, is in front.", "প্রথম আর শেষ sentence বদলান, যাতে আপনার গল্প নয়, card-টাই সামনে থাকে।"),
      point("If you really have nothing, say so and imagine: I've never done this, but I can tell you about a friend who did.", "সত্যিই কিছু না থাকলে বলুন আর কল্পনা করুন: I've never done this, but I can tell you about a friend who did।"),
    ],
    practice: `
Your story: a neighbour repaired your bicycle. Which card does NOT fit? | A building you like / A person who helped you / Something that was broken | The other two can use it easily. | বাকি দুটোয় সহজেই মানায়।
What do you change when you use a story for another card? | The beginning and the end / Nothing / All the facts | So that it answers this card. | যাতে এই card-এর উত্তর হয়।
You have never been on a boat, and the card asks for a boat trip. What is best? | Talk about a friend's trip and say so / Say that you have no answer / Talk about a train without a word | The examiner marks English, not your life. | Examiner English দেখেন, আপনার জীবন নয়।
How many stories are enough for most cards? | Six or seven / One / Fifty | A few, if you can bend them. | অল্প কয়েকটা, ঘোরাতে পারলে।
Although it was a small thing, it ___ a big difference to me. | =made | Make a difference. | তফাত গড়ে দেওয়া: make a difference।`,
    task: speak([60, 120], ["Choose a story that you have told before, and use it for this card: Describe a time when you needed patience. Say when it was, what you were waiting for, what you did, and what you learnt.", "আগে বলা একটা গল্প বেছে এই card-এর জন্য ব্যবহার করুন: ধৈর্য লেগেছিল এমন একটা সময়ের কথা বলুন: কখন, কীসের অপেক্ষা, কী করলেন, কী শিখলেন।"],
      [["My first sentence speaks about patience.", "প্রথম sentence ধৈর্য নিয়ে।"], ["All four points are covered.", "চারটা point-ই আছে।"], ["The end comes back to the card.", "শেষটা card-এ ফিরে আসে।"]],
      "I'm not a patient person, so this card makes me smile. The time I needed it most was on the way to my cousin's wedding, when our bus broke down at two in the morning. We were somewhere between Dhaka and Sylhet, there was no light, and the driver told us that help would come in an hour. It took three. At first I walked up and down and looked at my phone every minute, which helped nobody. Then I noticed an old couple who had spread a cloth on the grass and were drinking tea from a flask, as if this were a picnic. They offered me a cup. We talked about their children, and they asked me about my work, and when the lights of the other bus finally appeared, I was almost sorry. What I learnt is that waiting is easier when you stop fighting it. I still look at my phone too often, but sometimes I think of that flask.",
      "আমি ধৈর্যশীল নই, তাই card-টা দেখে হাসি পায়। সবচেয়ে বেশি দরকার হয়েছিল চাচাতো ভাইয়ের বিয়েতে যাওয়ার পথে, রাত দুটোয় bus নষ্ট হলে। ঢাকা আর সিলেটের মাঝে কোথাও, আলো নেই, driver বললেন এক ঘণ্টায় সাহায্য আসবে। লাগল তিন ঘণ্টা। প্রথমে পায়চারি করলাম, প্রতি মিনিটে phone দেখলাম, কারও লাভ হলো না। তারপর দেখি এক বৃদ্ধ দম্পতি ঘাসে কাপড় পেতে flask থেকে চা খাচ্ছেন, যেন পিকনিক। আমাকেও এক কাপ দিলেন। ছেলেমেয়েদের কথা বললেন, আমার কাজের কথা জিজ্ঞেস করলেন, আর অন্য bus-এর আলো দেখা যেতে প্রায় মন খারাপ হলো। শিখেছি, লড়াই থামালে অপেক্ষা সহজ হয়। এখনও phone বেশি দেখি, তবে মাঝে মাঝে ওই flask-টার কথা মনে পড়ে।"),
    prompt: "s2-noise",
  }),
  skill(67, "second", {
    why: t("Forty minutes are enough if the first five go into the plan. Writers who start at once often stop in the middle.", "প্রথম পাঁচ মিনিট পরিকল্পনায় দিলে চল্লিশ মিনিটই যথেষ্ট। সাথে সাথে লিখতে শুরু করলে প্রায়ই মাঝখানে আটকে যেতে হয়।"),
    points: [
      point("Minute 5: plan ready. Minute 10: introduction done. Minute 20: first body paragraph done. Minute 30: second one done. Minute 35: conclusion. Then check.", "মিনিট ৫: পরিকল্পনা শেষ। ১০: ভূমিকা। ২০: প্রথম body paragraph। ৩০: দ্বিতীয়টা। ৩৫: উপসংহার। তারপর যাচাই।"),
      point("If you are late at minute 20, make the second paragraph shorter, but never leave out the conclusion.", "২০ মিনিটে পিছিয়ে থাকলে দ্বিতীয় paragraph ছোট করুন, কিন্তু উপসংহার কখনো বাদ দেবেন না।"),
    ],
    practice: `
It is minute 22, and your first body paragraph is not finished. What now? | Finish it in one sentence and go on / Delete it / Begin the essay again | Keep the structure. | কাঠামোটা বাঁচান।
What is in a five-minute plan? | My answer, two main ideas, one example for each / The full introduction / Twenty new words | That is all you need to start. | শুরু করতে এটুকুই লাগে।
Which question type needs two answers in the introduction? | Why does this happen, and what can be done? / Do you agree? / Is this positive or negative? | Two questions, two answers. | দুই প্রশ্ন, দুই উত্তর।
At minute 35 you have 265 words. What do you do? | Write the conclusion and check / Add a third main idea / Count again | 265 is enough. | 265-ই যথেষ্ট।
You have to ___ sure that every paragraph has a clear first sentence. | =make | Make sure. | নিশ্চিত করা: make sure।`,
    task: write(40, ["Give yourself five minutes. Plan an essay on this question: Should cities make public transport free? Write only your answer, two ideas and two examples.", "পাঁচ মিনিট সময় নিন। এই প্রশ্নের essay-র পরিকল্পনা করুন: শহরে গণপরিবহন কি ফ্রি করা উচিত? শুধু আপনার উত্তর, দুটো ভাবনা আর দুটো উদাহরণ লিখুন।"],
      [["I needed five minutes or less.", "পাঁচ মিনিট বা কম লেগেছে।"], ["The two ideas are really different.", "ভাবনা দুটো সত্যিই আলাদা।"], ["Each example is concrete.", "প্রতিটা উদাহরণ বাস্তব।"]],
      "Answer: not free for all, but free for students and older people. Idea one: money has to come from somewhere, and good buses matter more than free ones. Example: people in my street take a taxi because the bus comes once an hour. Idea two: some groups really need help. Example: my neighbour stays at home because two tickets cost as much as her lunch.",
      "উত্তর: সবার জন্য ফ্রি নয়, শিক্ষার্থী আর বয়স্কদের জন্য ফ্রি। ভাবনা এক: টাকা কোথাও থেকে আসতেই হবে, ফ্রি bus-এর চেয়ে ভালো bus জরুরি। উদাহরণ: আমার রাস্তার মানুষ taxi নেন, কারণ bus আসে ঘণ্টায় একবার। ভাবনা দুই: কিছু মানুষের সত্যিই সাহায্য লাগে। উদাহরণ: প্রতিবেশী বাসায় বসে থাকেন, কারণ দুটো ticket-এর দাম তাঁর দুপুরের খাবারের সমান।"),
    prompt: "w2-free-transport",
  }),
  skill(69, "main", {
    why: t("An essay is not a talk. A formal style is part of Task Response and of Lexical Resource.", "Essay মানে আড্ডা নয়। Formal ভাষা Task Response আর Lexical Resource দুটোরই অংশ।"),
    points: [
      point("Write in full: do not, it is, cannot. No don't, it's, can't.", "পুরো রূপ লিখুন: do not, it is, cannot। don't, it's, can't নয়।"),
      point("Change spoken words: a lot of becomes many or much, kids becomes children, get becomes receive or become, big becomes considerable.", "মুখের শব্দ বদলান: a lot of থেকে many বা much, kids থেকে children, get থেকে receive বা become, big থেকে considerable।"),
      point("No questions to the reader, no exclamation marks, no and so on, no etc.", "পাঠককে প্রশ্ন নয়, বিস্ময়চিহ্ন নয়, and so on বা etc. নয়।"),
      point("Formal does not mean complicated. Short, clear sentences are formal too.", "Formal মানে জটিল নয়। ছোট পরিষ্কার sentence-ও formal।"),
    ],
    practice: `
Which sentence is formal? | Many children cannot concentrate in noisy rooms. / Lots of kids can't focus when it's noisy. / Kids go crazy with noise! | Full forms and neutral words. | পুরো রূপ আর নিরপেক্ষ শব্দ।
More formal than "get better" | improve / get more good / become well | One exact verb. | একটা সঠিক verb।
More formal than "a big problem" | a serious problem / a huge big problem / a crazy problem | Serious fits problem. | problem-এর সাথে serious মানায়।
Which one belongs in an essay? | It is clear that prices will not fall. / It's clear that prices won't fall. / It's clear prices will not fall. | No short forms in an essay. | Essay-তে সংক্ষিপ্ত রূপ নয়।
Which ending is NOT suitable? | Buses, trains, etc. / Buses, trains and trams / Public transport such as trains | Etc. tells the examiner that you stopped thinking. | Etc. মানে আপনি আর ভাবেননি।`,
    task: write(90, ["Write this again in a formal style: \"Nowadays loads of people are crazy about fast food. It's cheap and it's really tasty, so kids want it all the time! But it's super bad for you and you'll get fat etc. I guess schools should do something, don't you think?\" Add one reason of your own.", "এটা formal ভাষায় আবার লিখুন: \"Nowadays loads of people are crazy about fast food. It's cheap and it's really tasty, so kids want it all the time! But it's super bad for you and you'll get fat etc. I guess schools should do something, don't you think?\" নিজের একটা কারণ যোগ করুন।"],
      [["No short forms.", "সংক্ষিপ্ত রূপ নেই।"], ["No question to the reader.", "পাঠককে প্রশ্ন নেই।"], ["The opinion is clear: I believe that...", "মত পরিষ্কার: I believe that..."]],
      "Fast food has become extremely popular, particularly among children, because it is cheap, widely available and full of flavour. Its effects on health, however, are serious. Such meals contain a great deal of salt, sugar and fat, and people who eat them several times a week are more likely to gain weight and to suffer from heart disease. I therefore believe that schools should take an active part in changing this habit. They could offer affordable lunches prepared from fresh ingredients, and they could teach pupils how food is produced. Habits that are formed at an early age usually last, which is why the classroom is the right place to begin.",
      "Fast food খুব জনপ্রিয় হয়েছে, বিশেষ করে শিশুদের মধ্যে, কারণ সস্তা, সবখানে মেলে আর স্বাদে ভরা। তবে স্বাস্থ্যের ওপর এর প্রভাব গুরুতর। এসব খাবারে অনেক লবণ, চিনি আর চর্বি থাকে, আর যারা সপ্তাহে কয়েকবার খায় তাদের ওজন বাড়া ও হৃদরোগের সম্ভাবনা বেশি। তাই মনে করি এই অভ্যাস বদলাতে স্কুলের সক্রিয় ভূমিকা নেওয়া উচিত। তাজা উপকরণের সাশ্রয়ী দুপুরের খাবার দেওয়া যায়, আর খাবার কীভাবে তৈরি হয় শেখানো যায়। ছোটবেলায় গড়া অভ্যাস সাধারণত টেকে, তাই শুরুর সঠিক জায়গা classroom।"),
    prompt: "w2-sports-companies",
  }),
  skill(69, "second", {
    why: t("The last questions of Part 3 are the most abstract: success, freedom, happiness. Bring them down to something you can see.", "Part 3-এর শেষ প্রশ্নগুলো সবচেয়ে বিমূর্ত: সাফল্য, স্বাধীনতা, সুখ। এগুলোকে চোখে দেখা যায় এমন কিছুতে নামিয়ে আনুন।"),
    points: [
      point("Start with what the word means to you, then give one person or one moment: For me, success means... Think of a farmer who...", "শব্দটা আপনার কাছে কী মানে তা দিয়ে শুরু করুন, তারপর একজন মানুষ বা একটা মুহূর্ত: For me, success means... Think of a farmer who..."),
      point("Show that you see more than one side: to some extent, in the short run, in the long run, not necessarily.", "একাধিক দিক দেখেন তা বোঝান: to some extent, in the short run, in the long run, not necessarily।"),
    ],
    practice: `
"What is success?" Which beginning helps you most? | For me, it means doing work that somebody needs. / Success is a noun. / I don't know, it is difficult. | A meaning of your own opens the answer. | নিজের একটা মানে দিলে উত্তর খুলে যায়।
Does money bring happiness? Not ___. | necessarily / necessary / necessity | Not necessarily: not always. | Not necessarily মানে সবসময় নয়।
It is hard at first, but in the long ___ it pays off. | =run;term | In the long run: after a long time. | In the long run মানে শেষ পর্যন্ত, অনেক দিন পর।
I agree to some ___. | =extent;degree | To some extent: partly. | To some extent মানে কিছুটা।
Which example makes "freedom" concrete? | My grandmother was the first girl in her village who could choose her school. / Freedom is very important. / Everybody wants freedom. | One person, one choice. | একজন মানুষ, একটা সিদ্ধান্ত।`,
    task: speak([20, 120], ["Answer in depth: What makes a person successful? Can too much choice make people unhappy?", "গভীর উত্তর দিন: কী একজন মানুষকে সফল করে? বেশি পছন্দের সুযোগ কি মানুষকে অসুখী করতে পারে?"],
      [["I said what the word means to me.", "শব্দটা আমার কাছে কী মানে বলেছি।"], ["I gave one person as an example.", "একজন মানুষের উদাহরণ দিয়েছি।"], ["I used not necessarily or to some extent.", "not necessarily বা to some extent বলেছি।"]],
      "For me, a successful person is somebody whose work would be missed. It's not necessarily about money. Think of the man who repairs shoes at the corner of our street. He isn't rich, but when he was ill for a month, the whole neighbourhood asked about him. I'd call that success. As for choice, to some extent, yes. My father had two kinds of jobs to choose from, and he never wondered what else he could have become. I have hundreds, and I sometimes lie awake thinking about the ones I didn't take. In the short run, choice feels like freedom. In the long run, I think you only become happy when you stop comparing and say, this is mine.",
      "আমার কাছে সফল মানুষ তিনি, যাঁর কাজ না থাকলে মানুষ টের পায়। টাকাই সব নয়। আমাদের রাস্তার মোড়ে যিনি জুতা সারান তাঁর কথা ভাবুন। ধনী নন, কিন্তু এক মাস অসুস্থ থাকলে পুরো পাড়া খোঁজ নিয়েছে। আমি এটাকেই সাফল্য বলব। পছন্দের কথা বললে, কিছুটা, হ্যাঁ। বাবার সামনে দুই রকম চাকরি ছিল, আর কী হতে পারতেন ভাবেননি। আমার সামনে শত শত, মাঝে মাঝে যেগুলো নিইনি সেগুলো ভেবে ঘুম আসে না। অল্প সময়ে পছন্দ মানে স্বাধীনতা মনে হয়। শেষ পর্যন্ত মনে হয়, তুলনা থামিয়ে এটাই আমার বলতে পারলেই মানুষ সুখী হয়।"),
    prompt: "s2-famous-person",
  }),
];
