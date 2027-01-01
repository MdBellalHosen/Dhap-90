import { grammar, point, slip, t } from "./format";

/* Week 6: B1 */

export const GRAMMAR_06 = [
  grammar(31, {
    why: t("Relative clauses put two ideas in one sentence. Examiners look for complex sentences like these.", "দুটো কথা এক sentence-এ আনে। Examiner এমন complex sentence-ই খোঁজেন।"),
    points: [
      point("A defining clause says which one. Without it the sentence is not clear. It takes no comma.", "Defining clause বলে দেয় কোনটা। এটা ছাড়া কথা পরিষ্কার হয় না। Comma লাগে না।", [["The man who lives upstairs is a pilot.", "যে লোকটা ওপরতলায় থাকেন তিনি pilot।"]]),
      point("Use who for people, which for things, that for both, where for places, whose for owning.", "মানুষে who, জিনিসে which, দুটোতেই that, জায়গায় where, কার বোঝাতে whose।", [["I know a girl whose father is a judge.", "আমি একটা মেয়েকে চিনি যার বাবা বিচারক।"]]),
      point("You can leave out who, which or that when another subject follows it.", "পরে আরেকটা subject থাকলে who, which, that বাদ দেওয়া যায়।", [["The book (that) I bought is boring.", "যে বইটা কিনেছি সেটা একঘেয়ে।"]]),
      point("Do not repeat the thing with it or him.", "একই জিনিস আবার it বা him দিয়ে বলবেন না।", []),
    ],
    slips: [
      slip("The film that I saw it was good.", "The film that I saw was good.", "That already means the film, so drop it.", "That মানেই film, তাই it বাদ।", "The film I saw was good."),
      slip("People which smoke get ill.", "People who smoke get ill.", "People take who.", "মানুষের সাথে who।", "People that smoke get ill."),
    ],
    worked: ["Join: This is the school. I studied there.", "This is the school where I studied.", [
      ["There is a place: the school.", "There মানে জায়গা: school।"],
      ["For a place use where.", "জায়গায় where।"],
      ["Where takes the place of there, so there goes.", "Where বসলে there বাদ যায়।"],
    ]],
    practice: `
The woman ___ called you is my boss. | who / which / where | A woman is a person. | মানুষ, তাই who।
This is the town ___ I was born. | where / which / who | A town is a place, and I was born there. | জায়গা, সেখানে জন্ম।
A dictionary is a book ___ explains words. | that / who / where | A book is a thing. | জিনিস, তাই that বা which।
I have a friend ___ brother plays for the national team. | whose / who / that | The brother of my friend: whose. | বন্ধুর ভাই, তাই whose।
In which sentence can you leave out "that"? | The bag that I bought was cheap. / The bag that was cheap is mine. / The dog that barked is ours. | After "that" comes a new subject, I. | "That"-এর পরে নতুন subject আছে: I।
The people ___ live here are very friendly. | who / which / whose | People take who. | মানুষের সাথে who।
Students ___ (own) first language is not English need more time. | =whose | The language belongs to the students. | ভাষাটা student-দের, তাই whose।
* The phone that I lost it was new. | =The phone that I lost was new;The phone I lost was new. | Drop it. | It বাদ দিন।
* I met a man which speaks six languages. | =I met a man who speaks six languages;I met a man that speaks six languages. | A man takes who. | মানুষের সাথে who।
* The house where I live in it is old. | =The house where I live is old;The house I live in is old;The house that I live in is old. | Where already has the place in it. | Where-এর মধ্যেই জায়গাটা আছে।`,
    use: t("Define things in Part 1 and Part 2: It is a place where..., He is someone who...", "Part 1 আর 2-তে এভাবে বোঝান: It is a place where..., He is someone who..."),
  }),
  grammar(32, {
    why: t("Here one comma changes the meaning. Used well, it makes writing richer.", "এখানে একটা comma অর্থ বদলে দেয়। ঠিকভাবে লিখলে লেখা সমৃদ্ধ হয়।"),
    points: [
      point("A non-defining clause adds extra information about something we already know. It stands between commas.", "যেটা চিনি, সেটা নিয়ে বাড়তি তথ্য দেয়। দুই পাশে comma থাকে।", [["My mother, who is sixty, still works.", "আমার মা, যার বয়স ষাট, এখনও কাজ করেন।"]]),
      point("Use who, which, where or whose. Never use that here, and never leave the word out.", "Who, which, where, whose বসে। এখানে that কখনও না, আর শব্দটা বাদও যায় না।", []),
      point("Which can also mean the whole sentence before it.", "Which দিয়ে আগের পুরো কথাটাও বোঝানো যায়।", [["He passed the test, which surprised everybody.", "সে পাস করেছে, যা সবাইকে অবাক করেছে।"]]),
    ],
    slips: [
      slip("Dhaka, that is the capital, is crowded.", "Dhaka, which is the capital, is crowded.", "No that after a comma.", "Comma-র পরে that হয় না।"),
      slip("My father who is a doctor works at night.", "My father, who is a doctor, works at night.", "You have one father, so this is extra: add commas.", "বাবা একজনই, তাই এটা বাড়তি তথ্য: comma দিন।"),
    ],
    worked: ["Add \"It was built in 1965\" to: The library is being repaired.", "The library, which was built in 1965, is being repaired.", [
      ["We know which library, so the year is extra.", "কোন library তা জানি, তাই সালটা বাড়তি।"],
      ["A thing takes which, after a comma.", "জিনিস, তাই comma-র পরে which।"],
      ["Close it with a second comma.", "শেষে আরেকটা comma দিন।"],
    ]],
    practice: `
The Padma Bridge, ___ opened in 2022, is over six kilometres long. | which / that / where | It is a thing, and there is a comma. | জিনিস, আর আগে comma আছে।
My best friend, ___ lives in Bogura, is getting married. | who / that / which | It is a person, and there is a comma. | মানুষ, আর আগে comma আছে।
We went to Sajek, ___ we stayed for three days. | where / which / that | We stayed there. | সেখানে ছিলাম, তাই where।
She didn't say thank you, ___ was rude. | which / that / what | Which means the whole idea before it. | Which মানে আগের পুরো কথাটা।
Which sentence means that he has only one brother? | His brother, who is a cook, is funny. / His brother who is a cook is funny. / His brother that is a cook is funny. | With commas the information is extra. | Comma থাকলে তথ্যটা বাড়তি, ভাই একজনই।
Mr Rahman, ___ son studies with me, is our neighbour. | whose / who / which | The son of Mr Rahman. | Mr Rahman-এর ছেলে, তাই whose।
The exam, ___ takes three hours, costs a lot. | =which | It is a thing, with commas. | জিনিস, দুই পাশে comma।
* My uncle, that lives in Dubai, sent me a gift. | =My uncle, who lives in Dubai, sent me a gift. | No that after a comma. | Comma-র পরে that হয় না।
* It rained all week, that spoiled our holiday. | =It rained all week, which spoiled our holiday. | Which means the whole idea before it. | আগের পুরো কথা বোঝাতে which।
* Cox's Bazar, which I went there last year, is beautiful. | =Cox's Bazar, where I went last year, is beautiful;Cox's Bazar, which I went to last year, is beautiful. | Where already means there. | Where মানেই there।`,
    use: t("One such clause in each task is enough. Too many make your writing heavy.", "প্রতি task-এ এমন একটা clause-ই যথেষ্ট। বেশি হলে লেখা ভারী লাগে।"),
  }),
  grammar(33, {
    why: t("You rarely know for sure. Might, could and must let you say how sure you are.", "সবসময় নিশ্চিত হওয়া যায় না। কতটা নিশ্চিত তা বলতে might, could, must।"),
    points: [
      point("How sure are you?", "আপনি কতটা নিশ্চিত?", [], {
        table: { head: ["Word", "How sure", "Example"], rows: [["must", "almost sure: yes", "He must be tired."], ["may, might, could", "perhaps", "She might be at work."], ["can't", "almost sure: no", "It can't be true."]] },
      }),
      point("For the past add have + participle.", "অতীতের কথায় have + participle।", [["He must have missed the bus.", "সে নিশ্চয়ই বাস ধরতে পারেনি।"]]),
      point("For advice use should or ought to. Had better is a warning. Should have means that it did not happen.", "পরামর্শে should বা ought to। Had better মানে সতর্কতা। Should have মানে করা উচিত ছিল, করা হয়নি।", [["You should have told me.", "আমাকে বলা উচিত ছিল।"]]),
    ],
    slips: [
      slip("He maybe at home.", "He may be at home.", "May be is two words here: a modal and a verb.", "এখানে may be দুটো শব্দ।", "Maybe he is at home."),
      slip("You should told me.", "You should have told me.", "The past needs have + participle.", "অতীতে have + participle লাগে।"),
    ],
    worked: ["The lights are off. They ___ (be) at home.", "can't be", [
      ["The lights are off: is anybody there? Almost surely not.", "বাতি নেভানো: কেউ আছে? প্রায় নিশ্চিত, নেই।"],
      ["Almost sure and no: can't.", "প্রায় নিশ্চিত, উত্তর না: can't।"],
      ["It is now, so can't be.", "এখনকার কথা, তাই can't be।"],
    ]],
    practice: `
She has worked all day without a break. She ___ be tired. | must / can't / should | You are almost sure. | প্রায় নিশ্চিত: হ্যাঁ।
Take an umbrella. It ___ rain later. | might / must / can't | Perhaps it will. | হতেও পারে।
That ___ be Rahim. He is in London this week. | can't / must / might | You are almost sure it is not. | প্রায় নিশ্চিত: না।
You ___ drive so fast. It is dangerous. | shouldn't / might not / needn't | It is advice. | এটা পরামর্শ।
He isn't answering. He may ___ his phone at home. | have left / leave / left | It is about the past. | অতীতের কথা, তাই have left।
I failed. I ___ have studied more. | should / must / may | You did not study, and you are sorry. | পড়েননি, এখন আফসোস।
We had ___ leave now, or we will miss the flight. | =better | Had better is a strong warning. | Had better মানে না করলে বিপদ।
* She must to be rich. | =She must be rich. | No to after must. | Must-এর পরে to হয় না।
* They might went home early. | =They might have gone home early. | The past needs have + participle. | অতীতে have + participle।
* It maybe a good idea. | =It may be a good idea. | May be is two words here. | এখানে may be দুটো শব্দ।`,
    use: t("In Part 3, say how sure you are: It might be because..., People could be worried about...", "Part 3-এ কতটা নিশ্চিত তা বলুন: It might be because..., People could be worried about..."),
  }),
  grammar(34, {
    why: t("In Reading and Listening, people say, claim, deny and admit things. These verbs carry the answer.", "Reading আর Listening-এ মানুষ বলে, দাবি করে, অস্বীকার করে। এই verb-এই উত্তর থাকে।"),
    points: [
      point("When you report, the tense often goes one step back: is becomes was, will becomes would.", "অন্যের কথা জানাতে tense এক ধাপ পেছায়: is হয় was, will হয় would।", [["\"I am tired.\" He said (that) he was tired.", "সে বলল যে সে ক্লান্ত।"]]),
      point("Words for time and place change too: today becomes that day, here becomes there.", "সময় আর জায়গার শব্দও বদলায়: today হয় that day, here হয় there।", []),
      point("Tell needs a person: tell me. Say does not: say that.", "Tell-এর পরে কাকে তা লাগে: tell me। Say-তে লাগে না: say that।", [["She told me that she was ill.", "সে আমাকে বলল যে সে অসুস্থ।"]]),
      point("Every reporting verb has its own pattern.", "প্রতিটা reporting verb-এর নিজের গঠন আছে।", [], {
        table: { head: ["Pattern", "Verbs"], rows: [["that + sentence", "say, claim, argue, believe, admit"], ["person + to", "advise, ask, tell, warn, encourage"], ["-ing", "suggest, deny, recommend"]] },
      }),
    ],
    slips: [
      slip("He said me that he was busy.", "He told me that he was busy.", "Say takes no person straight after it.", "Say-র পরেই ব্যক্তি বসে না।", "He said that he was busy."),
      slip("She suggested me to rest.", "She suggested that I rest.", "Suggest takes no person + to.", "Suggest-এর পরে ব্যক্তি + to হয় না।", "She suggested that I should rest."),
    ],
    worked: ["\"I will call you tomorrow.\" She said she ___ the next day.", "would call me", [
      ["Will goes one step back: would.", "Will এক ধাপ পেছায়: would।"],
      ["You becomes me, because she spoke to me.", "You হয় me, কারণ সে আমাকে বলেছে।"],
      ["Tomorrow becomes the next day.", "Tomorrow হয় the next day।"],
    ]],
    practice: `
He ___ me that the shop was closed. | told / said / spoke | Tell takes a person. | Tell-এর পরে ব্যক্তি বসে।
"I like the city." She said that she ___ the city. | liked / likes / would like | The tense goes one step back. | Tense এক ধাপ পেছায়।
The doctor advised him ___ more water. | to drink / drinking / drink | Advise + person + to. | Advise + ব্যক্তি + to।
He denied ___ the money. | taking / to take / take | Deny takes -ing. | Deny-এর পরে -ing।
"We will win." They said that they ___ win. | would / will / can | Will becomes would. | Will হয় would।
The writer ___ that cities are good for the planet. | argues / tells / asks | Argue takes that. Tell needs a person. | Argue-এর পরে that। Tell-এ ব্যক্তি লাগে।
She asked me where I ___ (live). | =lived | The tense goes one step back. | Tense এক ধাপ পেছায়।
* He said me to wait. | =He told me to wait;He asked me to wait. | Use tell or ask with a person + to. | ব্যক্তি + to থাকলে tell বা ask।
* She asked me what was my name. | =She asked me what my name was. | After what comes the normal order. | What-এর পরে সাধারণ ক্রম।
* They suggested to go by boat. | =They suggested going by boat. | Suggest takes -ing. | Suggest-এর পরে -ing।`,
    use: t("In Yes, No, Not Given, look for the reporting verb: does the writer claim it, or only report what others say?", "Yes, No, Not Given-এ reporting verb দেখুন: লেখক নিজে দাবি করছেন, নাকি অন্যের কথা বলছেন?"),
  }),
  grammar(35, {
    why: t("Linking words show how ideas join. Each has its own place and its own punctuation.", "কোন কথার সাথে কোন কথার কী সম্পর্ক তা দেখায়। প্রতিটার জায়গা আর যতিচিহ্ন আলাদা।"),
    points: [
      point("However, therefore, moreover and for example start a new sentence and take a comma.", "However, therefore, moreover, for example নতুন sentence শুরু করে, পরে comma।", [["The plan is cheap. However, it is slow.", "Plan-টা সস্তা। তবে ধীর।"]]),
      point("But, so, and join two parts inside one sentence.", "But, so, and একই sentence-এর দুই অংশ জোড়ে।", [["The plan is cheap, but it is slow.", "Plan-টা সস্তা, কিন্তু ধীর।"]]),
      point("Choose by meaning.", "অর্থ দেখে বাছুন।", [], {
        table: { head: ["Meaning", "Linking words"], rows: [["add", "also, moreover, in addition"], ["contrast", "however, on the other hand"], ["result", "therefore, as a result"], ["example", "for example, such as"]] },
      }),
      point("Such as comes inside a sentence and before nouns. For example can start one.", "Such as বসে sentence-এর ভেতরে, noun-এর আগে। For example দিয়ে sentence শুরু করা যায়।", []),
    ],
    slips: [
      slip("I was ill, however, I went to work.", "I was ill. However, I went to work.", "However cannot join two sentences with commas.", "However comma দিয়ে দুটো sentence জুড়তে পারে না।", "I was ill, but I went to work.", "I was ill; however, I went to work."),
      slip("I like fruits such as: mango, banana.", "I like fruit such as mangoes and bananas.", "Such as takes no colon, and the last thing takes and.", "Such as-এর পরে colon হয় না, শেষেরটার আগে and।", "I like fruits such as mangoes and bananas."),
    ],
    worked: ["The bus is slow. ___, many people still use it.", "However", [
      ["Slow, but many use it: a contrast.", "ধীর, তবু অনেকে চড়ে: উল্টো কথা।"],
      ["A new sentence begins here.", "এখানে নতুন sentence শুরু।"],
      ["Contrast + new sentence: However.", "উল্টো কথা + নতুন sentence: However।"],
    ]],
    practice: `
The flat is small. ___, it is very bright. | However / Therefore / For example | It goes the other way. | উল্টো কথা।
He broke the rules. ___, he lost his place in the team. | As a result / However / In addition | It is the result. | এটা ফল।
Some jobs, ___ nursing, need a lot of patience. | such as / for example of / as such | Such as goes before a noun inside the sentence. | Sentence-এর ভেতরে noun-এর আগে such as।
The course is cheap. ___, it is easy to follow. | Moreover / However / As a result | It adds another good point. | আরেকটা ভালো দিক যোগ করছে।
Which one is correct? | It was late. Therefore, we left. / It was late, therefore, we left. / It was late therefore. We left. | Therefore starts a new sentence. | Therefore নতুন sentence শুরু করে।
Living in a city is exciting. ___ the other hand, it is expensive. | =On | The phrase is on the other hand. | কথাটা on the other hand।
I love the sea, ___ my brother prefers the hills. | but / however / therefore | Inside one sentence use but. | একই sentence-এ but।
* He is rich, therefore he is not happy. | =He is rich. However, he is not happy;He is rich, but he is not happy. | It is a contrast, not a result. | এটা উল্টো কথা, ফল নয়।
* In the other hand, cars are faster. | =On the other hand, cars are faster. | It is on, not in. | In নয়, on।
* Many animals as like tigers are in danger. | =Many animals such as tigers are in danger;Many animals, such as tigers, are in danger;Many animals like tigers are in danger. | An example inside a sentence takes such as. | Sentence-এর ভেতরে উদাহরণ দিতে such as।`,
    use: t("Three or four linking words in an essay are enough. One at the start of every sentence sounds like a robot.", "এক essay-তে তিন-চারটা linking word-ই যথেষ্ট। প্রতি sentence-এর শুরুতে দিলে যান্ত্রিক শোনায়।"),
  }),
  grammar(36, {
    why: t("Polite questions sound natural, and the order inside them is often wrong.", "ভদ্র প্রশ্ন স্বাভাবিক শোনায়, তবে ভেতরের ক্রমে প্রায়ই ভুল হয়।"),
    points: [
      point("After Could you tell me, I wonder, I don't know, use the normal order: subject, then verb. No do.", "Could you tell me, I wonder, I don't know-এর পরে সাধারণ ক্রম: subject, তারপর verb। Do লাগে না।", [
        ["Where is the station? Could you tell me where the station is?", "Station কোথায়? বলতে পারেন station-টা কোথায়?"],
      ]),
      point("For a yes-or-no question use if or whether.", "হ্যাঁ-না প্রশ্নে if বা whether।", [["Do you know if the bank is open?", "জানেন, ব্যাংক খোলা কিনা?"]]),
      point("A question tag turns it round: a positive sentence takes a negative tag, and a negative sentence takes a positive one.", "Question tag উল্টো হয়: হ্যাঁ-sentence-এ না-tag, না-sentence-এ হ্যাঁ-tag।", [
        ["It is cold, isn't it?", "ঠান্ডা, তাই না?"],
        ["You don't smoke, do you?", "আপনি তো smoke করেন না, তাই না?"],
      ]),
    ],
    slips: [
      slip("Can you tell me where is the bank?", "Can you tell me where the bank is?", "Inside the question, the subject comes first.", "ভেতরের অংশে subject আগে।"),
      slip("You are from Khulna, isn't it?", "You are from Khulna, aren't you?", "The tag repeats the subject and the verb.", "Tag-এ একই subject আর verb আসে।"),
    ],
    worked: ["Make it polite: What does this word mean? Do you know...", "Do you know what this word means?", [
      ["Keep what.", "What থাকবে।"],
      ["Drop does, and use the normal order: this word means.", "Does বাদ, সাধারণ ক্রম: this word means।"],
      ["The -s goes back to the verb: means.", "-s আবার verb-এ ফিরে আসে: means।"],
    ]],
    practice: `
Could you tell me what time ___? | it is / is it / does it | Inside the question use the normal order. | ভেতরে সাধারণ ক্রম: it is।
I don't know where ___. | she lives / does she live / she live | No do inside. | ভেতরে do লাগে না।
Do you know ___ the museum is open today? | if / that / what | It is a yes-or-no question. | হ্যাঁ-না প্রশ্ন, তাই if।
You like tea, ___ you? | don't / do / aren't | A positive sentence takes a negative tag. | হ্যাঁ-sentence, তাই না-tag।
She can't swim, ___ she? | can / can't / does | A negative sentence takes a positive tag. | না-sentence, তাই হ্যাঁ-tag।
They went home, ___ they? | didn't / did / weren't | Went is past, so the tag has did. | Went অতীত, তাই tag-এ did।
I wonder ___ or not he will come. | =whether | Before "or not" use whether. | "Or not"-এর আগে whether।
* Do you know where is he? | =Do you know where he is? | Inside the question the subject comes first. | ভেতরে subject আগে।
* Could you tell me how much does it cost? | =Could you tell me how much it costs? | No does inside. | ভেতরে does লাগে না।
* It is hot, isn't? | =It is hot, isn't it? | The tag needs its subject. | Tag-এ subject লাগবে।`,
    use: t("If you do not understand in Speaking, ask politely: Could you tell me what that word means?", "Speaking-এ না বুঝলে ভদ্রভাবে জিজ্ঞেস করুন: Could you tell me what that word means?"),
  }),
];
