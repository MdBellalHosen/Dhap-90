import { grammar, point, slip, t } from "./format";

/* Week 12: editing your own writing */

export const GRAMMAR_12 = [
  grammar(67, {
    why: t("In the last three minutes you can still save marks. First look only at the verbs.", "শেষ তিন মিনিটেও নম্বর বাঁচানো যায়। প্রথমে শুধু verb-গুলো দেখুন।"),
    points: [
      point("Ask for each verb: when? Then look for the sign word that proves it.", "প্রতিটা verb-কে জিজ্ঞেস করুন: কখন? তারপর প্রমাণের শব্দটা খুঁজুন।", [], {
        table: { head: ["You see", "You need"], rows: [["in 2010, ago, last, yesterday", "past simple"], ["since, so far, over the last ten years", "present perfect"], ["usually, in general, a fact", "present simple"], ["by 2050, in the future", "will, is expected to"]] },
      }),
      point("Do not jump from past to present without a reason.", "কারণ ছাড়া past থেকে present-এ লাফ দেবেন না।", [["He opened the door and saw a dog. (not sees)", "সে দরজা খুলে একটা কুকুর দেখল (sees নয়)।"]]),
      point("In Task 1, read the years on the graph first. They decide the tense of the whole report.", "Task 1-এ আগে graph-এর সাল দেখুন। সেটাই পুরো report-এর tense ঠিক করে।", []),
    ],
    slips: [
      slip("In 2005, the figure rises to 40%.", "In 2005, the figure rose to 40%.", "2005 is finished.", "2005 শেষ হওয়া সময়।"),
      slip("Since 1990, the city grew fast.", "Since 1990, the city has grown fast.", "Since goes up to now.", "Since মানে এখন পর্যন্ত।"),
    ],
    worked: ["Find the wrong verb: Over the past decade, prices have risen, and in 2019 they have reached a peak.", "have reached: reached", [
      ["Over the past decade: have risen is right.", "Over the past decade: have risen ঠিক।"],
      ["In 2019 is a finished time.", "In 2019 শেষ হওয়া সময়।"],
      ["So past simple: reached a peak.", "তাই past simple: reached a peak।"],
    ]],
    practice: `
The graph shows data from 1980 to 2000. Which tense do you need? | past simple / present simple / present perfect | The whole period is finished. | পুরো সময়টা শেষ।
Over the last twenty years, smoking ___ less popular. | has become / became / becomes | The period goes up to now. | সময়টা এখন পর্যন্ত।
By 2040, the number ___ to double. | is expected / expected / has expected | It is a forecast. | ভবিষ্যতের অনুমান।
The chart ___ how people travelled in 1995. | shows / showed / has shown | The chart is in front of you now. | Chart এখন আপনার সামনে।
In 1995, most people ___ by bus. | travelled / travel / have travelled | 1995 is finished. | 1995 শেষ হওয়া সময়।
Which word is the sign for present perfect? | since / ago / yesterday | Since goes up to now. | Since মানে এখন পর্যন্ত।
* In the past, children play outside all day. | =In the past, children played outside all day;In the past, children used to play outside all day. | In the past needs past simple. | In the past থাকলে past simple।
* Nowadays many people has changed their diet. | =Nowadays many people have changed their diet. | People is plural. | People বহুবচন: have।
* Sales fell in May and then rise again in June. | =Sales fell in May and then rose again in June. | Both months are in the past. | দুটো মাসই অতীত।
* I was nervous because I never spoke in public before that day. | =I was nervous because I had never spoken in public before that day;I was nervous because I'd never spoken in public before that day. | It is earlier than the story: had. | গল্পেরও আগের কথা: had।`,
    use: t("Checking order from today: verbs first, then articles, then -s, then sentences. One thing at a time.", "আজ থেকে মেলানোর ক্রম: আগে verb, তারপর article, তারপর -s, শেষে sentence। একবারে একটা।"),
  }),
  grammar(68, {
    why: t("The second look is for small words: a, an, the, in, on, of. Bangla speakers lose the most marks here.", "দ্বিতীয়বার শুধু ছোট শব্দ: a, an, the, in, on, of। বাংলাভাষীদের সবচেয়ে বেশি নম্বর এখানেই যায়।"),
    points: [
      point("Stop at every singular noun that you can count. It needs a word before it: a, the, my, this, each.", "গোনা যায় এমন প্রতিটা এক বচন noun-এ থামুন। আগে একটা শব্দ লাগবেই: a, the, my, this, each।", [["Car is useful. A car is useful.", "প্রথমটা ভুল, দ্বিতীয়টা ঠিক।"]]),
      point("Stop at society, nature, education, technology, children, people. In general they need nothing.", "Society, nature, education, technology, children, people-এ থামুন। সাধারণ অর্থে কিছু লাগে না।", []),
      point("Check the pairs you know: depend on, an increase in, a reason for, a solution to, discuss with nothing.", "চেনা জোড়াগুলো মেলান: depend on, an increase in, a reason for, a solution to, discuss-এর পরে কিছু না।", []),
    ],
    slips: [
      slip("Government should help poor.", "The government should help the poor.", "Both need the.", "দুটোতেই the লাগবে।", "Governments should help the poor."),
      slip("People should use public transport instead car.", "People should use public transport instead of a car.", "Instead of, and one car needs a.", "Instead of, আর একটা car-এর আগে a।", "People should use public transport instead of cars."),
    ],
    worked: ["Correct it: Internet has big effect in children.", "The internet has a big effect on children.", [
      ["Internet: there is one, so the.", "Internet একটাই, তাই the।"],
      ["Effect: one, you can count it, so a big effect.", "Effect গোনা যায়, একটা: a big effect।"],
      ["An effect takes on.", "Effect-এর সাথে on।"],
    ]],
    practice: `
Which sentence is right? | The advantage of this plan is its price. / Advantage of this plan is its price. / An advantage of plan is price. | One special advantage, and one special plan. | নির্দিষ্ট একটা advantage, নির্দিষ্ট plan।
He works as ___ engineer in ___ UK. | an, the / a, the / an, a | A job takes an, and the UK takes the. | পেশায় an, আর the UK।
Crime is a problem ___ many cities. | in / of / at | In a city. | শহরের ভেতরে: in।
At ___ beginning of the year, sales were low. | the / a / - | The beginning of something. | নির্দিষ্ট কিছুর শুরু: the beginning of।
The report focuses ___ young drivers. | on / in / to | Focus on. | Focus-এর সাথে on।
Which word needs "the"? | environment / pollution / happiness | We say protect the environment. | বলতে হয় the environment।
* There is strong link between diet and health. | =There is a strong link between diet and health. | One link: a. | একটা link, তাই a।
* The crime is rising in big cities. | =Crime is rising in big cities. | Crime in general takes nothing. | সাধারণভাবে crime-এর আগে কিছু না।
* Young people spend a lot of money for clothes. | =Young people spend a lot of money on clothes. | Spend money on. | Spend-এর সাথে on।
* In my opinion, mobile phone is useful tool. | =In my opinion, the mobile phone is a useful tool;In my opinion, a mobile phone is a useful tool;In my opinion, mobile phones are useful tools;In my opinion, mobile phones are a useful tool. | Both nouns are singular and need a word. | দুটো noun-ই এক বচন, আগে শব্দ লাগবে।`,
    use: t("Read your last essay backwards, noun by noun. Going backwards, the eye sees what is there, not what you meant.", "শেষ essay-টা উল্টো দিক থেকে noun ধরে ধরে পড়ুন। তখন চোখ যা আছে তা-ই দেখে, যা ভেবেছিলেন তা নয়।"),
  }),
  grammar(69, {
    why: t("The third look is for one letter: -s. Is it there on plurals and on he, she, it verbs, and nowhere else?", "তৃতীয়বার শুধু একটা অক্ষর: -s। বহুবচনে আর he, she, it-এর verb-এ আছে তো? অন্য কোথাও নেই তো?"),
    points: [
      point("After many, several, these, one of, a number of, and numbers: plural noun.", "Many, several, these, one of, a number of আর সংখ্যার পরে বহুবচন noun।", [["one of the biggest problems", "সবচেয়ে বড় সমস্যাগুলোর একটা"]]),
      point("After each, every, another, much, this: no plural.", "Each, every, another, much, this-এর পরে বহুবচন নয়।", [["every country", "প্রতিটা দেশ"]]),
      point("Find the head of the subject, then check its verb.", "Subject-এর head খুঁজুন, তারপর verb মেলান।", [["The cost of living in big cities is high.", "বড় শহরে জীবনযাত্রার খরচ বেশি।"]]),
      point("Never add -s to information, advice, equipment, furniture, knowledge, research, or to an adjective.", "Information, advice, equipment, furniture, knowledge, research আর adjective-এ কখনও -s নয়।", []),
    ],
    slips: [
      slip("There are differents reasons.", "There are different reasons.", "Adjectives never take -s.", "Adjective-এ কখনও -s হয় না।"),
      slip("One of the main reason are money.", "One of the main reasons is money.", "One of + plural, then is.", "One of + বহুবচন, তারপর is।"),
    ],
    worked: ["Correct it: The number of student who works are growing.", "The number of students who work is growing.", [
      ["Number of + plural: students.", "Number of + বহুবচন: students।"],
      ["Who means students: work.", "Who মানে students: work।"],
      ["The head is number: is growing.", "Head হলো number: is growing।"],
    ]],
    practice: `
One of the most serious ___ is air pollution. | problems / problem / problem's | One of + plural. | One of-এর পরে বহুবচন।
Every ___ has the right to education. | child / children / childs | Every + singular. | Every-র পরে এক বচন।
The effects of climate change ___ clear. | are / is / was | The head is effects. | Head হলো effects।
Several ___ have shown the same result. | studies / study / studys | Several + plural. | Several-এর পরে বহুবচন।
A lot of research ___ been done. | has / have / are | Research cannot be counted. | Research গোনা যায় না, তাই has।
Another ___ is the lack of teachers. | reason / reasons / reason's | Another + singular. | Another-এর পরে এক বচন।
* Many childrens do not have books. | =Many children do not have books. | Children is plural already. | Children আগেই বহুবচন।
* This kind of films are boring. | =This kind of film is boring;These kinds of films are boring. | This kind is singular. | This kind এক বচন।
* People who exercises regularly lives longer. | =People who exercise regularly live longer. | People is plural: both verbs are plain. | People বহুবচন: দুটো verb-ই -s ছাড়া।
* The prices of rice has doubled. | =The prices of rice have doubled;The price of rice has doubled. | The head is prices. | Head হলো prices।`,
    use: t("Put your finger under every verb with he, she, it or one thing. Is the -s there?", "He, she, it বা একটা জিনিসের প্রতিটা verb-এর নিচে আঙুল রাখুন। -s আছে তো?"),
  }),
  grammar(70, {
    why: t("The last look is for whole sentences: fragments, run-ons, and two joining words where one is enough.", "শেষবার পুরো sentence: ভাঙা sentence, জোড়া লেগে যাওয়া sentence, আর এক জায়গায় দুটো জোড়ার শব্দ।"),
    points: [
      point("Every sentence needs a main verb. Words with -ing, to, which or because cannot carry it alone.", "প্রতি sentence-এ একটা মূল verb লাগবেই। -ing, to, which বা because-এর অংশ একা যথেষ্ট নয়।", [["Which is a big problem. (fragment) This is a big problem. (complete)", "প্রথমটা টুকরো, দ্বিতীয়টা পুরো।"]]),
      point("If a sentence is longer than two lines, count the ideas. More than two? Cut it.", "Sentence দুই লাইনের বেশি হলে কথা গুনুন। দুটোর বেশি? ভেঙে দিন।", []),
      point("Look for double joins: although ... but, because ... so, the reason is because.", "ডবল জোড়া খুঁজুন: although ... but, because ... so, the reason is because।", []),
      point("Look for double subjects: My father he works.", "ডবল subject খুঁজুন: My father he works।", []),
    ],
    slips: [
      slip("My friends they like football.", "My friends like football.", "One subject is enough.", "একটা subject-ই যথেষ্ট।"),
      slip("For example, people in villages.", "For example, people in villages have fewer doctors.", "There was no verb.", "Verb ছিল না।"),
    ],
    worked: ["Repair it: Many people move to cities. Because there are more jobs.", "Many people move to cities because there are more jobs.", [
      ["The second part starts with because and stands alone: a fragment.", "দ্বিতীয় অংশ because দিয়ে শুরু, একা দাঁড়িয়ে: টুকরো।"],
      ["It gives the reason for the first part.", "এটা প্রথম অংশের কারণ।"],
      ["Take away the full stop.", "Full stop তুলে জুড়ে দিন।"],
    ]],
    practice: `
Which one is complete? | This causes stress. / Which causes stress. / Causing stress. | This is a subject, and causes is a main verb. | This হলো subject, causes মূল verb।
Which one is a fragment? | For example, learning a new language. / For example, she is learning Italian. / She is learning a new language. | There is no main verb. | মূল verb নেই।
Which one is right? | My sister is a nurse. / My sister she is a nurse. / My sister a nurse. | One subject, one verb. | একটা subject, একটা verb।
Which one is right? | Although it is cheap, it is good. / Although it is cheap, but it is good. / Although it is cheap. It is good. | Although needs no but. | Although থাকলে but লাগে না।
Which one is right? | Some people like noise; others hate it. / Some people like noise, others hate it. / Some people like noise others hate it. | A comma alone cannot join two sentences. | শুধু comma দুটো sentence জুড়তে পারে না।
"People are living longer, this puts pressure on hospitals." What is wrong? | two sentences joined by a comma / a wrong tense / a missing article | Use a full stop, or "which puts". | Full stop দিন, বা "which puts" লিখুন।
* The old bridge it was closed last year. | =The old bridge was closed last year. | One subject is enough. | একটা subject-ই যথেষ্ট।
* Is necessary to protect forests. | =It is necessary to protect forests. | The subject "it" is missing. | Subject "it" নেই।
* There are many people live near the river. | =There are many people who live near the river;There are many people living near the river;Many people live near the river. | Two main verbs without a join. | দুটো মূল verb, জোড়ার শব্দ নেই।
* If you work hard you success. | =If you work hard, you will succeed;If you work hard, you succeed. | Success is a noun. The verb is succeed. | Success noun। Verb হলো succeed।`,
    use: t("Now you have four looks: verbs, small words, -s, sentences. Practise them on one old essay with a clock: one minute each.", "এখন চারটা ধাপ: verb, ছোট শব্দ, -s, sentence। একটা পুরনো essay-তে ঘড়ি ধরে করুন: প্রতি ধাপে এক মিনিট।"),
  }),
  grammar(71, {
    why: t("A wrong word can hide behind good grammar. These are the pairs that Bangla speakers mix most.", "ভালো grammar-এর আড়ালে ভুল শব্দ লুকিয়ে থাকে। বাংলাভাষীরা যেগুলো সবচেয়ে বেশি গুলিয়ে ফেলেন, সেগুলো এখানে।"),
    points: [
      point("Learn the difference once, with an example.", "পার্থক্যটা একবার উদাহরণসহ শিখুন।", [], {
        table: { head: ["Pair", "Difference"], rows: [["economic, economical", "about the economy; cheap to use"], ["affect, effect", "verb; noun"], ["rise, raise", "goes up by itself; somebody lifts it"], ["say, tell", "say something; tell somebody"], ["learn, teach", "the student learns; the teacher teaches"], ["lend, borrow", "give for a time; take for a time"], ["advice, advise", "noun; verb"]] },
      }),
      point("Do, make, take and have have fixed partners: do research, make a mistake, take an exam, have an effect.", "Do, make, take, have-এর সঙ্গী ঠিক করা: do research, make a mistake, take an exam, have an effect।", []),
      point("If you are not sure of a rare word, use the common one. A wrong rare word costs more than a right simple one.", "কঠিন শব্দ নিয়ে নিশ্চিত না হলে সহজটা লিখুন। ভুল কঠিন শব্দের চেয়ে ঠিক সহজ শব্দ ভালো।", []),
    ],
    slips: [
      slip("My teacher learned me English.", "My teacher taught me English.", "The teacher teaches.", "শিক্ষক teach করেন।"),
      slip("Can you borrow me your pen?", "Can you lend me your pen?", "The giver lends.", "যে দেয় সে lend করে।", "Can I borrow your pen?"),
    ],
    worked: ["The government ___ taxes last year. (rose / raised)", "raised", [
      ["Did the taxes go up by themselves? No.", "কর কি নিজে বেড়েছে? না।"],
      ["Somebody did it: the government.", "কেউ বাড়িয়েছে: সরকার।"],
      ["So raise: raised.", "তাই raise: raised।"],
    ]],
    practice: `
The sun ___ in the east. | rises / raises / arises up | It goes up by itself. | নিজে নিজে ওঠে।
Pollution ___ our health. | affects / effects / affects on | Affect is the verb. | Affect হলো verb।
Small cars are more ___ because they use less petrol. | economical / economic / economy | Cheap to use. | চালাতে খরচ কম।
Scientists have ___ a lot of research on sleep. | done / made / taken | Do research. | বলতে হয় do research।
Could you ___ me some money until Friday? | lend / borrow / owe | The giver lends. | যে দেয় সে lend করে।
I need your ___ about my future. | advice / advise / advices | Advice is the noun. | Advice হলো noun।
Everybody ___ mistakes when they learn. | makes / does / takes | Make a mistake. | বলতে হয় make a mistake।
* He said me a secret. | =He told me a secret. | Tell takes a person. | Tell-এর পরে ব্যক্তি বসে।
* I gave my exam yesterday. | =I took my exam yesterday;I sat my exam yesterday;I had my exam yesterday. | In English a student takes an exam. | English-এ student exam "take" করে, "give" নয়।
* The film had a good affect on me. | =The film had a good effect on me. | The noun is effect. | Noun হলো effect।`,
    use: t("Add every word the app marks wrong to your own list, with its partner: do research, take an exam.", "যে শব্দগুলো ভুল হয়, সঙ্গীসহ নিজের তালিকায় রাখুন: do research, take an exam।"),
  }),
  grammar(72, {
    why: t("This is the last grammar lesson. You do the work of an examiner on one short essay.", "শেষ grammar lesson। ছোট একটা essay-তে আপনিই examiner।"),
    points: [
      point("Use the four looks in this order: verbs, small words, -s, sentences. Then one more for word choice.", "এই ক্রমে দেখুন: verb, ছোট শব্দ, -s, sentence। তারপর শব্দ বাছাই।", []),
      point("The questions below come from one essay: \"Should university be free?\" Each sentence has one mistake, unless the question says something else.", "নিচের প্রশ্নগুলো এক essay থেকে: \"Should university be free?\" প্রতি sentence-এ একটা ভুল, অন্য কিছু বলা না থাকলে।", []),
      point("Change as little as you can. An editor repairs, and does not write a new essay.", "যত কম সম্ভব বদলান। Editor সারান, নতুন করে লেখেন না।", []),
    ],
    slips: [
      slip("In conclusion, education it is a right.", "In conclusion, education is a right.", "One subject is enough.", "একটা subject-ই যথেষ্ট।"),
    ],
    worked: ["Repair it: Some people believes that university should be free for everyone.", "Some people believe that university should be free for everyone.", [
      ["Verbs: believes, should be. Who believes? People.", "Verb: believes, should be। কে? People।"],
      ["People is plural, so there is no -s.", "People বহুবচন, তাই -s নেই।"],
      ["The rest is right. Leave it alone.", "বাকিটা ঠিক। হাত দেবেন না।"],
    ]],
    practice: `
* In many country, students pay high fees. | =In many countries, students pay high fees. | Many + plural. | Many-এর পরে বহুবচন।
* This essay will discuss about both views. | =This essay will discuss both views. | Discuss takes no preposition. | Discuss-এর পরে preposition হয় না।
* Firstly, free university give everyone a chance. | =Firstly, free university gives everyone a chance. | University is one thing: gives. | University এক বচন: gives।
* A students from a poor family can study medicine. | =A student from a poor family can study medicine;Students from a poor family can study medicine;Students from poor families can study medicine. | A + singular. | A-এর পরে এক বচন।
* Although it is expensive, but it helps the economy. | =Although it is expensive, it helps the economy;It is expensive, but it helps the economy. | Use only one of them. | দুটোর একটা রাখুন।
* On the other hand, somebody must to pay for it. | =On the other hand, somebody must pay for it. | No to after must. | Must-এর পরে to হয় না।
* If university were free, taxes will rise. | =If university were free, taxes would rise;If university is free, taxes will rise. | Were needs would. | Were থাকলে would।
* In Germany, most universities has no fees since 2014. | =In Germany, most universities have had no fees since 2014. | Since needs the perfect, and universities is plural. | Since থাকলে perfect, universities বহুবচন।
Which sentence is already right? | The cost is high, but the benefits are greater. / The cost is high, the benefits are greater. / The cost is high but benefit are greater. | Two sentences, one joining word, and the verbs agree. | দুটো sentence, একটা জোড়ার শব্দ, verb-ও মেলে।
* In conclusion, I am agree that university should be free. | =In conclusion, I agree that university should be free. | Agree is a verb already. | Agree নিজেই verb।`,
    use: t("You have finished all 72 lessons. From now on, your own Error Log is the best grammar book.", "৭২টা lesson শেষ। এখন থেকে আপনার নিজের ভুলের তালিকাই সবচেয়ে ভালো grammar বই।"),
  }),
];
