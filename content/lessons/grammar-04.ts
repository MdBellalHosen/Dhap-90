import { grammar, point, slip, t } from "./format";

/* Week 4: A2 to B1 */

export const GRAMMAR_04 = [
  grammar(19, {
    why: t("It joins the past to now. Bangla speakers often use the past simple in its place.", "অতীতকে বর্তমানের সাথে জোড়ে। বাংলাভাষীরা প্রায়ই এর জায়গায় past simple বলেন।"),
    points: [
      point("Present perfect is have or has + past participle: have seen, has gone.", "Present perfect মানে have বা has + past participle: have seen, has gone।", [["I have lost my keys.", "আমার চাবি হারিয়ে গেছে (এখনও পাইনি)।"]]),
      point("Use it for experience in your life, with ever and never, when the time does not matter.", "জীবনের অভিজ্ঞতা বলতে, ever আর never-এর সাথে। কবে তা জরুরি নয়।", [
        ["Have you ever seen the sea?", "কখনও সমুদ্র দেখেছেন?"],
        ["I have never been abroad.", "আমি কখনও বিদেশে যাইনি।"],
      ]),
      point("Use it for something that began in the past and is still true, with for and since. For takes a length of time, since takes the start.", "অতীতে শুরু হয়ে এখনও চলছে এমন কিছুতে, for আর since-এর সাথে। For = কতদিন ধরে, since = কবে থেকে।", [
        ["We have lived here for ten years.", "দশ বছর ধরে এখানে থাকি।"],
        ["She has worked there since 2020.", "২০২০ থেকে সে ওখানে কাজ করে।"],
      ]),
    ],
    slips: [
      slip("I am living here since 2015.", "I have lived here since 2015.", "It began in the past and goes on: present perfect.", "অতীতে শুরু, এখনও চলছে: present perfect।", "I have been living here since 2015."),
      slip("I know him since ten years.", "I have known him for ten years.", "Ten years is a length of time: for.", "Ten years সময়ের দৈর্ঘ্য: for।"),
    ],
    worked: ["She ___ (be) a teacher ___ 2018.", "has been, since", [
      ["Is she still a teacher? Yes.", "এখনও কি শিক্ষক? হ্যাঁ।"],
      ["Began in the past, still true: has been.", "অতীতে শুরু, এখনও সত্য: has been।"],
      ["2018 is the starting point: since.", "2018 শুরুর সময়: since।"],
    ]],
    practice: `
I ___ never eaten sushi. | have / has / am | I takes have. | I-এর সাথে have।
We have been friends ___ 2012. | since / for / from | It is the starting point. | শুরুর সময়।
He has worked here ___ six months. | for / since / in | It is a length of time. | সময়ের দৈর্ঘ্য।
Have you ___ been to Sundarbans? | ever / never / since | Ever is for questions about your life. | অভিজ্ঞতা জানতে প্রশ্নে ever।
The plane has just ___. | landed / land / landing | After has comes the past participle. | Has-এর পরে past participle।
She ___ (finish) her homework already. | =has finished;'s finished | She takes has. | She-র সাথে has।
I have ___ (see) that film three times. | =seen | The participle of see is seen. | See-এর past participle seen।
* I am here since Monday. | =I have been here since Monday. | It began on Monday and is still true. | সোমবার শুরু, এখনও চলছে।
* He has went home. | =He has gone home. | The participle of go is gone. | Go-এর past participle gone।
* They have lived here since five years. | =They have lived here for five years. | Five years is a length of time. | Five years সময়ের দৈর্ঘ্য।`,
    use: t("Part 1 loves this: How long have you lived there? Answer with have and for.", "Part 1-এ খুব আসে: How long have you lived there? উত্তর দিন have আর for দিয়ে।"),
  }),
  grammar(20, {
    why: t("This choice is one of the clearest signs of your level, for the examiner and in multiple-choice questions.", "এই বাছাই দেখেই examiner অনেকটা বুঝে নেন আপনার level কত।"),
    points: [
      point("If you say or mean when, use past simple: yesterday, in 2019, last week, ago.", "কবে তা বললে বা মনে থাকলে past simple: yesterday, in 2019, last week, ago।", [["I visited Delhi in 2019.", "২০১৯-এ Delhi গিয়েছিলাম।"]]),
      point("If the time is open or not finished, use present perfect: ever, never, already, yet, just, so far, this week.", "সময় খোলা বা এখনও শেষ হয়নি এমন হলে present perfect: ever, never, already, yet, just, so far, this week।", [["I have visited Delhi twice.", "আমি দুবার Delhi গেছি।"]]),
      point("A natural talk goes from one to the other: first the experience, then the story.", "স্বাভাবিক কথায় আগে অভিজ্ঞতা, তারপর গল্প: present perfect থেকে past simple।", [["I have been to Nepal. I went there with friends in 2022.", "আমি Nepal গেছি। ২০২২-এ বন্ধুদের সাথে গিয়েছিলাম।"]]),
    ],
    slips: [
      slip("I have seen him yesterday.", "I saw him yesterday.", "Yesterday is a finished time.", "Yesterday শেষ হয়ে যাওয়া সময়।"),
      slip("Did you ever eat snails?", "Have you ever eaten snails?", "Ever asks about your whole life, so the time is open.", "Ever মানে জীবনে কখনও, সময় খোলা।"),
    ],
    worked: ["The population ___ (grow) a lot since 2000.", "has grown", [
      ["Since 2000: it began then and goes on.", "Since 2000: তখন শুরু, এখনও চলছে।"],
      ["So the time is not finished.", "তাই সময়টা শেষ হয়নি।"],
      ["Present perfect: has grown.", "তাই present perfect: has grown।"],
    ]],
    practice: `
I ___ my passport last month. | got / have got / get | Last month is finished. | Last month শেষ।
She ___ two books so far. | has written / wrote / writes | So far means until now. | So far মানে এখন পর্যন্ত।
When ___ you start learning English? | did / have / are | When asks for a finished time. | When কবে তা জানতে চায়।
We ___ breakfast yet. | haven't had / didn't have / don't have | Yet goes with present perfect. | Yet-এর সাথে present perfect।
Shakespeare ___ 37 plays or more. | wrote / has written / writes | He died long ago, so his time is finished. | তিনি অনেক আগে মারা গেছেন, সময় শেষ।
The price ___ (rise) three times this year. | =has risen | This year is not finished. | This year এখনও শেষ হয়নি।
My parents ___ (meet) at university in 1990. | =met | 1990 is a finished time. | 1990 শেষ হওয়া সময়।
* I have bought it two days ago. | =I bought it two days ago. | Ago needs past simple. | Ago থাকলে past simple।
* Have you seen the match last night? | =Did you see the match last night? | Last night is finished. | Last night শেষ।
* I never flew in a plane in my life. | =I have never flown in a plane in my life;I've never flown in a plane in my life. | Your life is not finished. | জীবন এখনও শেষ হয়নি।`,
    use: t("Start Part 2 with the experience, then go to the past: I have travelled by train many times, but the best trip was in 2021.", "Part 2 শুরু করুন অভিজ্ঞতা দিয়ে, তারপর অতীতে যান: I have travelled by train many times, but the best trip was in 2021।"),
  }),
  grammar(21, {
    why: t("After one verb comes another: enjoy reading, but want to read. There is no rule in Bangla to help you.", "এক verb-এর পর আরেক verb: enjoy reading, কিন্তু want to read। বাংলায় এমন নিয়ম নেই, তাই মনে রাখতে হয়।"),
    points: [
      point("These take -ing: enjoy, finish, avoid, mind, suggest, keep, give up, practise, consider.", "এগুলোর পরে -ing: enjoy, finish, avoid, mind, suggest, keep, give up, practise, consider।", [["I enjoy cooking for friends.", "বন্ধুদের জন্য রান্না করতে ভালো লাগে।"]]),
      point("These take to: want, need, decide, hope, plan, agree, learn, refuse, would like, manage.", "এগুলোর পরে to: want, need, decide, hope, plan, agree, learn, refuse, would like, manage।", [["She decided to leave.", "সে চলে যাওয়ার সিদ্ধান্ত নিল।"]]),
      point("After a preposition always use -ing. As a subject also use -ing.", "Preposition-এর পরে সবসময় -ing। Subject হলেও -ing।", [
        ["He is good at drawing.", "সে আঁকায় ভালো।"],
        ["Swimming is good for your heart.", "সাঁতার হৃদয়ের জন্য ভালো।"],
      ]),
      point("After make and let the verb has no to.", "Make আর let-এর পরে to হয় না।", [["My parents let me choose.", "বাবা-মা আমাকে বেছে নিতে দেন।"]]),
    ],
    slips: [
      slip("I enjoy to read.", "I enjoy reading.", "Enjoy takes -ing.", "Enjoy-এর পরে -ing।"),
      slip("I am interested to learn music.", "I am interested in learning music.", "Interested takes in, and after in comes -ing.", "Interested-এর পরে in, তারপর -ing।"),
    ],
    worked: ["Many people avoid ___ (eat) meat.", "eating", [
      ["Look at the first verb: avoid.", "প্রথম verb দেখুন: avoid।"],
      ["Avoid is on the -ing list.", "Avoid আছে -ing তালিকায়।"],
      ["So: avoid eating.", "তাই: avoid eating।"],
    ]],
    practice: `
I want ___ a doctor. | to be / being / be | Want takes to. | Want-এর পরে to।
We finished ___ at midnight. | working / to work / work | Finish takes -ing. | Finish-এর পরে -ing।
She decided ___ a new car. | to buy / buying / buy | Decide takes to. | Decide-এর পরে to।
Thank you for ___ me. | helping / to help / help | For is a preposition, so -ing. | For preposition, তাই -ing।
My teacher made me ___ it again. | write / to write / writing | After make there is no to. | Make-এর পরে to হয় না।
___ every day keeps you healthy. | Walking / Walk / Walks | The subject of a sentence takes -ing. | Subject হলে -ing।
He suggested ___ (go) by train. | =going | Suggest takes -ing. | Suggest-এর পরে -ing।
* I am looking forward to see you. | =I am looking forward to seeing you. | Here to is a preposition. | এখানে to একটা preposition, তাই -ing।
* They let him to go. | =They let him go. | After let there is no to. | Let-এর পরে to হয় না।
* She is good at solve problems. | =She is good at solving problems. | At is a preposition. | At preposition, তাই -ing।`,
    use: t("Hobby answers need this: I enjoy, I am keen on, I am interested in, all with -ing.", "শখের প্রশ্নে লাগবে: I enjoy, I am keen on, I am interested in, সবগুলোতে -ing।"),
  }),
  grammar(22, {
    why: t("A missing -s is a small mistake, but it comes in every line. Examiners see it at once.", "-s বাদ পড়া ছোট ভুল, কিন্তু প্রতি লাইনে হয়। Examiner সাথে সাথে দেখেন।"),
    points: [
      point("The verb agrees with the head of the subject, not with the word beside it.", "Verb মেলে subject-এর আসল শব্দের সাথে, পাশের শব্দের সাথে নয়।", [["The price of these houses is high.", "এই বাড়িগুলোর দাম বেশি (price একটা)।"]]),
      point("These are singular: everyone, everybody, someone, nobody, each, every, one of, the number of.", "এগুলো এক বচন: everyone, everybody, someone, nobody, each, every, one of, the number of।", [
        ["Everyone needs friends.", "সবারই বন্ধু দরকার।"],
        ["One of my friends lives in Japan.", "আমার এক বন্ধু Japan-এ থাকে।"],
      ]),
      point("A number of means many, so it is plural. People, police and children are plural too.", "A number of মানে অনেক, তাই বহুবচন। People, police, children-ও বহুবচন।", [["A number of students are absent.", "বেশ কজন ছাত্র অনুপস্থিত।"]]),
    ],
    slips: [
      slip("One of my friend live in Canada.", "One of my friends lives in Canada.", "One of + plural noun + singular verb.", "One of + বহুবচন noun + এক বচনের verb।"),
      slip("People is worried.", "People are worried.", "People is plural.", "People বহুবচন।"),
    ],
    worked: ["The number of cars ___ (be) rising.", "is", [
      ["What is rising? The number.", "কী বাড়ছে? The number।"],
      ["The number is one thing.", "The number একটাই জিনিস।"],
      ["So: is rising.", "তাই: is rising।"],
    ]],
    practice: `
The quality of the roads ___ poor. | is / are / were | The head is quality. | আসল শব্দ quality।
Everybody ___ to be happy. | wants / want / are wanting | Everybody is singular. | Everybody এক বচন।
A number of people ___ waiting outside. | are / is / was | A number of means many. | A number of মানে অনেক।
The number of tourists ___ every year. | grows / grow / are growing | The number is singular. | The number এক বচন।
My brother and my sister ___ in Dhaka. | live / lives / is living | Two people: they. | দুজন মানে they।
Each of the rooms ___ a window. | has / have / are having | Each is singular. | Each এক বচন।
One of the reasons ___ (be) the cost. Use the present. | =is | One of them: singular. | একটা কারণ: এক বচন।
* The boys who lives next door are noisy. | =The boys who live next door are noisy. | Who means the boys here. | এখানে who মানে the boys।
* Mathematics are my favourite subject. | =Mathematics is my favourite subject. | It ends in -s, but it is one subject. | শেষে -s থাকলেও একটা বিষয়।
* Every students have a book. | =Every student has a book. | Every takes a singular noun and verb. | Every-র সাথে noun আর verb দুটোই এক বচন।`,
    use: t("When you check an essay, underline the head of every long subject and read it with the verb: the price ... is.", "Essay মেলানোর সময় লম্বা subject-এর আসল শব্দে দাগ দিন, verb-এর সাথে পড়ুন: the price ... is।"),
  }),
  grammar(23, {
    why: t("A full stop in the wrong place breaks a good idea. Marks for grammar include punctuation.", "ভুল জায়গায় full stop ভালো কথাও ভেঙে দেয়। Grammar-এর নম্বরে যতিচিহ্নও আছে।"),
    points: [
      point("A complete sentence needs a subject and a verb. Without them it is a fragment.", "পুরো sentence-এ subject আর verb লাগে। না থাকলে সেটা টুকরো (fragment)।", [["Because it was late. (fragment) We left because it was late. (complete)", "প্রথমটা টুকরো, দ্বিতীয়টা পুরো sentence।"]]),
      point("Two sentences cannot be joined with a comma alone. Use a full stop, or a word such as and, but, so.", "দুটো sentence শুধু comma দিয়ে জোড়া যায় না। Full stop দিন, বা and, but, so বসান।", [["The shop was closed, so we went home.", "দোকান বন্ধ ছিল, তাই বাড়ি ফিরলাম।"]]),
      point("Use a comma after a part that comes first, and between things in a list. Names and the word I take a capital.", "আগে আসা অংশের পরে, আর তালিকার জিনিসের মাঝে comma। নাম আর I সবসময় বড় হাতের।", [["After dinner, we watched a film.", "রাতের খাবারের পর আমরা film দেখলাম।"]]),
    ],
    slips: [
      slip("I like the city, it is exciting.", "I like the city because it is exciting.", "A comma alone cannot join two sentences.", "শুধু comma দুটো sentence জুড়তে পারে না।", "I like the city. It is exciting.", "I like the city, and it is exciting."),
    ],
    worked: ["Which is complete? \"When I was young.\" or \"I was young.\"", "I was young.", [
      ["Both have a subject and a verb.", "দুটোতেই subject আর verb আছে।"],
      ["But when opens something and does not finish it.", "কিন্তু when একটা কথা শুরু করে, শেষ করে না।"],
      ["So \"When I was young\" needs a second part.", "তাই \"When I was young\"-এর পরে আরেকটা অংশ লাগে।"],
    ]],
    practice: `
Which one is a complete sentence? | The bus was late. / Because the bus was late. / The late bus. | It has a subject and a verb, and no open "because". | Subject আর verb আছে, "because" ঝুলে নেই।
Which one is correct? | It was raining, so we stayed in. / It was raining, we stayed in. / It was raining we stayed in. | Two sentences need a joining word. | দুই sentence জুড়তে শব্দ লাগে।
Which one is a fragment? | Such as rice and bread. / We eat rice and bread. / Rice is cheap. | It has no subject and no verb. | Subject বা verb নেই।
Which one is correct? | In the morning, I read the news. / In the morning. I read the news. / In the morning I, read the news. | The first part is not a sentence, so no full stop. | প্রথম অংশ sentence নয়, তাই full stop হয় না।
Which one is correct? | We speak Bangla at home. / We speak bangla at home. / we speak Bangla at home. | Languages and first words take a capital. | ভাষার নাম আর প্রথম অক্ষর বড় হাতের।
Which one is correct? | I bought eggs, milk and bread. / I bought eggs milk and bread. / I bought, eggs milk and bread. | Use commas in a list. | তালিকায় comma লাগে।
She is tired, ___ she will finish the work. | but / because of / - | A comma needs a joining word after it here. | এখানে comma-র পরে জোড়ার শব্দ লাগবে।
Which one is correct? | Although it was cold, they swam. / Although it was cold. They swam. / Although it was cold they, swam. | The first part needs the second. | প্রথম অংশ দ্বিতীয়টা ছাড়া চলে না।
Which one is a run-on? | I called him he did not answer. / I called him, but he did not answer. / I called him. He did not answer. | Two sentences stand together with nothing between them. | দুটো sentence কিছু ছাড়াই জোড়া লেগে গেছে।
Which one is correct? | My friend's car is new. / My friends car is new. / My friends' car's is new. | One friend owns it: friend's. | একজন বন্ধুর: friend's।`,
    use: t("Read your essay aloud. Where you stop, there should be a full stop. Where the idea is not finished, there should not.", "Essay জোরে পড়ুন। যেখানে থামেন সেখানে full stop থাকার কথা। কথা শেষ না হলে থাকার কথা নয়।"),
  }),
  grammar(24, {
    why: t("Articles are the most common mistake of Bangla speakers, because Bangla has none.", "বাংলায় article নেই, তাই বাংলাভাষীদের সবচেয়ে বেশি ভুল হয় এখানে।"),
    points: [
      point("Ask three questions. Can I count it, is it one, and is it new? Then a or an.", "তিনটা প্রশ্ন করুন। গোনা যায়? একটা? প্রথমবার বলছি? তাহলে a বা an।", [["I saw a bird.", "একটা পাখি দেখলাম।"]]),
      point("Do we both know which one? Then the. Also with only one in the world, and with the best, the first.", "কোনটা তা দুজনেই জানি? তাহলে the। পৃথিবীতে একটাই এমন জিনিসে, আর the best, the first-এও।", [["The bird was blue. The sun was hot.", "পাখিটা নীল ছিল। রোদ কড়া ছিল।"]]),
      point("Do I mean all of them in general, or a thing I cannot count? Then nothing.", "সাধারণভাবে সব, বা গোনা যায় না এমন? তাহলে কিছুই না।", [["Children need love.", "শিশুদের ভালোবাসা দরকার।"]]),
      point("Most names take nothing: Bangladesh, Dhaka, Mount Everest. But the UK, the USA, the Padma, the Himalayas.", "বেশিরভাগ নামে কিছু না: Bangladesh, Dhaka, Mount Everest। কিন্তু the UK, the USA, the Padma, the Himalayas।", []),
    ],
    slips: [
      slip("The life is difficult.", "Life is difficult.", "Life in general takes no article.", "সাধারণভাবে জীবন বললে article লাগে না।"),
      slip("My father is engineer.", "My father is an engineer.", "A job takes a or an.", "পেশার আগে a বা an।"),
      slip("She lives in the Canada.", "She lives in Canada.", "Most countries take nothing.", "বেশিরভাগ দেশের নামে কিছু লাগে না।"),
    ],
    worked: ["___ pollution is ___ serious problem in our city.", "nothing, a", [
      ["Pollution: can I count it? No, and I mean it in general. Nothing.", "Pollution গোনা যায়? না, আর সাধারণভাবে বলছি। কিছুই না।"],
      ["Problem: I can count it, it is one, and it is new. A.", "Problem গোনা যায়, একটা, প্রথমবার। A।"],
      ["Pollution is a serious problem.", "তাই: Pollution is a serious problem।"],
    ]],
    practice: `
She is ___ honest woman. | an / a / the | The h is silent, so you hear a vowel. | H শোনা যায় না, শুরু হয় vowel sound দিয়ে।
___ money cannot buy happiness. | - / The / A | It is money in general. | সাধারণভাবে টাকা।
We went to ___ beach near our hotel. ___ beach was empty. Which word is missing in the second sentence? | The / A / - | Now we both know which beach. | এখন দুজনেই জানি কোন beach।
It is ___ best film I have ever seen. | the / a / - | The best takes the. | Best-এর আগে the।
My cousin studies in ___ USA. | the / - / an | The name has the word States in it. | নামে States আছে, তাই the।
I go to ___ work by bus. | - / the / a | Go to work is a fixed phrase. | Go to work নির্দিষ্ট কথা, article লাগে না।
He wants to go to ___ university abroad. | a / an / - | You hear "you" at the start, not a vowel. | শুরুতে "ইউ" শোনা যায়, তাই a।
* The education is important for everyone. | =Education is important for everyone. | It is education in general. | সাধারণভাবে শিক্ষা।
* Sun rises in the east. | =The sun rises in the east. | There is only one sun. | সূর্য একটাই।
* I have idea. | =I have an idea. | One idea, and it is new. | একটা idea, প্রথমবার বলছি।`,
    use: t("Task 2 is about things in general: education, technology, children, crime. Most of them take no article.", "Task 2 সাধারণ কথা নিয়ে: education, technology, children, crime। বেশিরভাগে article লাগে না।"),
  }),
];
