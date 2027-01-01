import { grammar, point, slip, t } from "./format";

/* Week 2: A1 to A2 */

export const GRAMMAR_02 = [
  grammar(7, {
    why: t("Speaking Part 1 asks about your habits and about now. Each needs its own tense.", "Speaking Part 1-এ আপনার অভ্যাস আর এখনকার কথা জিজ্ঞেস করে। দুটোর tense আলাদা।"),
    points: [
      point("Present simple is for habits and facts. Look for usually, every day, on Fridays.", "অভ্যাস আর সত্যের জন্য present simple। চিহ্ন: usually, every day, on Fridays।", [
        ["I drink tea every morning.", "আমি প্রতিদিন সকালে চা খাই।"],
      ]),
      point("Present continuous is be + verb-ing. It is for now, or for these days only.", "Present continuous মানে be + verb-ing। এই মুহূর্তের, বা শুধু এই কদিনের কাজ।", [
        ["I am drinking tea now.", "আমি এখন চা খাচ্ছি।"],
        ["She is staying with her aunt this month.", "এই মাসটা সে খালার বাসায় থাকছে।"],
      ]),
      point("Some verbs are states, not actions: know, like, want, need, believe, understand, have (own). They do not take -ing.", "কিছু verb কাজ নয়, অবস্থা: know, like, want, need, believe, understand, have (মালিক হওয়া)। এগুলোতে -ing হয় না।", [
        ["I know the answer.", "আমি উত্তরটা জানি।"],
      ]),
    ],
    slips: [
      slip("I am knowing him.", "I know him.", "Know is a state, so it takes no -ing.", "Know একটা অবস্থা, তাই -ing হয় না।"),
      slip("She is work now.", "She is working now.", "After be the verb needs -ing.", "Be-এর পরে verb-এ -ing লাগে।"),
    ],
    worked: ["Please be quiet. The baby ___ (sleep).", "is sleeping", [
      ["When? Now, while you are speaking.", "কখন? এখন, কথা বলার মুহূর্তে।"],
      ["So it is be + sleeping.", "তাই be + sleeping।"],
      ["The baby is one person: is sleeping.", "Baby একজন: is sleeping।"],
    ]],
    practice: `
My father ___ to work by bus every day. | goes / is going / go | "Every day" shows a habit. | "Every day" মানে অভ্যাস।
Look! It ___. | is raining / rains / rain | It happens now. | এখনই হচ্ছে।
I ___ what you mean. | understand / am understanding / understands | Understand is a state. | Understand একটা অবস্থা, কাজ নয়।
She usually ___ coffee, but today she is drinking tea. | drinks / is drinking / drink | "Usually" shows a habit. | "Usually" মানে অভ্যাস।
We ___ with my uncle this week because our flat is being painted. | are staying / stay / stays | It is only for this week. | শুধু এই সপ্তাহের জন্য।
Be quiet, please. I ___ (talk) on the phone. | =am talking;'m talking | It happens now: am + talking. | এখন হচ্ছে: am + talking।
Water ___ (boil) at 100 degrees. | =boils | It is a fact, always true. | সবসময় সত্য একটা তথ্য।
* I am wanting a new phone. | =I want a new phone. | Want is a state. | Want একটা অবস্থা।
* He is read a book now. | =He is reading a book now. | After is the verb needs -ing. | Is-এর পরে verb-এ -ing লাগে।
* I am going to bed at ten every night. | =I go to bed at ten every night. | "Every night" is a habit. | "Every night" মানে অভ্যাস।`,
    use: t("In Part 1, answer \"Do you...?\" with present simple, and \"What are you doing these days?\" with present continuous.", "Part 1-এ \"Do you...?\"-এর উত্তর present simple-এ, আর \"What are you doing these days?\"-এর উত্তর present continuous-এ দিন।"),
  }),
  grammar(8, {
    why: t("English needs a helping verb to ask or to say no. Bangla only adds a word: ki, na.", "প্রশ্ন করতে বা না বলতে English-এ সাহায্যকারী verb লাগে। বাংলায় শুধু \"কি\" বা \"না\" যোগ হয়।"),
    points: [
      point("With most verbs use do. With he, she, it use does. The main verb then has no -s.", "বেশিরভাগ verb-এ do। He, she, it-এর সাথে does। তখন মূল verb-এ -s থাকে না।", [], {
        table: { head: ["", "I, you, we, they", "he, she, it"], rows: [["Question", "Do you work?", "Does she work?"], ["Negative", "I do not work.", "She does not work."], ["Short answer", "Yes, I do.", "No, she doesn't."]] },
      }),
      point("A question word comes before do: what, where, when, why, how.", "What, where, when, why, how বসে do-এর আগে।", [
        ["Where do you live?", "আপনি কোথায় থাকেন?"],
        ["What does he want?", "সে কী চায়?"],
      ]),
      point("With be and can you do not need do.", "Be আর can থাকলে do লাগে না।", [["Are you busy? Can you help me?", "আপনি কি ব্যস্ত? সাহায্য করতে পারেন?"]]),
    ],
    slips: [
      slip("She doesn't likes fish.", "She doesn't like fish.", "Does already has the -s. The verb stays plain.", "-s আগেই does-এ আছে। Verb সাদামাটা থাকে।"),
      slip("Where you live?", "Where do you live?", "The question needs do.", "প্রশ্নে do লাগবে।"),
    ],
    worked: ["Make a question: Your brother plays cricket.", "Does your brother play cricket?", [
      ["Your brother means he, so use does.", "Your brother মানে he, তাই does।"],
      ["Does goes first.", "Does সবার আগে।"],
      ["The -s moves into does: play, not plays.", "-s চলে গেছে does-এ: play, plays নয়।"],
    ]],
    practice: `
___ you like spicy food? | Do / Does / Are | You takes do. | You-র সাথে do।
___ your sister study at home? | Does / Do / Is | Your sister means she. | Your sister মানে she।
He ___ eat meat. | doesn't / don't / isn't | He takes does. | He-র সাথে does।
We ___ know the address. | don't / doesn't / aren't | We takes do. | We-র সাথে do।
Where ___ your parents live? | do / does / are | Your parents means they. | Your parents মানে they।
What time does the class ___? | start / starts / starting | After does the verb is plain. | Does-এর পরে verb সাদামাটা।
"Do you speak English?" "Yes, I ___." | =do | The short answer repeats do. | ছোট উত্তরে do আবার আসে।
* He don't like tea. | =He doesn't like tea;He does not like tea. | He takes does. | He-র সাথে does।
* Why you are late? | =Why are you late? | With be, change the order. Do is not needed. | Be থাকলে শুধু ক্রম বদলান। Do লাগে না।
* Does she goes to school? | =Does she go to school? | Does has the -s already. | -s আগেই does-এ আছে।`,
    use: t("In Listening Part 1 you hear many such questions. Catch the question word: what, where, when.", "Listening Part 1-এ এমন অনেক প্রশ্ন শুনবেন। What, where, when: এই শব্দটাই ধরুন।"),
  }),
  grammar(9, {
    why: t("In Listening, \"on\" or \"at\" tells you a day, a time or a place on the map.", "Listening-এ \"on\" বা \"at\" শুনেই বোঝা যায় দিন, সময় নাকি map-এর জায়গা।"),
    points: [
      point("Time: in for long times, on for days, at for exact times.", "সময়: লম্বা সময়ে in, দিনে on, নির্দিষ্ট সময়ে at।", [], {
        table: { head: ["in", "on", "at"], rows: [["in 2026, in May", "on Monday", "at six o'clock"], ["in the morning", "on 5 June", "at night"], ["in summer", "on my birthday", "at the weekend"]] },
      }),
      point("Place: in for inside, on for a surface, at for a point.", "জায়গা: ভেতরে in, ওপরে লেগে থাকলে on, একটা নির্দিষ্ট জায়গায় at।", [
        ["The keys are in the bag.", "চাবি ব্যাগের ভেতরে।"],
        ["The phone is on the table.", "ফোনটা টেবিলের ওপর।"],
        ["I am at the bus stop.", "আমি বাসস্টপে।"],
      ]),
      point("On a map: next to, opposite, between, behind, in front of.", "Map-এ: next to (পাশে), opposite (উল্টো দিকে), between (মাঝে), behind (পেছনে), in front of (সামনে)।", [["The bank is between the school and the park.", "ব্যাংকটা স্কুল আর পার্কের মাঝে।"]]),
    ],
    slips: [
      slip("I was born on 2003.", "I was born in 2003.", "A year takes in.", "সালের সাথে in।"),
      slip("I reached to the station.", "I reached the station.", "Reach needs no preposition.", "Reach-এর পরে preposition লাগে না।"),
    ],
    worked: ["The meeting is ___ Monday ___ ten o'clock.", "on, at", [
      ["Monday is a day: on.", "Monday একটা দিন: on।"],
      ["Ten o'clock is an exact time: at.", "Ten o'clock নির্দিষ্ট সময়: at।"],
      ["On Monday at ten o'clock.", "তাই on Monday at ten o'clock।"],
    ]],
    practice: `
The shop opens ___ nine o'clock. | at / on / in | An exact time takes at. | নির্দিষ্ট সময়ে at।
My exam is ___ Friday. | on / in / at | A day takes on. | দিনের সাথে on।
We moved here ___ 2019. | in / on / at | A year takes in. | সালের সাথে in।
There is a clock ___ the wall. | on / in / at | It touches the surface. | দেয়ালের গায়ে লেগে আছে।
I am waiting ___ the bus stop. | at / on / in | It is a point. | একটা নির্দিষ্ট জায়গা।
The café is ___ the bank and the library. | between / behind / next | Two things, one on each side. | দুই পাশে দুটো জিনিস।
It is very quiet ___ night. | at / in / on | We say at night, but in the morning. | At night বলি, কিন্তু in the morning।
* See you in Sunday. | =See you on Sunday. | A day takes on. | দিনের সাথে on।
* I go to there every day. | =I go there every day. | There already means "to that place". | There মানেই "ওই জায়গায়", to লাগে না।
* My birthday is at May. | =My birthday is in May. | A month takes in. | মাসের সাথে in।`,
    use: t("Before a map question in Listening, say the places to yourself: next to, opposite, between. Then you hear them at once.", "Listening-এর map প্রশ্নের আগে মনে মনে বলে নিন: next to, opposite, between। তাহলে শুনলেই ধরতে পারবেন।"),
  }),
  grammar(10, {
    why: t("Bangla uses \"achhe\" for both. English has two patterns, and mixing them is a common mistake.", "বাংলায় দুটোতেই \"আছে\"। English-এ আলাদা দুটো গঠন, গুলিয়ে ফেলা খুব সাধারণ ভুল।"),
    points: [
      point("There is, there are: something exists in a place.", "কোনো জায়গায় কিছু আছে: there is, there are।", [
        ["There is a school near my house.", "আমার বাড়ির কাছে একটা স্কুল আছে।"],
        ["There are two parks in our town.", "আমাদের শহরে দুটো পার্ক আছে।"],
      ]),
      point("Have, has: somebody owns something, or it is part of something.", "কারও কিছু আছে, বা কিছুর অংশ: have, has।", [
        ["I have two brothers.", "আমার দুই ভাই আছে।"],
        ["The flat has a balcony.", "Flat-টায় একটা বারান্দা আছে।"],
      ]),
      point("The noun after there is decides: one or uncountable takes is, many take are.", "পরের noun দেখে ঠিক করুন: একটা বা গোনা যায় না এমন হলে is, অনেক হলে are।", [["There is some milk, but there are no eggs.", "দুধ আছে, কিন্তু ডিম নেই।"]]),
    ],
    slips: [
      slip("In my village have a river.", "There is a river in my village.", "A place has no \"have\" without an owner. Use there is.", "জায়গার কথায় there is, have নয়।"),
      slip("My room is having one window.", "My room has one window.", "Have for owning takes no -ing.", "\"আছে\" অর্থে have-এ -ing হয় না।"),
    ],
    worked: ["___ a lot of trees in the garden.", "There are", [
      ["Trees exist in a place, so start with there.", "জায়গায় গাছ আছে, তাই there দিয়ে শুরু।"],
      ["A lot of trees is plural.", "A lot of trees বহুবচন।"],
      ["So: There are.", "তাই: There are।"],
    ]],
    practice: `
___ a bank near here? | Is there / There is / Has there | In a question be comes first. | প্রশ্নে be আগে।
There ___ twenty students in my class. | are / is / have | Students is plural. | Students বহুবচন।
My house ___ three rooms. | has / have / there is | The house is the owner here. | এখানে house-এর অংশ বোঝাচ্ছে।
There ___ some water in the glass. | is / are / has | Water cannot be counted. | Water গোনা যায় না।
We ___ a small garden. | have / has / there is | We own it. | আমাদের নিজের।
There ___ no buses on Friday mornings. | are / is / have | Buses is plural. | Buses বহুবচন।
My sister ___ (have) long hair. | =has | She takes has. | She-র সাথে has।
* There have many shops here. | =There are many shops here. | There goes with be. | There-এর সাথে be, have নয়।
* In Dhaka are many people. | =There are many people in Dhaka. | Start with there are. | There are দিয়ে শুরু করুন।
* There is five chairs in the room. | =There are five chairs in the room. | Five chairs is plural. | Five chairs বহুবচন।`,
    use: t("Writing Task 1 maps use this all the time: In 2010 there was a farm, and now there is a hotel.", "Writing Task 1-এর map-এ এটা বারবার লাগে: In 2010 there was a farm, and now there is a hotel।"),
  }),
  grammar(11, {
    why: t("Can, must and should give ability, rules and advice. You need them in every Task 2 essay.", "ক্ষমতা, নিয়ম আর পরামর্শ বলতে can, must, should। Task 2-র প্রতিটা essay-তে লাগবে।"),
    points: [
      point("After these verbs the main verb is always plain: no to, no -s, no -ing.", "এদের পরে মূল verb সবসময় সাদামাটা: to, -s, -ing কিছুই না।", [
        ["She can swim.", "সে সাঁতার কাটতে পারে।"],
        ["You should sleep more.", "আপনার আরও ঘুমানো উচিত।"],
      ]),
      point("Can is ability or permission. Must is strong, a rule. Should is advice.", "Can মানে পারা বা অনুমতি। Must মানে জোরালো নিয়ম। Should মানে পরামর্শ।", [], {
        table: { head: ["Word", "Meaning", "Negative"], rows: [["can", "able, allowed", "cannot (can't)"], ["must", "it is a rule", "must not: it is forbidden"], ["should", "a good idea", "should not (shouldn't)"]] },
      }),
      point("Must not means forbidden. \"Not necessary\" is do not have to.", "Must not মানে নিষেধ। \"দরকার নেই\" মানে do not have to।", [
        ["You must not use your phone in the exam.", "পরীক্ষায় ফোন ব্যবহার নিষেধ।"],
        ["You don't have to come early.", "আগে আসার দরকার নেই।"],
      ]),
    ],
    slips: [
      slip("He can to drive.", "He can drive.", "No to after can.", "Can-এর পরে to হয় না।"),
      slip("She should studies more.", "She should study more.", "The verb after should has no -s.", "Should-এর পরে verb-এ -s হয় না।"),
    ],
    worked: ["Passengers ___ smoke on the plane.", "must not", [
      ["What is the meaning? It is forbidden.", "অর্থ কী? নিষেধ।"],
      ["Forbidden is must not.", "নিষেধ মানে must not।"],
      ["The verb stays plain: smoke.", "Verb সাদামাটা: smoke।"],
    ]],
    practice: `
My grandmother ___ read without glasses. | can't / mustn't / shouldn't | She is not able to. | তিনি পারেন না।
You look ill. You ___ see a doctor. | should / can / must not | It is advice. | এটা পরামর্শ।
Candidates ___ show their passport. It is a rule. | must / can / should not | A rule takes must. | নিয়ম মানে must।
Tomorrow is a holiday, so you ___ get up early. | don't have to / must not / can't | It is not necessary. | দরকার নেই।
___ I open the window, please? | Can / Must / Should not | You ask for permission. | অনুমতি চাইছেন।
He can ___ three languages. | speak / speaks / to speak | After can the verb is plain. | Can-এর পরে verb সাদামাটা।
You ___ (not) touch that wire. It is dangerous and forbidden. | =must not;mustn't | It is forbidden. | এটা নিষেধ।
* You must to pay today. | =You must pay today. | No to after must. | Must-এর পরে to হয় না।
* Do you can help me? | =Can you help me? | Can makes the question itself. | Can নিজেই প্রশ্ন বানায়, do লাগে না।
* He shoulds eat less sugar. | =He should eat less sugar. | Should never takes -s. | Should-এ কখনও -s হয় না।`,
    use: t("In Task 2, should is enough for most advice: Governments should build more libraries. Must sounds very strong, so use it rarely.", "Task 2-তে পরামর্শের জন্য should-ই যথেষ্ট: Governments should build more libraries। Must খুব জোরালো, কম ব্যবহার করুন।"),
  }),
  grammar(12, {
    why: t("Speaking Part 2 often says \"Describe a time when...\". The whole answer is in the past.", "Speaking Part 2-তে প্রায়ই থাকে \"Describe a time when...\"। পুরো উত্তর অতীতে।"),
    points: [
      point("For a finished time, add -ed: work, worked. Many common verbs are irregular: go, went.", "শেষ হওয়া সময়ের কথায় -ed: work, worked। অনেক সাধারণ verb অনিয়মিত: go, went।", [
        ["I visited my uncle last week.", "গত সপ্তাহে চাচার বাসায় গিয়েছিলাম।"],
        ["We saw a good film yesterday.", "কাল একটা ভালো film দেখেছি।"],
      ]),
      point("Learn these first.", "আগে এগুলো শিখুন।", [], {
        table: { head: ["Now", "Past", "Now", "Past"], rows: [["go", "went", "buy", "bought"], ["see", "saw", "take", "took"], ["have", "had", "come", "came"], ["do", "did", "make", "made"]] },
      }),
      point("Questions and negatives take did, and the verb goes back to its plain form. Be is was or were.", "প্রশ্ন আর না-তে did বসে, verb আগের রূপে ফেরে। Be-এর অতীত was বা were।", [
        ["Did you sleep well? No, I didn't sleep.", "ভালো ঘুম হয়েছিল? না, ঘুমাইনি।"],
        ["I was tired, and they were hungry.", "আমি ক্লান্ত ছিলাম, ওরা ক্ষুধার্ত ছিল।"],
      ]),
    ],
    slips: [
      slip("I didn't went there.", "I didn't go there.", "Did already shows the past.", "অতীত আগেই did-এ আছে।"),
      slip("Yesterday I go to the market.", "Yesterday I went to the market.", "Yesterday needs the past form.", "Yesterday থাকলে verb অতীতে।"),
    ],
    worked: ["___ you ___ (buy) this phone last year?", "Did, buy", [
      ["Last year is finished, so it is past.", "Last year শেষ, তাই অতীত।"],
      ["A question in the past starts with did.", "অতীতের প্রশ্ন did দিয়ে শুরু।"],
      ["After did the verb is plain: buy, not bought.", "Did-এর পরে verb সাদামাটা: buy, bought নয়।"],
    ]],
    practice: `
We ___ to Sylhet last winter. | went / go / gone | Last winter is finished. | Last winter শেষ হয়ে গেছে।
I ___ see him yesterday. | didn't / don't / wasn't | The past negative is did not. | অতীতে না বলতে did not।
They ___ very kind to us. | were / was / did | They takes were. | They-র সাথে were।
Did she ___ the train? | catch / caught / catches | After did the verb is plain. | Did-এর পরে verb সাদামাটা।
My father ___ (buy) this house in 1998. | =bought | Buy is irregular. | Buy অনিয়মিত: bought।
It ___ (rain) all day yesterday. | =rained | Rain is regular: add -ed. | Rain নিয়মিত: -ed যোগ।
She ___ (take) a lot of photos at the wedding. | =took | Take is irregular. | Take অনিয়মিত: took।
* I didn't saw the film. | =I didn't see the film;I did not see the film. | After did the verb is plain. | Did-এর পরে verb সাদামাটা।
* We was at home last night. | =We were at home last night. | We takes were. | We-র সাথে were।
* When you came back? | =When did you come back? | The question needs did. | প্রশ্নে did লাগবে।`,
    use: t("Tell one small story in the past every day: where you went, what you did, how it was. It is the base of Part 2.", "রোজ অতীতে একটা ছোট গল্প বলুন: কোথায় গেলেন, কী করলেন, কেমন ছিল। Part 2-র ভিত্তি এটাই।"),
  }),
];
