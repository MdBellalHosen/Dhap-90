import { more, point, slip, t } from "./format";

/* What the 72 lessons of the plan leave out, B2 to C2. */

export const GRAMMAR_MORE_2 = [
  more(11, ["Past perfect continuous: had been doing", "Past perfect continuous: had been doing"], 15, {
    why: t("It explains a result in the past. A story in Part 2 sounds richer with one of these.", "অতীতের একটা ফলের কারণ বোঝায়। Part 2-এর গল্পে একটা থাকলেই ভালো শোনায়।"),
    points: [
      point("Had been + -ing: going on for some time before another moment in the past.", "Had been + -ing: অতীতের একটা মুহূর্তের আগে কিছুক্ষণ ধরে চলছিল।", [["We had been waiting for an hour when the bus came.", "Bus আসার আগে আমরা এক ঘণ্টা ধরে অপেক্ষা করছিলাম।"]]),
      point("How long matters here. If only the result matters, use the past perfect: had written three letters.", "এখানে কতক্ষণ সেটাই আসল। শুধু ফল জরুরি হলে past perfect: had written three letters।", [["Her eyes were red. She had been crying.", "তার চোখ লাল ছিল। সে কাঁদছিল।"]]),
      point("Not with know, be, have (own): had known him for years.", "Know, be, have (মালিকানা)-এ নয়: had known him for years।", [["I had known him for years before we worked together.", "একসাথে কাজ করার আগে বহু বছর ধরে তাকে চিনতাম।"]]),
    ],
    slips: [
      slip("He was tired because he was working all night.", "He was tired because he had been working all night.", "The work came first, and then he was tired.", "আগে কাজ, তারপর ক্লান্তি।"),
      slip("I had been knowing her for a year.", "I had known her for a year.", "Know takes no -ing.", "Know-এ -ing হয় না।"),
    ],
    worked: ["The ground was wet. It ___ (rain).", "had been raining", [
      ["Was wet: a moment in the past.", "Was wet: অতীতের একটা মুহূর্ত।"],
      ["The rain came before it and went on for a while.", "বৃষ্টি তার আগে, কিছুক্ষণ ধরে।"],
      ["Had been raining.", "তাই: Had been raining।"],
    ]],
    practice: `
She ___ English for ten years before she moved to Canada. | had been learning / has been learning / was learning | Before another past moment. | অতীতের আরেক মুহূর্তের আগে।
They were hot because they ___ football. | had been playing / have been playing / play | The result is in the past. | ফলটা অতীতে।
I ___ him since school when he died. | had known / had been knowing / have known | Know takes no -ing. | Know-এ -ing হয় না।
By noon he ___ three emails. | had written / had been writing / has written | A number shows a result. | সংখ্যা মানে ফল।
How long ___ you been waiting when the doctor came? | had / have / were | The doctor came: past. | Doctor এলেন: অতীত।
The road was closed because it had ___ (snow) all night. | =been snowing | Had been + -ing. | এখানে হবে: Had been + -ing।
He had been ___ (drive) for six hours when he had the accident. | =driving | Had been + -ing. | এখানে হবে: Had been + -ing।
* We had been walk for an hour. | =We had been walking for an hour. | Been + -ing. | Been-এর পরে -ing।
* She was ill because she had been eat bad fish. | =She was ill because she had been eating bad fish;She was ill because she had eaten bad fish. | Been eating, or had eaten. | Been eating, বা had eaten।
* When I arrived, they have been talking for hours. | =When I arrived, they had been talking for hours. | I arrived: past, so had. | I arrived অতীত, তাই had।`,
    use: t("Part 2: begin in the middle. I had been saving for a year when I finally bought it.", "Part 2: মাঝখান থেকে শুরু করুন। I had been saving for a year when I finally bought it।"),
  }),
  more(12, ["Future perfect, and the future seen from the past", "Future perfect, আর অতীত থেকে দেখা ভবিষ্যৎ"], 20, {
    why: t("Task 1 charts often end in 2040. By 2040, the number will have doubled is the sentence you need.", "Task 1-এর chart প্রায়ই 2040-এ শেষ হয়। তখন দরকার: By 2040, the number will have doubled।"),
    points: [
      point("Will have + past participle: finished before a time in the future. By is the sign.", "Will have + past participle: ভবিষ্যতের একটা সময়ের আগেই শেষ হবে। চিহ্ন হলো by।", [["By 2040, the population will have reached 10 million.", "2040 সালের মধ্যে জনসংখ্যা ১ কোটিতে পৌঁছে যাবে।"]]),
      point("Will have been + -ing counts the time up to then.", "Will have been + -ing সেই সময় পর্যন্ত কতদিন হলো গোনে।", [["Next month I will have been working here for ten years.", "আগামী মাসে এখানে আমার কাজের দশ বছর হবে।"]]),
      point("For a forecast: is expected to, is projected to, is likely to.", "পূর্বাভাসে: is expected to, is projected to, is likely to।", [["Sales are projected to fall after 2030.", "পূর্বাভাস হলো 2030-এর পর বিক্রি কমবে।"]]),
      point("A plan in the past: was going to, was about to, would.", "অতীতের পরিকল্পনা: was going to, was about to, would।", [["I was about to leave when the phone rang.", "বেরোতে যাচ্ছিলাম, তখনই ফোন বাজল।"]]),
    ],
    slips: [
      slip("By 2050 the number will has doubled.", "By 2050 the number will have doubled.", "After will, always have.", "Will-এর পরে সবসময় have।"),
      slip("In 2040, the figure reached 50 per cent.", "In 2040, the figure is expected to reach 50 per cent.", "2040 is not past.", "2040 এখনও আসেনি।", "In 2040, the figure will reach 50 per cent."),
    ],
    worked: ["The chart shows 20 in 2020 and 40 in 2045. Write about 2045.", "By 2045, the figure will have doubled.", [
      ["2045 is in the future, and the change will be complete.", "2045 ভবিষ্যৎ, বদলটা তখন শেষ।"],
      ["By + will have + past participle.", "তাই: By + will have + past participle।"],
      ["40 is twice 20: doubled.", "40 হলো 20-এর দ্বিগুণ: doubled।"],
    ]],
    practice: `
By the end of the course we ___ 72 lessons. | will have finished / will finishing / have finished | By + a time in the future. | By + ভবিষ্যতের সময়।
The price ___ to rise next year. | is expected / expects / is expecting | Is expected to. | এখানে হবে: Is expected to।
I ___ about to call you when you came in. | was / am / will be | When you came in: past. | When you came in: অতীত।
By June she ___ here for five years. | will have been living / will be living / has lived | The time up to June. | June পর্যন্ত মোট সময়।
We ___ going to buy a car, but it was too expensive. | were / are / will be | A plan that did not happen. | যে পরিকল্পনা হয়নি।
By 2035 the ice will have ___ (disappear). | =disappeared | Will have + past participle. | এখানে হবে: Will have + past participle।
Demand is likely ___ (fall) after 2030. | =to fall | Likely to. | এখানে হবে: Likely to।
* By next year he will finished his degree. | =By next year he will have finished his degree. | Will have finished. | এখানে হবে: Will have finished।
* She said she will help us, but she never did. | =She said she would help us, but she never did. | The future from the past: would. | অতীত থেকে ভবিষ্যৎ: would।
* The number is projecting to double by 2040. | =The number is projected to double by 2040. | Somebody projects it: is projected. | কেউ হিসাব করেছে: is projected।`,
    use: t("If a chart goes past this year, use is projected to once and will have once. Never the past tense.", "Chart এই বছরের পরেও গেলে is projected to একবার আর will have একবার। Past tense কখনও নয়।"),
  }),
  more(13, ["in which, for whom, most of whom", "in which, for whom, most of whom"], 20, {
    why: t("Academic Reading is full of them, and one in an essay shows control of long sentences.", "Academic Reading-এ ভরা, আর essay-তে একটা থাকলে বোঝা যায় লম্বা sentence আপনার দখলে।"),
    points: [
      point("The preposition moves in front of which or whom. Never in front of that or who.", "Preposition চলে আসে which বা whom-এর সামনে। That বা who-র সামনে কখনও নয়।", [
        ["the city that I live in: the city in which I live", "যে শহরে আমি থাকি"],
        ["the man I spoke to: the man to whom I spoke", "যে লোকের সাথে কথা বলেছি"],
      ]),
      point("Which preposition? Ask the verb: depend on, so on which it depends.", "কোন preposition? Verb-কে জিজ্ঞেস করুন: depend on, তাই on which।", [["The river on which the town depends is drying up.", "যে নদীর ওপর শহরটা নির্ভরশীল তা শুকিয়ে যাচ্ছে।"]]),
      point("Some of which, most of whom, two of which: a part of the group before.", "Some of which, most of whom, two of which: আগের দলের একটা অংশ।", [["There were 200 guests, most of whom were students.", "২০০ অতিথি ছিলেন, যাদের বেশির ভাগই ছাত্র।"]]),
      point("In which can often be where. At which, or on which, can be when.", "In which-এর জায়গায় প্রায়ই where চলে। সময় হলে when।", [["the year in which I was born: the year when I was born", "যে বছর আমার জন্ম"]]),
    ],
    slips: [
      slip("This is the house in that I was born.", "This is the house in which I was born.", "No preposition before that.", "That-এর আগে preposition বসে না।", "This is the house where I was born."),
      slip("The city which I live in it is crowded.", "The city in which I live is crowded.", "Which already stands for the city: no it.", "Which-ই শহরটা বোঝায়: it লাগে না।", "The city which I live in is crowded."),
      slip("He has three sons, two of them are doctors.", "He has three sons, two of whom are doctors.", "Two sentences need more than a comma.", "দুটো sentence শুধু comma-তে জোড়ে না।", "He has three sons, and two of them are doctors."),
    ],
    worked: ["Join: The company has 500 workers. Most of them are women.", "The company has 500 workers, most of whom are women.", [
      ["Them stands for workers, who are people: whom.", "Them মানে workers, মানুষ: whom।"],
      ["Most of whom takes the place of most of them.", "Most of them-এর জায়গায় most of whom।"],
      ["A comma, and one sentence.", "একটা comma, একটাই sentence।"],
    ]],
    practice: `
The period ___ the temple was built was peaceful. | in which / in that / which in it | In + which. | এখানে হবে: In + which।
She is a writer ___ I have great respect. | for whom / whom for her / for who | Respect for somebody: for whom. | এখানে হবে: Respect for: for whom।
We saw six flats, none ___ had a balcony. | of which / of them / which | None of which, in one sentence. | একই sentence-এ: none of which।
The speed ___ the ice is melting surprised them. | at which / which at it / in what | At a speed: at which. | এখানে হবে: At a speed: at which।
The students, half of ___ work at night, are often tired. | whom / them / who | People after of: whom. | মানুষ, of-এর পরে: whom।
It is a problem to ___ there is no easy answer. | =which | An answer to a problem: to which. | এখানে হবে: An answer to a problem: to which।
He lent me two books, both of ___ were excellent. | =which | Things: both of which. | জিনিস: both of which।
* The chair on that he sat broke. | =The chair on which he sat broke;The chair that he sat on broke;The chair he sat on broke. | On which, or that he sat on. | On which, বা that he sat on।
* They interviewed 50 people, most of them were young. | =They interviewed 50 people, most of whom were young;They interviewed 50 people, and most of them were young. | Most of whom. | এখানে হবে: Most of whom।
* This is the topic about which I talked about. | =This is the topic about which I talked;This is the topic I talked about;This is the topic which I talked about;This is the topic that I talked about. | About is needed once. | About একবারই লাগে।`,
    use: t("Formal writing only. In Speaking say the people I work with, not the people with whom I work.", "শুধু formal লেখায়। Speaking-এ বলুন the people I work with, the people with whom I work নয়।"),
  }),
  more(14, ["should have, could have, needn't have", "should have, could have, needn't have"], 20, {
    why: t("A question about a mistake or a decision needs these: what you should have done.", "ভুল বা সিদ্ধান্ত নিয়ে প্রশ্ন এলে এগুলো লাগে: কী করা উচিত ছিল।"),
    points: [
      point("Should have + past participle: it was right, but did not happen. Shouldn't have: it happened, and was wrong.", "Should have + past participle: করা উচিত ছিল, করা হয়নি। Shouldn't have: করা হয়েছে, ভুল হয়েছে।", [["I should have started earlier.", "আমার আরও আগে শুরু করা উচিত ছিল।"]]),
      point("Could have: it was possible, but did not happen.", "Could have: সম্ভব ছিল, হয়নি।", [["We could have taken the train.", "আমরা train নিতে পারতাম।"]]),
      point("Must have: I am almost sure it happened. Can't have: I am almost sure it did not. Might have: perhaps.", "Must have: প্রায় নিশ্চিত যে হয়েছে। Can't have: প্রায় নিশ্চিত যে হয়নি। Might have: হয়তো।", [["The roads are wet. It must have rained.", "রাস্তা ভেজা। নিশ্চয়ই বৃষ্টি হয়েছে।"]]),
      point("Needn't have: you did it, but it was not necessary.", "Needn't have: করেছেন, কিন্তু দরকার ছিল না।", [["You needn't have cooked. We have eaten.", "রাঁধার দরকার ছিল না। আমরা খেয়ে এসেছি।"]]),
    ],
    slips: [
      slip("I should study harder last year.", "I should have studied harder last year.", "Last year is over: should have + past participle.", "গত বছর শেষ: should have + past participle।"),
      slip("He must had left early.", "He must have left early.", "After a modal, always have.", "Modal-এর পরে সবসময় have।"),
      slip("You should of told me.", "You should have told me.", "It sounds like of, but it is have.", "শুনতে of লাগে, আসলে have।"),
    ],
    worked: ["Nobody answered the door. They ___ (go) out.", "must have gone", [
      ["You did not see it, but you are almost sure.", "দেখেননি, কিন্তু প্রায় নিশ্চিত।"],
      ["It is about the past: must have.", "অতীতের কথা: must have।"],
      ["Go, gone: must have gone.", "তাই: Go, gone: must have gone।"],
    ]],
    practice: `
I failed. I ___ more. | should have practised / should practise / must have practised | It was right, but did not happen. | উচিত ছিল, হয়নি।
She isn't here. She ___ the bus. | must have missed / must miss / should miss | Almost sure about the past. | অতীত নিয়ে প্রায় নিশ্চিত।
You ___ bought milk. We had plenty. | needn't have / mustn't have / couldn't have | It was not necessary. | দরকার ছিল না।
He ___ seen me. He was in Chattogram. | can't have / must have / should have | It was not possible. | সম্ভব ছিল না।
The Romans ___ used the road for trade, but we are not sure. | may have / must have / should have | Perhaps. | হয়তো।
They could have ___ (win), but they played badly. | =won | Could have + past participle. | এখানে হবে: Could have + past participle।
You shouldn't have ___ (tell) him. | =told | Shouldn't have + past participle. | এখানে হবে: Shouldn't have + past participle।
* I should have went to the doctor. | =I should have gone to the doctor. | Go, went, gone. | এখানে হবে: Go, went, gone।
* It must rained last night. | =It must have rained last night. | Must have + past participle. | এখানে হবে: Must have + past participle।
* We could to take a taxi yesterday. | =We could have taken a taxi yesterday. | Could have taken. | এখানে হবে: Could have taken।`,
    use: t("Part 2, a decision you regret: end with Looking back, I should have ...", "Part 2-এ আফসোসের সিদ্ধান্ত: শেষ করুন Looking back, I should have ... দিয়ে।"),
  }),
  more(15, ["More passives: got damaged, was given, needs repairing", "আরও passive: got damaged, was given, needs repairing"], 20, {
    why: t("The plan teaches the main passive. These three are in every newspaper and many recordings.", "Plan-এ মূল passive আছে। এই তিনটা পত্রিকায় আর অনেক recording-এ থাকে।"),
    points: [
      point("Get + past participle: informal, for something sudden or bad. Not in essays.", "Get + past participle: কথ্য, হঠাৎ বা খারাপ কিছুতে। Essay-তে নয়।", [["My phone got stolen on the bus.", "Bus-এ আমার phone চুরি হয়ে যায়।"]]),
      point("With give, offer, teach, show, pay the person can be the subject.", "Give, offer, teach, show, pay-তে মানুষটাও subject হতে পারে।", [["She was offered a job.", "তাকে চাকরির প্রস্তাব দেওয়া হলো।"]]),
      point("Need + -ing = need to be done.", "Need + -ing মানে করা দরকার।", [["The roof needs repairing.", "ছাদ মেরামত করা দরকার।"]]),
      point("Being + past participle after like, hate, without.", "Like, hate, without-এর পরে being + past participle।", [["Nobody likes being told what to do.", "কী করতে হবে তা শুনতে কেউ পছন্দ করে না।"]]),
    ],
    slips: [
      slip("I was stolen my wallet.", "My wallet was stolen.", "The wallet is stolen, not you.", "চুরি হয়েছে wallet, আপনি নন।", "I had my wallet stolen."),
      slip("He was gave a prize.", "He was given a prize.", "Was + past participle.", "নিয়ম: Was + past participle।"),
      slip("The car needs to repair.", "The car needs to be repaired.", "The car does not repair anything.", "গাড়ি নিজে মেরামত করে না।", "The car needs repairing."),
    ],
    worked: ["They taught us two languages. Begin with We.", "We were taught two languages.", [
      ["Teach has a person and a thing.", "Teach-এ মানুষ আর জিনিস দুটোই থাকে।"],
      ["The person becomes the subject: We were taught.", "মানুষটা subject: We were taught।"],
      ["The thing stays: two languages.", "জিনিসটা থাকে: two languages।"],
    ]],
    practice: `
I ___ caught in the rain. | got / had / did | Something sudden and unpleasant: got caught. | হঠাৎ, অপ্রিয়: got caught।
New workers ___ shown how to use the machine. | are / have / do | The person is the subject. | মানুষটা subject।
These shoes need ___. | cleaning / to clean / cleaned | Need + -ing. | এখানে হবে: Need + -ing।
He hates ___ late. | being kept / keeping him / be kept | Hate + being + past participle. | এখানে হবে: Hate + being + past participle।
In a formal essay, which is better? | Houses were damaged. / Houses got damaged. / Houses got damage. | Were damaged is formal. | Were damaged-ই formal।
The staff are ___ (pay) every Friday. | =paid | Are + past participle. | এখানে হবে: Are + past participle।
The plan needs to be ___ (change). | =changed | To be + past participle. | এখানে হবে: To be + past participle।
* She was offer a scholarship. | =She was offered a scholarship. | Was + past participle. | এখানে হবে: Was + past participle।
* The grass needs to cut. | =The grass needs to be cut;The grass needs cutting. | To be cut, or cutting. | To be cut, বা cutting।
* They were teach by a famous artist. | =They were taught by a famous artist. | Teach, taught. | এখানে হবে: Teach, taught।`,
    use: t("Writing Task 1, maps: the area needed redeveloping is wrong, because you only see what happened. Write was redeveloped.", "Task 1-এর map-এ needed redeveloping লিখবেন না, কারণ শুধু কী হয়েছে তা দেখা যায়। লিখুন was redeveloped।"),
  }),
  more(16, ["like, as, as if, such as", "like, as, as if, such as"], 15, {
    why: t("Bangla has one word, moto. English has four, and mixing them is an easy error to see.", "বাংলায় একটাই শব্দ, মতো। English-এ চারটা, আর গুলিয়ে ফেললে সহজেই চোখে পড়ে।"),
    points: [
      point("Like + noun: similar to. As + noun: in the job or role of.", "Like + noun: মতো। As + noun: হিসেবে।", [
        ["She works like a doctor.", "সে ডাক্তারের মতো কাজ করে (ডাক্তার নয়)।"],
        ["She works as a doctor.", "সে ডাক্তার হিসেবে কাজ করে (সে ডাক্তার)।"],
      ]),
      point("As + subject + verb: in the way that.", "As + subject + verb: যেভাবে।", [["Do as I say.", "আমি যেভাবে বলি সেভাবে করো।"]]),
      point("As if, as though: it looks so, but perhaps it is not. Were shows it is not true.", "As if, as though: দেখে মনে হয়, হয়তো সত্যি নয়। Were মানে সত্যি নয়।", [["He talks as if he were the boss.", "সে এমনভাবে কথা বলে যেন সে-ই boss।"]]),
      point("Such as gives examples. In formal writing it is better than like.", "Such as উদাহরণ দেয়। Formal লেখায় like-এর চেয়ে ভালো।", [["Large cities such as Dhaka need trains.", "ঢাকার মতো বড় শহরে train দরকার।"]]),
    ],
    slips: [
      slip("I worked like a waiter for two years.", "I worked as a waiter for two years.", "It was your job.", "ওটা আপনার কাজ ছিল।"),
      slip("There are many problems as pollution.", "There are many problems, such as pollution.", "An example: such as.", "উদাহরণ: such as।"),
      slip("As my opinion, it is wrong.", "In my opinion, it is wrong.", "The fixed phrase is in my opinion.", "নির্দিষ্ট কথা in my opinion।"),
    ],
    worked: ["He used his shoe ___ a hammer. It looked ___ a toy.", "as, like", [
      ["The shoe did the job of a hammer: as.", "জুতা হাতুড়ির কাজ করেছে: as।"],
      ["It was similar to a toy, but not one: like.", "খেলনার মতো, খেলনা নয়: like।"],
      ["Job or role: as. Similar: like.", "কাজ বা ভূমিকা: as। মিল: like।"],
    ]],
    practice: `
My sister works ___ an engineer. | as / like / such as | It is her job. | ওটা তার পেশা।
It tastes ___ chicken. | like / as / as if | Similar to. | মতো।
He behaves ___ he knew everything. | as if / as / like to | As if + subject + verb. | এখানে হবে: As if + subject + verb।
Crops ___ rice need a lot of water. | such as / as / like as | Examples. | উদাহরণ।
___ I said before, cost is the main problem. | As / Like / Such as | As + subject + verb. | এখানে হবে: As + subject + verb।
The old factory is now used ___ a museum. | =as | Its role now. | এখন তার ভূমিকা।
You look ___ you have seen a ghost. | =as if;as though;like | As if + sentence. Like is common in speech. | As if + sentence। কথায় like-ও চলে।
* As a child, he drew as an artist, though he had no training. | =As a child, he drew like an artist, though he had no training. | Similar to an artist: like. | শিল্পীর মতো: like।
* Fast food as burgers is unhealthy. | =Fast food such as burgers is unhealthy;Fast food like burgers is unhealthy. | An example: such as. | উদাহরণ: such as।
* Do like as I told you. | =Do as I told you;Do it as I told you. | As alone. | শুধু as।`,
    use: t("In an essay write such as for examples. Keep like for similar to.", "Essay-তে উদাহরণে such as। Like রাখুন শুধু মিল বোঝাতে।"),
  }),
  more(17, ["whoever, whatever, however, no matter", "whoever, whatever, however, no matter"], 15, {
    why: t("One word for any person, anything, in any way. Common in Reading, strong in Part 3.", "এক শব্দে যে-ই হোক, যা-ই হোক, যেভাবেই হোক। Reading-এ প্রচলিত, Part 3-তে জোরালো।"),
    points: [
      point("Whoever = anyone who. Whatever = anything that. Wherever, whenever in the same way.", "Whoever মানে যে কেউ। Whatever মানে যা কিছু। Wherever, whenever-ও একইভাবে।", [["Whoever finishes first may leave.", "যে আগে শেষ করবে সে যেতে পারে।"]]),
      point("However + adjective or adverb + subject + verb: it makes no difference how much.", "However + adjective বা adverb + subject + verb: যতই হোক।", [["However hard it is, do not give up.", "যত কঠিনই হোক, হাল ছাড়বেন না।"]]),
      point("No matter + question word means the same, and is more spoken.", "No matter + প্রশ্নের শব্দ একই অর্থ, কথায় বেশি চলে।", [["No matter how hard it is, do not give up.", "যত কঠিনই হোক, হাল ছাড়বেন না।"]]),
    ],
    slips: [
      slip("However it is expensive, people buy it.", "However expensive it is, people buy it.", "The adjective comes right after however.", "However-এর ঠিক পরেই adjective।", "Although it is expensive, people buy it."),
      slip("No matter it rains, we will go.", "No matter how hard it rains, we will go.", "No matter needs a question word.", "No matter-র পরে প্রশ্নের শব্দ লাগে।", "Even if it rains, we will go."),
    ],
    worked: ["Any person who wins gets a prize. Begin with Whoever.", "Whoever wins gets a prize.", [
      ["Any person who = whoever.", "যে কেউ মানে whoever।"],
      ["Whoever takes a singular verb: wins.", "Whoever-এর verb একবচন: wins।"],
      ["Then the rest: gets a prize.", "তারপর বাকিটা: gets a prize।"],
    ]],
    practice: `
___ you decide, tell me by Friday. | Whatever / Whoever / However | Anything that you decide. | যা-ই ঠিক করেন।
___ careful you are, mistakes happen. | However / Whatever / Whenever | However + adjective. | এখানে হবে: However + adjective।
No matter ___ I go, I meet someone from Sylhet. | where / wherever / when ever | No matter + where. | এখানে হবে: No matter + where।
___ broke the window must pay for it. | Whoever / Whatever / Who ever one | Any person who. | যে-ই হোক।
I feel nervous ___ I speak in public. | whenever / whatever / whoever | Every time that. | যখনই।
No matter how ___ (carefully) you plan, something changes. | =carefully | How + adverb. | এখানে হবে: How + adverb।
Take ___ you need. It is all free. | =whatever | Anything that you need. | যা লাগে।
* However rich are they, they are not happy. | =However rich they are, they are not happy. | Normal order after the adjective. | Adjective-এর পরে সাধারণ ক্রম।
* No matter what difficult the test is, stay calm. | =No matter how difficult the test is, stay calm. | Difficult is an adjective: how. | এখানে হবে: Difficult adjective: how।
* Whoever want to come is welcome. | =Whoever wants to come is welcome. | Singular verb. | Verb একবচন।`,
    use: t("Part 3: However good the technology is, people still want to meet. One such sentence gives an answer weight.", "Part 3: However good the technology is, people still want to meet। এমন একটা sentence উত্তরে ওজন আনে।"),
  }),
  more(18, ["Noun + noun: government policy, a five-year-old child", "Noun + noun: government policy, a five-year-old child"], 15, {
    why: t("Two nouns side by side save words. The first one works like an adjective, so it usually takes no -s.", "পাশাপাশি দুটো noun শব্দ বাঁচায়। প্রথমটা adjective-এর মতো, তাই সাধারণত -s নেয় না।"),
    points: [
      point("The first noun tells what kind. It is singular: car parks, shoe shops, ticket prices.", "প্রথম noun বলে কোন ধরনের। সেটা একবচন: car parks, shoe shops, ticket prices।", [["Ticket prices have risen.", "Ticket-এর দাম বেড়েছে।"]]),
      point("A number + noun before another noun: singular, with a hyphen.", "সংখ্যা + noun যখন আরেক noun-এর আগে: একবচন, মাঝে hyphen।", [["a ten-minute walk, but the walk takes ten minutes", "দশ মিনিটের হাঁটা পথ, কিন্তু হাঁটতে দশ মিনিট লাগে"]]),
      point("'s is for people, animals and time: a child's toy, a day's work. Of is for things: the end of the road.", "'s মানুষ, প্রাণী আর সময়ে: a child's toy, a day's work। জিনিসে of: the end of the road।", []),
      point("A few keep the -s: sports centre, savings account, customs officer.", "কয়েকটায় -s থাকে: sports centre, savings account, customs officer।", []),
    ],
    slips: [
      slip("My son is a five-years-old boy.", "My son is a five-year-old boy.", "No -s before the noun.", "Noun-এর আগে -s নয়।", "My son is five years old."),
      slip("We need more trains stations.", "We need more train stations.", "Only the last noun takes -s.", "শুধু শেষ noun-এ -s।"),
      slip("The table's leg is broken.", "The table leg is broken.", "For a part of a thing: noun + noun, or of.", "জিনিসের অংশে noun + noun, বা of।", "The leg of the table is broken."),
    ],
    worked: ["a building with twenty floors: a ___ building", "twenty-floor", [
      ["Number + noun before a noun.", "Noun-এর আগে সংখ্যা + noun।"],
      ["Singular: floor, not floors.", "একবচন: floor।"],
      ["A hyphen joins them: a twenty-floor building.", "মাঝে hyphen: a twenty-floor building।"],
    ]],
    practice: `
It was a ___ journey. | three-hour / three-hours / three hours | Singular, with a hyphen. | একবচন, hyphen সহ।
Many ___ were closed. | coal mines / coals mines / coal's mine | Only the last noun is plural. | শুধু শেষ noun বহুবচন।
She is the ___ teacher. | children's / childrens / childrens' | Of the children: children's. | শিশুদের: children's।
They signed a ten-___ contract. | year / years / year's | Singular before a noun. | Noun-এর আগে একবচন।
We met at the ___. | bus stop / stop of bus / buses stop | What kind of stop? A bus stop. | কোন ধরনের stop? Bus stop।
He wrote a 300-___ (words) essay. | =word | Singular before essay. | Essay-র আগে একবচন।
I need two ___ (days) rest. | =days' | The rest of two days: days'. | দুদিনের বিশ্রাম: days'।
* She has a two-weeks holiday. | =She has a two-week holiday;She has two weeks' holiday. | A two-week holiday. | এখানে হবে: A two-week holiday।
* The governments policies have changed. | =The government's policies have changed;Government policies have changed;The government policies have changed. | One government: government's. | একটা সরকার: government's।
* He works in a shoes shop. | =He works in a shoe shop. | Shoe shop. | এখানে হবে: Shoe shop।`,
    use: t("Task 1 is full of these: car sales, oil production, population growth. Use them instead of the sales of cars.", "Task 1-এ এগুলো অনেক: car sales, oil production, population growth। The sales of cars-এর চেয়ে ভালো।"),
  }),
  more(19, ["Extra information: apposition, dashes and brackets", "বাড়তি তথ্য: apposition, dash আর bracket"], 15, {
    why: t("It lets you explain a word without a new sentence. Passages do this with every new term, and answers hide there.", "নতুন sentence ছাড়াই শব্দের অর্থ বলা যায়। Passage প্রতিটা নতুন শব্দে তা-ই করে, আর উত্তর সেখানেই লুকায়।"),
    points: [
      point("Two nouns side by side for the same thing. Commas go round the second.", "একই জিনিসের দুটো noun পাশাপাশি। দ্বিতীয়টার দুই পাশে comma।", [["Dhaka, the capital of Bangladesh, is growing fast.", "বাংলাদেশের রাজধানী ঢাকা দ্রুত বাড়ছে।"]]),
      point("No commas when the second noun says which one.", "দ্বিতীয় noun কোনটা তা বোঝালে comma নেই।", [["My friend Karim called. (I have many friends.)", "আমার বন্ধু Karim ফোন করেছে। (অনেক বন্ধু আছে।)"]]),
      point("Dashes make the extra part strong, brackets make it quiet.", "Dash বাড়তি অংশে জোর দেয়, bracket চুপচাপ রাখে।", [["The fee (ten pounds) is paid once.", "ফি (দশ পাউন্ড) একবারই দিতে হয়।"]]),
      point("In Reading these mean: here is the definition: known as, called, or, that is, in other words.", "Reading-এ এগুলো মানে সংজ্ঞা আসছে: known as, called, or, that is, in other words।", [["Insomnia, or the inability to sleep, is common.", "অনিদ্রা, অর্থাৎ ঘুম না আসা, খুব সাধারণ।"]]),
    ],
    slips: [
      slip("My father a teacher, retired last year.", "My father, a teacher, retired last year.", "Two commas, or none.", "Comma হয় দুটো, নয় একটাও না।"),
      slip("Shakespeare, he was a writer, was born in 1564.", "Shakespeare, a writer, was born in 1564.", "Only the noun, not he was.", "শুধু noun, he was নয়।", "Shakespeare, who was a writer, was born in 1564."),
    ],
    worked: ["Join: Marie Curie won two Nobel Prizes. She was a Polish scientist.", "Marie Curie, a Polish scientist, won two Nobel Prizes.", [
      ["She was a Polish scientist names the same person.", "দুটো একই মানুষের কথা।"],
      ["Drop she was and keep the noun.", "She was বাদ, noun থাকবে।"],
      ["Put it after the name, between commas.", "নামের পরে, দুই comma-র মাঝে।"],
    ]],
    practice: `
Which one is correct? | Mount Everest, the highest mountain, is in Nepal. / Mount Everest the highest mountain, is in Nepal. / Mount Everest, the highest mountain is in Nepal. | A comma on each side. | দুই পাশে comma।
Read: "Hypertension, or high blood pressure, has few signs." What is hypertension? | high blood pressure / a few signs / a medicine | Or brings the meaning. | Or-এর পরেই অর্থ।
Which one is correct? | The poet Nazrul wrote it. / The poet, Nazrul wrote it. / The poet, Nazrul, wrote it, poet. | There are many poets: no commas. | কবি অনেক, তাই comma নেই।
Her only brother, ___, lives in Italy. | a chef / he is a chef / is a chef | Only a noun. | শুধু noun।
Read: "Nomads, that is, people without a fixed home, follow their animals." What does that is do? | It explains nomads. / It gives a new fact. / It shows a contrast. | That is = the meaning follows. | That is মানে এবার অর্থ আসছে।
Karnaphuli, a river in the south-east, ___ (flow) through Chattogram. | =flows | The subject is the river. | Subject হলো নদীটা।
Join with a noun only: Mr Rahman, ___ (he is our manager), is ill. | =our manager | Drop he is. | He is বাদ।
* My uncle, is a pilot, lives in Dubai. | =My uncle, a pilot, lives in Dubai;My uncle, who is a pilot, lives in Dubai. | A pilot, or who is a pilot. | A pilot, বা who is a pilot।
* Cox's Bazar, it is a long beach, attracts many visitors. | =Cox's Bazar, a long beach, attracts many visitors;Cox's Bazar, which is a long beach, attracts many visitors. | Only the noun. | শুধু noun।
* Our teacher, Mrs Khan, she is very kind. | =Our teacher, Mrs Khan, is very kind. | The subject is there already. | Subject আগেই আছে।`,
    use: t("In Reading, when you meet a hard word, look at once for a comma, a dash, or the word or after it.", "Reading-এ কঠিন শব্দ পেলে সঙ্গে সঙ্গে তার পরে comma, dash বা or আছে কি না দেখুন।"),
  }),
  more(20, ["with + noun + -ing: with prices rising", "with + noun + -ing: with prices rising"], 15, {
    why: t("The best tool for Task 1: two facts of a chart in one clean sentence.", "Task 1-এর সেরা হাতিয়ার: chart-এর দুটো তথ্য একটা পরিষ্কার sentence-এ।"),
    points: [
      point("With + noun + -ing adds a second fact, often a result or what goes on at the same time.", "With + noun + -ing দ্বিতীয় একটা তথ্য যোগ করে, প্রায়ই ফল বা একই সময়ের ঘটনা।", [["Sales rose, with Asia buying the most.", "বিক্রি বেড়েছে, সবচেয়ে বেশি কিনেছে Asia।"]]),
      point("With + noun + past participle when something is done to it.", "কিছু করা হলে with + noun + past participle।", [["He sat with his arms folded.", "সে হাত গুটিয়ে বসে ছিল।"]]),
      point("With + noun + number for data.", "তথ্যে with + noun + সংখ্যা।", [["Tea was the favourite, with 45 per cent of the votes.", "চা ছিল সবার প্রিয়, ৪৫ শতাংশ ভোট নিয়ে।"]]),
      point("No is or was after with.", "With-এর পরে is বা was নয়।", []),
    ],
    slips: [
      slip("The number fell, with men were the majority.", "The number fell, with men being the majority.", "After with no full verb.", "With-এর পরে পুরো verb নয়।"),
      slip("With prices are rising, people save.", "With prices rising, people save.", "With + noun + -ing, no are.", "With + noun + -ing, are নয়।", "As prices are rising, people save."),
    ],
    worked: ["Join with with: Exports grew. Tea accounted for half.", "Exports grew, with tea accounting for half.", [
      ["The first sentence stays whole.", "প্রথম sentence পুরো থাকে।"],
      ["With, then the noun: with tea.", "With, তারপর noun: with tea।"],
      ["Accounted becomes accounting.", "Accounted হয়ে যায় accounting।"],
    ]],
    practice: `
The population aged, with the birth rate ___. | falling / fell / was falling | With + noun + -ing. | এখানে হবে: With + noun + -ing।
Cars were the most popular choice, ___ 60 per cent of the total. | with / by / and with was | With + number. | With + সংখ্যা।
She spoke with her eyes ___. | closed / closing them / were closed | Her eyes are closed by her: past participle. | চোখ বন্ধ করা: past participle।
___ more people working at home, offices are empty. | With / Because / As | There is no full verb: with. | পুরো verb নেই: with।
Which one is correct? | With winter coming, we bought coats. / With winter is coming, we bought coats. / With winter comes, we bought coats. | With + noun + -ing. | এখানে হবে: With + noun + -ing।
Spending rose sharply, with food ___ (account) for most of it. | =accounting | With + noun + -ing. | এখানে হবে: With + noun + -ing।
He fell asleep with the lights ___ (turn) on. | =turned | The lights are turned on. | বাতি জ্বালানো: past participle।
* With the rain stopped it, we went out. | =With the rain stopping, we went out;With the rain over, we went out;When the rain stopped, we went out;As the rain had stopped, we went out. | With the rain stopping, or a sentence with when. | With the rain stopping, বা when দিয়ে।
* Rents rose, with Dhaka was the most expensive. | =Rents rose, with Dhaka being the most expensive;Rents rose, and Dhaka was the most expensive. | With Dhaka being. | এখানে হবে: With Dhaka being।
* With so many people are moving to cities, villages are empty. | =With so many people moving to cities, villages are empty;As so many people are moving to cities, villages are empty. | No are after with. | With-এর পরে are নয়।`,
    use: t("Once in each Task 1 report: The figure rose to 80, with women making up most of the increase.", "প্রতি Task 1 report-এ একবার: The figure rose to 80, with women making up most of the increase।"),
  }),
  more(21, ["Formal futures: is to, is due to, is set to, is bound to", "Formal ভবিষ্যৎ: is to, is due to, is set to, is bound to"], 15, {
    why: t("News and Reading passages seldom say will. These forms tell you how sure the writer is.", "খবর আর Reading passage-এ will কম আসে। এগুলো বলে দেয় লেখক কতটা নিশ্চিত।"),
    points: [
      point("Is to: an official plan or order.", "Is to: সরকারি পরিকল্পনা বা নির্দেশ।", [["The bridge is to open in May.", "সেতুটা মে মাসে খোলার কথা।"]]),
      point("Is due to: on a timetable. But due to + noun means because of.", "Is due to: সময়সূচিতে আছে। তবে due to + noun মানে কারণে।", [["The train is due to arrive at six.", "Train ছয়টায় আসার কথা।"]]),
      point("Is set to, is likely to: it will probably happen.", "Is set to, is likely to: সম্ভবত হবে।", [["Rents are set to rise.", "ভাড়া বাড়তে চলেছে।"]]),
      point("Is bound to, is certain to: it will surely happen. Is unlikely to: probably not.", "Is bound to, is certain to: নিশ্চিত হবে। Is unlikely to: সম্ভবত হবে না।", [["With so little sleep, you are bound to make mistakes.", "এত কম ঘুমে ভুল হবেই।"]]),
    ],
    slips: [
      slip("The minister is to visits the school.", "The minister is to visit the school.", "After to, the base verb.", "To-র পরে মূল verb।"),
      slip("Prices are bound rise.", "Prices are bound to rise.", "Bound to.", "নিয়ম: Bound to।"),
    ],
    worked: ["Text: The law is bound to fail. Statement: The writer is certain that the law will not succeed.", "TRUE", [
      ["Is bound to = it is certain.", "Is bound to মানে নিশ্চিত।"],
      ["Fail = not succeed.", "Fail মানে সফল না হওয়া।"],
      ["The same meaning: TRUE.", "একই অর্থ: TRUE।"],
    ]],
    practice: `
The results are ___ to be published on Monday. | due / bound / because | On a timetable. | সময়সূচিতে আছে।
If you never practise, you are ___ to forget. | bound / due / set out | It is certain. | নিশ্চিত।
"The museum is unlikely to reopen." This means ___. | it will probably stay closed / it will surely open / it opens soon | Unlikely = probably not. | Unlikely মানে সম্ভবত না।
The president ___ to speak at ten. | is / will / has been | Is to: an official plan. | Is to: সরকারি পরিকল্পনা।
The flight was late due to ___. | fog / arrive late / be foggy | Due to + noun = because of. | Due to + noun মানে কারণে।
House prices are set to ___ (fall). | =fall | Set to + base verb. | Set to + মূল verb।
She is certain ___ (win). | =to win | Certain to. | এখানে হবে: Certain to।
* The team is likely winning. | =The team is likely to win. | Likely to + base verb. | Likely to + মূল verb।
* The new road is due open next week. | =The new road is due to open next week. | Due to open. | এখানে হবে: Due to open।
* Taxes are to rising in April. | =Taxes are to rise in April;Taxes are rising in April. | Are to + base verb. | Are to + মূল verb।`,
    use: t("In Yes, No, Not Given, underline these words. Is likely to and is bound to are not the same claim.", "Yes, No, Not Given-এ এই শব্দগুলোর নিচে দাগ দিন। Is likely to আর is bound to এক দাবি নয়।"),
  }),
  more(22, ["to have done, being done, having done", "to have done, being done, having done"], 20, {
    why: t("An infinitive can be past or passive too. Reading uses this to say seems to have been.", "Infinitive-ও অতীত বা passive হতে পারে। Reading-এ seems to have been এভাবেই আসে।"),
    points: [
      point("To have + past participle: before the main verb.", "To have + past participle: মূল verb-এর আগের ঘটনা।", [["He seems to have forgotten.", "মনে হয় সে ভুলে গেছে।"]]),
      point("To be + past participle: passive. To have been + past participle: passive and earlier.", "To be + past participle: passive। To have been + past participle: passive, আর আগের।", [["The tomb is thought to have been robbed.", "ধারণা করা হয় সমাধিটা লুট হয়েছিল।"]]),
      point("Being + past participle after a preposition or after like, avoid, remember.", "Preposition, বা like, avoid, remember-এর পরে being + past participle।", [["She left without being seen.", "কেউ দেখার আগেই সে চলে গেল।"]]),
      point("Having + past participle: after this was finished.", "Having + past participle: কাজটা শেষ হওয়ার পরে।", [["Having read the questions, listen for the answers.", "প্রশ্ন পড়া হয়ে গেলে উত্তর শুনুন।"]]),
    ],
    slips: [
      slip("The city is believed to be founded in 800 BC.", "The city is believed to have been founded in 800 BC.", "The founding came long before the belief.", "প্রতিষ্ঠা ধারণার অনেক আগে।"),
      slip("He avoided to be seen.", "He avoided being seen.", "Avoid + -ing.", "নিয়ম: Avoid + -ing।"),
    ],
    worked: ["People think the painting was stolen in 1943. The painting is thought ___.", "to have been stolen in 1943", [
      ["Thought is now, stolen is 1943: earlier, so have.", "ধারণা এখন, চুরি 1943-এ: আগে, তাই have।"],
      ["The painting did not steal: passive, so been.", "ছবি নিজে চুরি করেনি: passive, তাই been।"],
      ["To have been stolen.", "তাই: To have been stolen।"],
    ]],
    practice: `
They seem ___ the wrong address. | to have written / to writing / having write | Earlier than seem. | Seem-এর আগের ঘটনা।
Children hate ___ about money. | being asked / to asking / be asked | Somebody asks them: passive. | কেউ তাদের জিজ্ঞেস করে: passive।
___ his exams, he took a holiday. | Having finished / Finish / Having finish | First he finished. | আগে শেষ করেছে।
The wall is said ___ in the 1300s. | to have been built / to be building / to build | Passive, and long ago. | Passive, অনেক আগের।
The work needs ___ by Friday. | to be done / to do / doing it | Somebody does it: passive. | কেউ করবে: passive।
He claims to have ___ (meet) the king. | =met | To have + past participle. | এখানে হবে: To have + past participle।
I don't remember being ___ (tell) about it. | =told | Being + past participle. | এখানে হবে: Being + past participle।
* She denied to have taken the money. | =She denied having taken the money;She denied taking the money. | Deny + -ing. | এখানে হবে: Deny + -ing।
* The island is known to be used by pirates 300 years ago. | =The island is known to have been used by pirates 300 years ago. | Long ago: to have been used. | অনেক আগের: to have been used।
* He left without to be paid. | =He left without being paid. | Without + -ing. | এখানে হবে: Without + -ing।`,
    use: t("In True, False, Not Given, is thought to have been is not the same as was. The writer only reports a belief.", "True, False, Not Given-এ is thought to have been আর was এক নয়। লেখক শুধু ধারণার কথা বলছেন।"),
  }),
  more(23, ["The grammar of natural speech", "স্বাভাবিক কথার grammar"], 20, {
    why: t("Good speech is not a spoken essay. These small habits make long answers easy to follow.", "ভালো কথা মানে মুখে essay বলা নয়। এই ছোট অভ্যাসে লম্বা উত্তরও সহজে বোঝা যায়।"),
    points: [
      point("Start softly: Well, I suppose ... Actually, ... To be honest, ... One is enough.", "নরম শুরু: Well, I suppose ... Actually, ... To be honest, ... একটাই যথেষ্ট।", [["Well, I suppose it depends on the person.", "আসলে, মানুষটার ওপর নির্ভর করে মনে হয়।"]]),
      point("Comment on your own sentence with which.", "নিজের কথার ওপর which দিয়ে মন্তব্য করুন।", [["I missed the train, which was a shame.", "Train মিস করলাম, যেটা দুঃখের।"]]),
      point("Use short forms: I'm, don't, I've, it's. Full forms sound cold in Speaking.", "ছোট রূপ বলুন: I'm, don't, I've, it's। Speaking-এ পুরো রূপ কাঠখোট্টা লাগে।", []),
      point("Vague words are fine in speech: a bit, kind of, and so on. Never in an essay.", "কথায় ঢিলেঢালা শব্দ চলে: a bit, kind of, and so on। Essay-তে কখনও নয়।", [["I do a bit of cooking at weekends.", "ছুটির দিনে একটু রান্না করি।"]]),
      point("Correct yourself once, quickly, and go on: I go, sorry, I went there last year.", "নিজেকে একবার, দ্রুত ঠিক করে এগিয়ে যান: I go, sorry, I went there last year।", []),
    ],
    slips: [
      slip("I am agree with you.", "I agree with you.", "Agree is a verb. No am.", "Agree নিজেই verb। Am নয়।"),
      slip("In my spare time I am used to reading, I like.", "In my spare time I usually read, which I love.", "Comment with which.", "Which দিয়ে মন্তব্য।"),
    ],
    worked: ["Do you like cooking? Make it natural: Yes. I like cooking. It is relaxing.", "Yeah, I do actually. I cook most evenings, which I find really relaxing.", [
      ["A short answer first, then a fact.", "আগে ছোট উত্তর, তারপর একটা তথ্য।"],
      ["One soft word: actually.", "একটা নরম শব্দ: actually।"],
      ["A comment with which.", "Which দিয়ে মন্তব্য।"],
    ]],
    practice: `
Which one fits Speaking best? | I don't really watch TV. / I do not frequently view television. / Television is not viewed by me. | Short forms and plain words. | ছোট রূপ, সহজ শব্দ।
I got lost on the first day, ___ was quite funny. | which / that / it | A comment on the whole sentence: which. | পুরো কথার ওপর মন্তব্য: which।
Which one belongs in an essay, not in speech? | This has a number of consequences. / It's kind of a big deal. / I'm not that into it. | Formal words. | Formal শব্দ।
"Do you work or study?" Which answer is best? | I'm studying at the moment, in my final year. / Study. / I am a student, I am studying, I study. | A full but short sentence. | পুরো কিন্তু ছোট sentence।
You notice you said "he go". What do you do? | Say "he goes" once and carry on. / Start the answer again. / Stop and explain the rule. | Once, quickly, and go on. | একবার, দ্রুত, তারপর এগিয়ে যান।
Honestly, I'm not ___ (keen) on sport. | =keen | Not keen on = do not like. | Not keen on মানে ভালো লাগে না।
He never answers his phone, ___ drives me mad. | =which | Which = all of that. | Which মানে পুরো ব্যাপারটা।
* I am prefer tea. | =I prefer tea;I'd prefer tea. | Prefer is the verb. | Prefer নিজেই verb।
* My brother he is very funny. | =My brother is very funny. | The subject once. | Subject একবারই।
* I am very like football. | =I like football very much;I really like football. | Really like, or very much at the end. | Really like, বা শেষে very much।`,
    use: t("Record one Part 1 answer. Count: one soft start, one which, and no full forms such as I am or do not.", "Part 1-এর একটা উত্তর record করুন। গুনুন: একটা নরম শুরু, একটা which, আর I am, do not-এর মতো পুরো রূপ একটাও না।"),
  }),
  more(24, ["Although it is hard: five stronger ways", "Although it is hard: আরও জোরালো পাঁচ উপায়"], 20, {
    why: t("The last step of contrast. Recognise all five in Reading, and use one or two in Writing.", "বৈপরীত্যের শেষ ধাপ। Reading-এ পাঁচটাই চিনুন, Writing-এ এক-দুটো ব্যবহার করুন।"),
    points: [
      point("Much as I ... = although I ... very much.", "Much as I ... মানে যদিও আমি ... খুবই।", [["Much as I love the city, I miss my village.", "শহর খুব ভালোবাসি, তবু গ্রামের কথা মনে পড়ে।"]]),
      point("Adjective + as or though + subject + verb.", "Adjective + as বা though + subject + verb।", [["Difficult as it is, the plan can work.", "কঠিন হলেও পরিকল্পনাটা কাজ করতে পারে।"]]),
      point("Albeit + adjective or adverb: a short although.", "Albeit + adjective বা adverb: ছোট although।", [["The economy is growing, albeit slowly.", "অর্থনীতি বাড়ছে, যদিও ধীরে।"]]),
      point("Notwithstanding, for all + noun = in spite of.", "Notwithstanding, for all + noun মানে in spite of।", [["For all its faults, the system works.", "এত ত্রুটির পরও ব্যবস্থাটা চলে।"]]),
      point("May ... but: it is true, but something else matters more.", "May ... but: সত্যি, তবে অন্য কিছু বেশি জরুরি।", [["It may be cheap, but it is not safe.", "সস্তা হতে পারে, কিন্তু নিরাপদ নয়।"]]),
    ],
    slips: [
      slip("Although it is expensive, but it is good.", "Although it is expensive, it is good.", "Although or but, never both.", "Although বা but, দুটো একসাথে নয়।", "It is expensive, but it is good."),
      slip("As difficult it is, we will try.", "Difficult as it is, we will try.", "The adjective comes first.", "Adjective আগে আসে।"),
    ],
    worked: ["Text: Impressive though the results are, they come from one city. Does the writer fully trust the results?", "NO", [
      ["Impressive though the results are = although they are impressive.", "মানে ফল চোখে পড়ার মতো হলেও।"],
      ["The real point comes after the comma: only one city.", "আসল কথা comma-র পরে: মাত্র একটা শহর।"],
      ["So the writer has a doubt: NO.", "অর্থাৎ লেখকের সন্দেহ আছে: NO।"],
    ]],
    practice: `
___ as I admire him, I cannot agree. | Much / Very / Although | Much as = although very much. | Much as মানে যদিও খুবই।
Strange ___ it seems, fish can recognise faces. | as / that / but | Adjective + as. | এখানে হবে: Adjective + as।
Sales rose, ___ only slightly. | albeit / despite / in spite | Albeit + adverb. | এখানে হবে: Albeit + adverb।
___ all his money, he is lonely. | For / Although / As | For all + noun. | এখানে হবে: For all + noun।
In "Useful as maps are, phones have replaced them", what is the main point? | Phones have replaced maps. / Maps are useful. / Phones are useful. | The main point is after the comma. | আসল কথা comma-র পরে।
It may be old, ___ it still works. | =but;yet | May ... but. | এখানে হবে: May ... but।
Tired ___ she was, she finished the report. | =though;as | Adjective + though or as. | Adjective + though বা as।
* Despite it was raining, they played. | =Although it was raining, they played;Despite the rain, they played;Despite the fact that it was raining, they played. | Despite + noun. | এখানে হবে: Despite + noun।
* Rich although he is, he lives simply. | =Rich though he is, he lives simply;Rich as he is, he lives simply;Although he is rich, he lives simply. | Though or as, not although. | Though বা as, although নয়।
* Much as he tries, but he fails. | =Much as he tries, he fails. | No but after much as. | Much as-এর পরে but নয়।`,
    use: t("Write one in an essay: Convincing as this argument is, it ignores the cost. Then give your answer.", "Essay-তে একটা লিখুন: Convincing as this argument is, it ignores the cost। তারপর নিজের যুক্তি।"),
  }),
];
