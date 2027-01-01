import { grammar, point, slip, t } from "./format";

/* Week 3: A2 */

export const GRAMMAR_03 = [
  grammar(13, {
    why: t("It paints the background of a story: what was going on when something happened.", "গল্পের পেছনের ছবি আঁকে: কিছু একটা ঘটার সময় কী চলছিল।"),
    points: [
      point("Past continuous is was or were + verb-ing.", "Past continuous মানে was বা were + verb-ing।", [
        ["At eight o'clock I was having dinner.", "আটটায় আমি রাতের খাবার খাচ্ছিলাম।"],
      ]),
      point("A long action was going on. A short action cut in, and that one is past simple.", "লম্বা কাজটা চলছিল। মাঝখানে ছোট কাজটা ঘটল, সেটা past simple-এ।", [
        ["I was cooking when the lights went out.", "রান্না করছিলাম, তখন বিদ্যুৎ চলে গেল।"],
        ["While we were walking, it started to rain.", "হাঁটছিলাম, এমন সময় বৃষ্টি শুরু হলো।"],
      ]),
      point("Use when before the short action, and while before the long one.", "ছোট কাজের আগে when, লম্বা কাজের আগে while।", []),
    ],
    slips: [
      slip("I was sleep when you called.", "I was sleeping when you called.", "After was the verb needs -ing.", "Was-এর পরে verb-এ -ing লাগে।"),
      slip("When I was arriving home, I was finding a letter.", "When I arrived home, I found a letter.", "Two short actions, one after the other, are both past simple.", "পরপর দুটো ছোট কাজ, দুটোই past simple।"),
    ],
    worked: ["I ___ (drive) home when I ___ (see) the accident.", "was driving, saw", [
      ["Which action is long? Driving home.", "লম্বা কাজ কোনটা? গাড়ি চালিয়ে বাড়ি ফেরা।"],
      ["Which one cut in? Seeing the accident.", "মাঝে কোনটা ঘটল? দুর্ঘটনা দেখা।"],
      ["Long: was driving. Short: saw.", "লম্বাটা was driving, ছোটটা saw।"],
    ]],
    practice: `
She ___ a shower when the phone rang. | was having / had / has | The shower was the long action. | গোসল লম্বা কাজ, চলছিল।
While I was reading, my brother ___ the radio. | broke / was breaking / breaks | It is one short action. | একটা ছোট কাজ।
What ___ you doing at ten last night? | were / was / did | You takes were. | You-র সাথে were।
The children ___ football when it began to rain. | were playing / was playing / played | They were in the middle of it. | খেলা তখন চলছিল।
___ we were waiting, a man asked us for help. | While / During / Until | While goes before a long action with a verb. | Verb-সহ লম্বা কাজের আগে while।
I ___ (walk) to school when I met Karim. | =was walking | It was going on. | কাজটা চলছিল।
He fell and ___ (hurt) his leg. | =hurt | Two short actions, one after the other. | পরপর দুটো ছোট কাজ।
* They was talking loudly. | =They were talking loudly. | They takes were. | They-র সাথে were।
* I was cut my finger while I was cooking. | =I cut my finger while I was cooking. | The cut was short: past simple, without was. | আঙুল কাটা ছোট কাজ: was ছাড়া past simple।
* When he came in, we watched TV at that moment. | =When he came in, we were watching TV at that moment. | It was going on at that moment. | সেই মুহূর্তে চলছিল।`,
    use: t("Start a Part 2 story with the background: I was living in Khulna at that time, and I was studying for my exams.", "Part 2-র গল্প পেছনের ছবি দিয়ে শুরু করুন: I was living in Khulna at that time, and I was studying for my exams।"),
  }),
  grammar(14, {
    why: t("Part 1 and Part 3 ask about your plans and about the future of the world.", "Part 1 আর Part 3-এ আপনার পরিকল্পনা আর পৃথিবীর ভবিষ্যৎ নিয়ে প্রশ্ন আসে।"),
    points: [
      point("Going to is for plans you already have, and for what you can see coming.", "আগে থেকে ঠিক করা পরিকল্পনা, বা লক্ষণ দেখে বোঝা যায় এমন কিছু: going to।", [
        ["I am going to study in Canada.", "আমি Canada-য় পড়তে যাব (ঠিক করেছি)।"],
        ["Look at the sky. It is going to rain.", "আকাশ দেখুন। বৃষ্টি হবে।"],
      ]),
      point("Will is for opinions about the future, promises and decisions made now.", "ভবিষ্যৎ নিয়ে মতামত, কথা দেওয়া, আর এখনই নেওয়া সিদ্ধান্ত: will।", [
        ["I think prices will rise.", "মনে হয় দাম বাড়বে।"],
        ["The phone is ringing. I'll get it.", "ফোন বাজছে। আমি ধরছি।"],
      ]),
      point("For something fixed with a time, present continuous is also common.", "সময় ঠিক হয়ে গেছে এমন কাজে present continuous-ও চলে।", [["I am meeting my teacher at five.", "পাঁচটায় স্যারের সাথে দেখা করছি।"]]),
    ],
    slips: [
      slip("I will to call you.", "I will call you.", "No to after will.", "Will-এর পরে to হয় না।"),
      slip("I going to visit Cox's Bazar.", "I am going to visit Cox's Bazar.", "Going to needs am, is or are.", "Going to-র আগে am, is বা are লাগে।"),
    ],
    worked: ["\"We have no milk.\" \"Oh, I ___ (buy) some.\"", "will buy", [
      ["Did the speaker have a plan? No.", "আগে পরিকল্পনা ছিল? না।"],
      ["The decision comes now.", "সিদ্ধান্ত এখনই নিল।"],
      ["A decision now takes will: I will buy some.", "এখনকার সিদ্ধান্তে will: I will buy some।"],
    ]],
    practice: `
I have bought the tickets. I ___ to fly in June. | am going / will / go | It is a plan. Will takes no to. | আগে থেকে পরিকল্পনা। Will-এর পরে to হয় না।
Look at those clouds. It ___ rain. | is going to / will to / going to | You can see it coming. | লক্ষণ দেখা যাচ্ছে।
I think robots ___ do most jobs in fifty years. | will / are / going to | It is an opinion about the future. | ভবিষ্যৎ নিয়ে মতামত।
"It is hot in here." "I ___ open the window." | will / am / going to | You decide now. | এখনই সিদ্ধান্ত নিলেন।
What ___ you going to do after university? | are / will / do | Going to takes be. | Going to-র সাথে be লাগে।
We ___ (not) be late, I promise. | =will not;won't | A promise takes will. | কথা দিতে will।
She is ___ to start a new job next month. | =going | The pattern is be going to. | গঠনটা be going to।
* He will comes tomorrow. | =He will come tomorrow. | After will the verb is plain. | Will-এর পরে verb সাদামাটা।
* I am go to be a doctor. | =I am going to be a doctor. | The pattern is am going to. | গঠনটা am going to।
* They will going to help us. | =They are going to help us;They will help us. | Use will or going to, never both. | Will অথবা going to, দুটো একসাথে নয়।`,
    use: t("For Part 3 use softer forms: I think people will probably work from home more.", "Part 3-এ নরম করে বলুন: I think people will probably work from home more।"),
  }),
  grammar(15, {
    why: t("Informations, advices and many traffic are among the most common mistakes in IELTS essays.", "Informations, advices, many traffic: IELTS essay-র সবচেয়ে সাধারণ ভুলগুলোর মধ্যে এগুলো আছে।"),
    points: [
      point("You can count books: one book, two books. You cannot count water, money or information, so they have no -s and no a.", "Book গোনা যায়: one book, two books। Water, money, information গোনা যায় না, তাই -s বা a হয় না।", [
        ["I need some information.", "আমার কিছু তথ্য দরকার।"],
      ]),
      point("Many and few go with things you count. Much and little go with things you cannot.", "গোনা গেলে many, few। গোনা না গেলে much, little।", [], {
        table: { head: ["", "You can count it", "You cannot count it"], rows: [["big", "many cars", "much traffic"], ["small", "few cars", "little traffic"], ["both", "a lot of cars", "a lot of traffic"]] },
      }),
      point("Remember these without -s: information, advice, knowledge, homework, furniture, equipment, research, traffic, luggage, news.", "এগুলোতে -s হয় না: information, advice, knowledge, homework, furniture, equipment, research, traffic, luggage, news (news এক বচন)।", [["The news is good.", "খবরটা ভালো।"]]),
      point("A few and a little mean some. Few and little mean almost none.", "A few, a little মানে কিছু আছে। Few, little মানে নেই বললেই চলে।", [["I have a few friends here. He has few friends.", "এখানে আমার কয়েকজন বন্ধু আছে। তার বন্ধু নেই বললেই চলে।"]]),
    ],
    slips: [
      slip("He gave me many advices.", "He gave me a lot of advice.", "Advice has no plural.", "Advice-এর বহুবচন নেই।"),
      slip("There is many traffic in Dhaka.", "There is a lot of traffic in Dhaka.", "Traffic cannot be counted.", "Traffic গোনা যায় না।", "There is much traffic in Dhaka."),
    ],
    worked: ["How ___ homework do you get?", "much", [
      ["Can you say one homework, two homeworks? No.", "One homework, two homeworks বলা যায়? না।"],
      ["So it cannot be counted.", "তাই এটা গোনা যায় না।"],
      ["With such words we ask how much.", "এমন শব্দে how much।"],
    ]],
    practice: `
How ___ students are in your class? | many / much / little | You can count students. | Students গোনা যায়।
There isn't ___ water in the bottle. | much / many / few | You cannot count water. | Water গোনা যায় না।
Can you give me some ___? | advice / advices / an advice | Advice has no plural and no a. | Advice-এ -s বা an হয় না।
We have ___ time, so hurry up! | little / few / many | Almost no time is left. | সময় প্রায় নেই।
I know ___ people in this city, so I am not lonely. | a few / few / a little | Some people, and it is good. | কয়েকজনকে চিনি, তাই একা লাগে না।
The news ___ very bad this morning. | is / are / were | News takes a singular verb. | News-এর সাথে এক বচনের verb।
How ___ does this cost? | =much | We ask about money with how much. | টাকার কথায় how much।
* I have many homeworks today. | =I have a lot of homework today;I have much homework today. | Homework has no plural. | Homework-এর বহুবচন নেই।
* We need more informations. | =We need more information. | Information has no plural. | Information-এর বহুবচন নেই।
* She bought new furnitures. | =She bought new furniture. | Furniture has no plural. | Furniture-এর বহুবচন নেই।`,
    use: t("Before you hand in an essay, look for these four words: information, advice, knowledge, equipment. Take away every -s.", "Essay জমার আগে এই চারটা খুঁজুন: information, advice, knowledge, equipment। -s থাকলে কেটে দিন।"),
  }),
  grammar(16, {
    why: t("Task 1 is all about comparing: higher, lower, the most popular.", "Task 1 পুরোটাই তুলনা: higher, lower, the most popular।"),
    points: [
      point("Short words take -er and -est. Long words take more and the most.", "ছোট শব্দে -er, -est। বড় শব্দে more, the most।", [], {
        table: { head: ["Word", "Two things", "Three or more"], rows: [["cheap", "cheaper than", "the cheapest"], ["big", "bigger than", "the biggest"], ["easy", "easier than", "the easiest"], ["expensive", "more expensive than", "the most expensive"]] },
      }),
      point("A few are irregular: good, better, the best; bad, worse, the worst; far, further, the furthest.", "কয়েকটা অনিয়মিত: good, better, the best; bad, worse, the worst; far, further, the furthest।", [["Today is better than yesterday.", "আজ গতকালের চেয়ে ভালো।"]]),
      point("As ... as says that two things are equal. Not as ... as says that one is less.", "সমান হলে as ... as। কম হলে not as ... as।", [["Buses are not as fast as trains.", "বাস train-এর মতো দ্রুত নয়।"]]),
    ],
    slips: [
      slip("This is more cheaper.", "This is cheaper.", "Use -er or more, never both.", "-er অথবা more, দুটো একসাথে নয়।"),
      slip("He is taller from me.", "He is taller than me.", "The word after a comparative is than.", "তুলনার পরে than, from নয়।"),
    ],
    worked: ["This is ___ (good) restaurant in town.", "the best", [
      ["How many restaurants? All in the town, more than two.", "কয়টার মধ্যে? শহরের সব, দুটোর বেশি।"],
      ["So use the superlative.", "তাই superlative।"],
      ["Good is irregular: the best.", "Good অনিয়মিত: the best।"],
    ]],
    practice: `
Trains are ___ than buses. | faster / more fast / fastest | Fast is short: -er. | Fast ছোট শব্দ: -er।
This phone is ___ expensive than that one. | more / most / much | Expensive is long. | Expensive বড় শব্দ।
Everest is ___ mountain in the world. | the highest / the higher / highest | One out of all takes the + -est. | সবার মধ্যে একটা: the + -est।
My cooking is bad, but his is ___. | worse / badder / more bad | Bad is irregular. | Bad অনিয়মিত: worse।
Rajshahi is not as big ___ Dhaka. | as / than / from | The pattern is not as ... as. | গঠনটা not as ... as।
January is usually ___ (cold) than March. | =colder | Two months are compared. | দুটো মাসের তুলনা।
It was the ___ (happy) day of my life. | =happiest | The y becomes i. | y বদলে i হয়।
* She is more older than me. | =She is older than me. | Use -er or more, not both. | -er অথবা more, দুটো নয়।
* Tea is popular than coffee here. | =Tea is more popular than coffee here. | Popular is long: more popular. | Popular বড় শব্দ: more popular।
* He is most tall boy in the class. | =He is the tallest boy in the class. | Tall is short: the tallest. | Tall ছোট শব্দ: the tallest।`,
    use: t("In Task 1 name both sides: Sales of tea were higher than sales of coffee.", "Task 1-এ দুই পক্ষের নামই লিখুন: Sales of tea were higher than sales of coffee।"),
  }),
  grammar(17, {
    why: t("Adverbs show how something changes: prices rose slowly, sales fell sharply.", "কীভাবে বদলাল তা বলে adverb: prices rose slowly, sales fell sharply।"),
    points: [
      point("An adjective describes a noun. An adverb describes a verb, and usually ends in -ly.", "Adjective বসে noun-এর জন্য। Adverb বসে verb-এর জন্য, শেষে সাধারণত -ly।", [
        ["She is a careful driver. She drives carefully.", "সে সাবধানী চালক। সে সাবধানে চালায়।"],
      ]),
      point("Good becomes well. Fast, hard and late do not change. Hardly means almost not.", "Good থেকে well। Fast, hard, late বদলায় না। Hardly মানে প্রায় না।", [["He works hard. He hardly sleeps.", "সে অনেক খাটে। সে ঘুমায় না বললেই চলে।"]]),
      point("Always, usually, often, sometimes, never go before the main verb, but after be.", "Always, usually, often, sometimes, never বসে মূল verb-এর আগে, কিন্তু be-এর পরে।", [
        ["I often walk to work.", "আমি প্রায়ই হেঁটে কাজে যাই।"],
        ["She is never late.", "সে কখনও দেরি করে না।"],
      ]),
    ],
    slips: [
      slip("He speaks English very good.", "He speaks English very well.", "Speaks is a verb, so it needs the adverb well.", "Speaks verb, তাই adverb well।"),
      slip("I go always by bus.", "I always go by bus.", "Always goes before the main verb.", "Always বসে মূল verb-এর আগে।"),
    ],
    worked: ["The number of visitors rose ___ (quick).", "quickly", [
      ["What does the word describe? How the number rose.", "শব্দটা কী বোঝায়? কীভাবে বাড়ল।"],
      ["Rose is a verb, so use an adverb.", "Rose verb, তাই adverb।"],
      ["Quick + ly: quickly.", "শেষে ly যোগ করলে quickly।"],
    ]],
    practice: `
Please speak ___. I can't follow you. | slowly / slow / slowness | It describes speak, a verb. | Speak verb, তাই adverb।
She plays the guitar very ___. | well / good / goodly | The adverb of good is well. | Good-এর adverb well।
He is a ___ worker. | careful / carefully / care | It describes worker, a noun. | Worker noun, তাই adjective।
I ___ drink coffee at night. It keeps me awake. | never / always / usually | The reason shows that the speaker does not do it. | কারণ দেখে বোঝা যায় তিনি খান না।
The train was late, so we arrived ___. | late / lately / latly | Late is the same as an adverb. | Late বদলায় না। Lately মানে ইদানীং।
Prices fell ___ (sharp) in May. | =sharply | It describes fell, a verb. | Fell verb, তাই adverb।
They were waiting ___ (quiet) outside. | =quietly | It describes waiting. | Waiting verb, তাই adverb।
* She sings beautiful. | =She sings beautifully. | Sings is a verb. | Sings verb, তাই adverb।
* I am always eat breakfast. | =I always eat breakfast. | Eat is the main verb, so there is no am. | মূল verb eat, তাই am লাগে না।
* He drives very fastly. | =He drives very fast. | Fast does not take -ly. | Fast-এ -ly হয় না।`,
    use: t("Learn four adverbs for Task 1 today: slightly, steadily, sharply, dramatically.", "Task 1-এর জন্য আজ চারটা adverb শিখুন: slightly (সামান্য), steadily (ধীরে সমানভাবে), sharply (খাড়াভাবে), dramatically (অনেক)।"),
  }),
  grammar(18, {
    why: t("Short sentences alone keep you at a low band. These four words join them.", "শুধু ছোট ছোট sentence লিখলে band কমই থাকে। এই চারটা শব্দ sentence জোড়া দেয়।"),
    points: [
      point("Because gives the reason. So gives the result.", "Because বলে কারণ। So বলে ফল।", [
        ["I stayed at home because I was ill.", "অসুস্থ ছিলাম বলে বাসায় ছিলাম।"],
        ["I was ill, so I stayed at home.", "অসুস্থ ছিলাম, তাই বাসায় ছিলাম।"],
      ]),
      point("Although shows a surprise: one fact against another. But can do the same between two parts.", "Although দেখায় উল্টো কিছু: এটা হলেও ওটা। দুই অংশের মাঝে but-ও একই কাজ করে।", [
        ["Although it was raining, we went out.", "বৃষ্টি হলেও আমরা বেরিয়েছিলাম।"],
        ["It was raining, but we went out.", "বৃষ্টি হচ্ছিল, কিন্তু আমরা বেরিয়েছিলাম।"],
      ]),
      point("Use one joining word for two parts, not two. After because of comes a noun.", "দুই অংশে একটাই জোড়ার শব্দ, দুটো নয়। Because of-এর পরে noun।", [["The match stopped because of the rain.", "বৃষ্টির কারণে খেলা বন্ধ হলো।"]]),
    ],
    slips: [
      slip("Although he is rich, but he is not happy.", "Although he is rich, he is not happy.", "Use although or but, never both.", "Although অথবা but, দুটো একসাথে নয়।"),
      slip("Because I was late, so I took a taxi.", "Because I was late, I took a taxi.", "Use because or so, never both.", "Because অথবা so, দুটো একসাথে নয়।"),
    ],
    worked: ["___ the exam was hard, she passed it.", "Although", [
      ["Hard exam, but she passed: is that a surprise? Yes.", "কঠিন পরীক্ষা, তবু পাস: উল্টো কিছু? হ্যাঁ।"],
      ["A surprise takes although or but.", "উল্টো কথায় although বা but।"],
      ["It stands at the start, so it is although.", "শব্দটা শুরুতে, তাই although।"],
    ]],
    practice: `
I took an umbrella ___ it was raining. | because / so / although | It is the reason. | এটা কারণ।
The bus was full, ___ we walked. | so / because / although | It is the result. | এটা ফল।
___ he studied hard, he did not pass. | Although / Because / So | It is a surprise. | উল্টো কিছু ঘটেছে।
The flight was late ___ the fog. | because of / because / so | The fog is a noun. | The fog noun, তাই because of।
I like the city, ___ it is too noisy. | but / because / so | The second part goes the other way. | দ্বিতীয় অংশ উল্টো কথা বলে।
She was tired, ___ she went to bed early. | so / although / because | It is the result. | এটা ফল।
___ it was cold, the children played outside. | Although / So / Because of | You would not expect it. | এমনটা আশা করার কথা নয়।
* Although it was late, but the shop was open. | =Although it was late, the shop was open;It was late, but the shop was open. | Use only one of them. | দুটোর একটা রাখুন।
* Because he was ill, so he did not come. | =Because he was ill, he did not come;He was ill, so he did not come. | Use only one of them. | দুটোর একটা রাখুন।
* We stayed in because the bad weather. | =We stayed in because of the bad weather. | Before a noun use because of. | Noun-এর আগে because of।`,
    use: t("Make every second answer in Part 1 longer with because. One reason is enough.", "Part 1-এ প্রতি দুটো উত্তরের একটায় because দিয়ে কারণ বলুন। একটা কারণই যথেষ্ট।"),
  }),
];
