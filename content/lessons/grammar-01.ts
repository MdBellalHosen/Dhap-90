import { grammar, point, slip, t } from "./format";

/* Week 1: A1 */

export const GRAMMAR_01 = [
  grammar(1, {
    why: t("In English the order of the words carries the meaning. Get it right, and even simple words make a clear sentence.", "English-এ শব্দের ক্রমই অর্থ বহন করে। ক্রম ঠিক থাকলে সহজ শব্দেও পরিষ্কার sentence হয়।"),
    points: [
      point("Bangla puts the verb last: ami bhat khai. English puts it in the middle: who, does what, to what.", "বাংলায় verb শেষে: আমি ভাত খাই। English-এ verb মাঝে: কে, কী করে, কাকে বা কী।", [
        ["I eat rice.", "আমি ভাত খাই।"],
        ["My sister reads books.", "আমার বোন বই পড়ে।"],
      ]),
      point("The first part is the subject, the action is the verb, and the last part is the object.", "প্রথম অংশ subject (যে করে), কাজটা verb, শেষ অংশ object (যার ওপর কাজ)।", [], {
        table: { head: ["Subject", "Verb", "Object"], rows: [["I", "drink", "tea"], ["Karim", "plays", "football"], ["They", "speak", "Bangla"]] },
      }),
      point("Place and time go at the end, place first and then time.", "জায়গা আর সময় শেষে বসে, আগে জায়গা, পরে সময়।", [["We play cricket in the park on Fridays.", "আমরা শুক্রবারে পার্কে ক্রিকেট খেলি।"]]),
      point("An English sentence always needs a subject, even where Bangla leaves it out.", "বাংলায় subject বাদ দেওয়া যায়, English-এ যায় না।", [["It is raining.", "বৃষ্টি হচ্ছে।"]]),
    ],
    slips: [
      slip("I rice eat.", "I eat rice.", "The verb comes before the object.", "Verb আগে, object পরে।"),
      slip("Is very hot today.", "It is very hot today.", "English needs a subject: it.", "English-এ subject লাগবেই: it।"),
    ],
    worked: ["Put these words in order: on Sundays / football / my brother / plays", "My brother plays football on Sundays.", [
      ["Who? My brother. That is the subject, so it goes first.", "কে? My brother। এটা subject, তাই আগে।"],
      ["Does what? plays. The verb is second.", "কী করে? plays। Verb দ্বিতীয়।"],
      ["Plays what? football. Then the time, on Sundays, at the end.", "কী খেলে? football। তারপর শেষে সময়: on Sundays।"],
    ]],
    practice: `
Which sentence is right? | I drink tea. / I tea drink. / Drink I tea. | Subject, verb, object. | ক্রমটা হলো subject, verb, object।
In "Rina cooks dinner", the verb is | cooks / Rina / dinner | The verb is the action. | কাজটাই verb।
In "My father drives a bus", the object is | a bus / My father / drives | He drives what? A bus. | কী চালান? A bus।
Which sentence is right? | We watch TV in the evening. / We in the evening watch TV. / In the evening TV we watch. | Time goes at the end. | সময় শেষে বসে।
___ is my birthday today. | It / There / - | English needs a subject. | English-এ subject লাগবেই।
* I English speak. | =I speak English. | The verb comes before the object. | Verb আগে, object পরে।
* My mother the house cleans. | =My mother cleans the house. | Who, does what, to what: my mother, cleans, the house. | কে, কী করে, কী: my mother, cleans, the house।
* Is cold today. | =It is cold today. | The subject "it" is missing. | Subject "it" নেই।
* They every day to school go. | =They go to school every day. | Verb, then place, then time. | আগে verb, তারপর জায়গা, শেষে সময়।
* I at home rice eat. | =I eat rice at home. | The place comes after the object. | জায়গা object-এর পরে।`,
    use: t("In Writing, check every sentence with one question: who does what? If you cannot answer, the order is wrong.", "Writing-এ প্রতিটা sentence-কে জিজ্ঞেস করুন: কে কী করে? উত্তর না পেলে ক্রম ভুল।"),
  }),
  grammar(2, {
    why: t("Bangla says \"ami chhatro\" with no verb. English always needs one: I am a student.", "বাংলায় \"আমি ছাত্র\" বলতে verb লাগে না। English-এ লাগবেই: I am a student।"),
    points: [
      point("Use am with I, is with one person or thing, and are with you and with more than one.", "I-এর সাথে am, একজন বা একটার সাথে is, you আর একাধিকের সাথে are।", [], {
        table: { head: ["Subject", "be", "Short form"], rows: [["I", "am", "I'm"], ["he, she, it", "is", "he's, she's, it's"], ["you, we, they", "are", "you're, we're, they're"]] },
      }),
      point("Use be for who, what, where and how someone is.", "কেউ কে, কী, কোথায় বা কেমন তা বলতে be।", [
        ["I am from Dhaka.", "আমি ঢাকার।"],
        ["The rooms are small.", "ঘরগুলো ছোট।"],
      ]),
      point("For a negative add not. For a question put be first.", "না বলতে not যোগ করুন। প্রশ্নে be আগে আসে।", [
        ["She is not at home.", "সে বাসায় নেই।"],
        ["Are you ready?", "আপনি কি তৈরি?"],
      ]),
    ],
    slips: [
      slip("He a doctor.", "He is a doctor.", "A sentence without a verb is not complete.", "Verb ছাড়া sentence পূর্ণ হয় না।"),
      slip("I am agree with you.", "I agree with you.", "Agree is already a verb, so it does not need am.", "Agree নিজেই verb, তাই am লাগে না।"),
    ],
    worked: ["My parents ___ teachers.", "are", [
      ["Who is the subject? My parents.", "Subject কে? My parents।"],
      ["One or more? Two people, the same as \"they\".", "একজন না একাধিক? দুজন, অর্থাৎ \"they\"।"],
      ["They goes with are.", "They-র সাথে are।"],
    ]],
    practice: `
I ___ a student. | am / is / are | I always takes am. | I-এর সাথে সবসময় am।
My house ___ near the river. | is / are / am | One house: is. | একটা বাড়ি: is।
The children ___ in the garden. | are / is / am | Children is plural. | Children বহুবচন।
___ you tired? | Are / Is / Am | You takes are. | You-র সাথে are।
My brother and I ___ at home. | are / am / is | My brother and I means we. | My brother and I মানে we।
It ___ (not) expensive. | =is not;isn't | It takes is, and not comes after it. | It-এর সাথে is, তারপর not।
* She happy. | =She is happy. | There is no verb. | Verb নেই।
* We is late. | =We are late. | We takes are. | We-র সাথে are।
* I am agree. | =I agree. | Agree is a verb already. | Agree নিজেই verb।
* You are a teacher? | =Are you a teacher? | In a question be comes first. | প্রশ্নে be আগে আসে।`,
    use: t("You need be in the first minute of Speaking: My name is ..., I am from ..., It is a small town.", "Speaking-এর প্রথম মিনিটেই be লাগে: My name is ..., I am from ..., It is a small town।"),
  }),
  grammar(3, {
    why: t("Bangla \"she\" can be a man or a woman. In English he and she are different, and mixing them up confuses the listener.", "বাংলায় \"সে\" ছেলে মেয়ে দুটোই। English-এ he আর she আলাদা, গুলিয়ে ফেললে শ্রোতা বিভ্রান্ত হন।"),
    points: [
      point("A pronoun stands in place of a name. It changes with its job in the sentence.", "Pronoun নামের বদলে বসে। Sentence-এ কাজ বদলালে রূপও বদলায়।", [], {
        table: {
          head: ["Does the action", "Receives the action", "Before a noun", "Alone"],
          rows: [["I", "me", "my", "mine"], ["you", "you", "your", "yours"], ["he", "him", "his", "his"], ["she", "her", "her", "hers"], ["it", "it", "its", "-"], ["we", "us", "our", "ours"], ["they", "them", "their", "theirs"]],
        },
      }),
      point("He is for a man or boy, she is for a woman or girl, and it is for a thing or an idea.", "ছেলে হলে he, মেয়ে হলে she, জিনিস বা ভাবনা হলে it।", [
        ["My sister is a nurse. She works at night.", "আমার বোন nurse। সে রাতে কাজ করে।"],
        ["I like him, but he does not know me.", "আমি তাকে পছন্দ করি, কিন্তু সে আমাকে চেনে না।"],
      ]),
      point("My, your, his go before a noun. Mine, yours, hers stand alone.", "My, your, his বসে noun-এর আগে। Mine, yours, hers একা বসে।", [["This is my pen. That one is yours.", "এটা আমার কলম। ওটা তোমার।"]]),
      point("Its means \"belonging to it\". It's means \"it is\".", "Its মানে \"এর\"। It's মানে \"it is\"।", [["The cat drinks its milk. It's hungry.", "বিড়ালটা তার দুধ খায়। ওটার খিদে পেয়েছে।"]]),
    ],
    slips: [
      slip("My mother is ill. He is in hospital.", "My mother is ill. She is in hospital.", "For a woman use she.", "মেয়েদের জন্য she।"),
      slip("This book is my.", "This book is mine.", "With no noun after it, use mine.", "পরে noun না থাকলে mine।"),
    ],
    worked: ["I know that man. ___ is my uncle.", "He", [
      ["Who are we talking about? That man, so he, him or his.", "কার কথা? That man, তাই he, him বা his।"],
      ["He does the action here: ___ is my uncle.", "এখানে সে-ই কাজের কর্তা: ___ is my uncle।"],
      ["The form that does the action is he.", "যে কাজ করে তার রূপ he।"],
    ]],
    practice: `
My aunt is a lawyer. ___ works in Chattogram. | She / He / Her | An aunt is a woman. | Aunt মানে মহিলা।
Please help ___. | me / I / my | I receive the help, so me. | সাহায্যটা আমি পাই, তাই me।
We love ___ village. | our / us / we | Our goes before the noun. | Noun-এর আগে our।
Is this bag ___? | yours / your / you | No noun follows, so yours. | পরে noun নেই, তাই yours।
The dog hurt ___ leg. | its / it's / it | Its shows belonging. | মালিকানা বোঝাতে its।
Rafi is my friend. I see ___ every day. | him / he / his | Rafi receives the action. | কাজটা Rafi-র ওপর, তাই him।
Mr and Mrs Roy live here. This is ___ (they) car. | =their | Their goes before a noun. | Noun-এর আগে their।
* My sister likes his job. | =My sister likes her job. | For a sister use her. | বোনের জন্য her।
* Me and him are friends. | =He and I are friends.;I and he are friends. | They do the action, so he and I. | কাজ তারাই করে, তাই he আর I।
* Its raining. | =It's raining.;It is raining. | Here you mean it is. | এখানে অর্থ it is।`,
    use: t("In Speaking Part 1 you talk about your family. Before you say he or she, picture the person.", "Speaking Part 1-এ পরিবারের কথা বলতে হয়। He বা she বলার আগে মানুষটাকে মনে মনে দেখুন।"),
  }),
  grammar(4, {
    why: t("In Bangla \"duita boi\" stays boi. In English the noun changes too: two books. A missing s costs marks in Listening, Reading and Writing.", "বাংলায় \"দুইটা বই\", বই বদলায় না। English-এ noun বদলায়: two books। একটা s বাদ পড়লে Listening, Reading, Writing সবখানে নম্বর যায়।"),
    points: [
      point("For more than one, add s to most nouns. Add es after s, sh, ch, x.", "একাধিক হলে বেশির ভাগ noun-এ s। শেষে s, sh, ch, x থাকলে es।", [["one box, three boxes", "একটা বাক্স, তিনটা বাক্স"], ["one bus, two buses", "একটা bus, দুটো bus"]]),
      point("After a consonant, y becomes ies. After a vowel it only takes s.", "Consonant-এর পরে y হলে ies। Vowel-এর পরে y হলে শুধু s।", [["a city, many cities", "একটা শহর, অনেক শহর"], ["a day, seven days", "এক দিন, সাত দিন"]]),
      point("Some common nouns change completely.", "কিছু পরিচিত noun পুরো বদলে যায়।", [], {
        table: { head: ["One", "More"], rows: [["man, woman", "men, women"], ["child", "children"], ["person", "people"], ["foot, tooth", "feet, teeth"], ["life, knife", "lives, knives"]] },
      }),
      point("Some nouns have no plural: information, advice, furniture, homework, money.", "কিছু noun-এর plural হয় না: information, advice, furniture, homework, money।", [["She gave me some good advice.", "সে আমাকে ভালো পরামর্শ দিয়েছে।"]]),
    ],
    slips: [
      slip("I have two brother.", "I have two brothers.", "After two the noun needs s.", "Two-এর পরে noun-এ s লাগে।"),
      slip("I need some informations.", "I need some information.", "Information has no plural.", "Information-এর plural নেই।"),
    ],
    worked: ["There are five ___ (woman) in my family.", "women", [
      ["Five means more than one, so we need the plural.", "Five মানে একাধিক, তাই plural লাগবে।"],
      ["Woman does not take s.", "Woman-এ s বসে না।"],
      ["Its plural is women.", "এর plural women।"],
    ]],
    practice: `
I have three ___. | sisters / sister / sisteres | Three needs a plural. | Three-এর পরে plural।
There are two ___ on the table. | boxes / boxs / box | After x add es. | x-এর পরে es।
Many ___ have a river. | cities / citys / city | Consonant + y becomes ies. | Consonant + y হলে ies।
The ___ are playing outside. | children / childs / childrens | Children is already plural. | Children নিজেই plural।
She gave me some ___. | advice / advices / an advice | Advice has no plural. | Advice-এর plural নেই।
Brush your ___ (tooth) twice a day. | =teeth | Tooth becomes teeth. | Tooth থেকে teeth।
Ten ___ (person) live in this house. | =people | Person becomes people. | Person থেকে people।
* My father has four cow. | =My father has four cows. | Four needs a plural. | Four-এর পরে plural।
* We bought new furnitures. | =We bought new furniture. | Furniture has no plural. | Furniture-এর plural নেই।
* Two womans are waiting. | =Two women are waiting. | The plural of woman is women. | Woman-এর plural women।`,
    use: t("In Listening, write exactly what you hear. If the answer is \"tickets\", then \"ticket\" is wrong.", "Listening-এ যা শুনবেন ঠিক তা-ই লিখবেন। উত্তর \"tickets\" হলে \"ticket\" ভুল।"),
  }),
  grammar(5, {
    why: t("Bangla has no a or the, so this is the most common mistake of Bangla speakers. Three simple rules fix most of it.", "বাংলায় a বা the নেই, তাই বাংলাভাষীদের সবচেয়ে বেশি ভুল এখানেই। তিনটা সহজ নিয়মে বেশির ভাগ ঠিক হয়।"),
    points: [
      point("Use a or an for one thing that the listener does not know yet. Use an before a vowel sound.", "শ্রোতা যেটা এখনও চেনেন না, এমন একটা জিনিসের আগে a বা an। Vowel-এর মতো উচ্চারণ হলে an।", [
        ["I bought a book and an umbrella.", "আমি একটা বই আর একটা ছাতা কিনেছি।"],
        ["He waited for an hour at a university.", "সে একটা বিশ্ববিদ্যালয়ে এক ঘণ্টা অপেক্ষা করেছে।"],
      ]),
      point("Use the when both of you know which one.", "কোনটা তা দুজনেই জানলে the।", [["I bought a book. The book was cheap.", "একটা বই কিনেছি। বইটা সস্তা ছিল।"], ["Please close the door.", "দরজাটা বন্ধ করুন।"]]),
      point("Use the for things of which there is only one: the sun, the sky, the capital.", "যা পৃথিবীতে একটাই, তার আগে the: the sun, the sky, the capital।"),
      point("A job needs a or an. Names of people, most countries and languages need nothing.", "পেশার আগে a বা an। মানুষের নাম, বেশির ভাগ দেশ আর ভাষার আগে কিছু নয়।", [["My father is a farmer. He lives in Bangladesh.", "আমার বাবা কৃষক। তিনি বাংলাদেশে থাকেন।"]]),
    ],
    slips: [
      slip("She is teacher.", "She is a teacher.", "One job, so a teacher.", "একটা পেশা, তাই a teacher।"),
      slip("I live in the Bangladesh.", "I live in Bangladesh.", "Most countries take no article.", "বেশির ভাগ দেশের আগে article নেই।"),
    ],
    worked: ["There is ___ old man at the door. ___ man wants to see you.", "an, The", [
      ["The listener does not know him yet, so a or an.", "শ্রোতা এখনও তাঁকে চেনেন না, তাই a বা an।"],
      ["Old begins with a vowel sound: an old man.", "Old-এর শুরু vowel-এর মতো: an old man।"],
      ["Now we both know which man: the man.", "এখন দুজনেই জানি কোন মানুষ: the man।"],
    ]],
    practice: `
My brother is ___ engineer. | an / a / the | Engineer begins with a vowel sound. | Engineer-এর শুরু vowel-এর মতো।
I saw ___ dog in the street. ___ dog was brown. | a, The / the, A / a, A | New first, then known. | প্রথমে অচেনা, পরে চেনা।
___ moon is very bright tonight. | The / A / - | There is only one moon. | চাঁদ একটাই।
She studies at ___ university. | a / an / - | It sounds like "yoo", so a. | উচ্চারণ "ইউ", তাই a।
We speak ___ Bangla at home. | - / the / a | Languages take no article. | ভাষার আগে article নেই।
It takes ___ hour by bus. | =an | The h is silent, so an. | h উচ্চারণ হয় না, তাই an।
* He is honest man. | =He is an honest man. | The h in honest is silent. | Honest-এর h উচ্চারণ হয় না।
* My mother is nurse. | =My mother is a nurse. | A job needs a. | পেশার আগে a।
* Sun is hot. | =The sun is hot. | There is only one sun. | সূর্য একটাই।
* I want to go to the Japan. | =I want to go to Japan. | Most countries take no article. | বেশির ভাগ দেশের আগে article নেই।`,
    use: t("After you write an essay, look at every noun once and ask: one, known, or general? You will meet the full rule in week 4.", "Essay লেখার পর প্রতিটা noun একবার দেখুন: একটা, চেনা, নাকি সাধারণভাবে? পুরো নিয়ম সপ্তাহ ৪-এ।"),
  }),
  grammar(6, {
    why: t("You use the present simple for facts and habits. Most of Speaking Part 1 is in this tense.", "তথ্য আর অভ্যাসের জন্য present simple। Speaking Part 1-এর বেশির ভাগই এই tense-এ।"),
    points: [
      point("Use it for what is always true and for what you do again and again.", "যা সবসময় সত্যি আর যা বারবার করেন, তার জন্য।", [["Water boils at 100 degrees.", "পানি ১০০ ডিগ্রিতে ফোটে।"], ["I get up at six.", "আমি ছয়টায় উঠি।"]]),
      point("With he, she and it the verb takes s. This small s is worth a lot of marks.", "He, she, it-এর সাথে verb-এ s বসে। এই ছোট s-এর দাম অনেক।", [], {
        table: { head: ["I, you, we, they", "he, she, it"], rows: [["work", "works"], ["go, watch", "goes, watches"], ["study", "studies"], ["have", "has"]] },
      }),
      point("Words like always, usually, often, sometimes and never go before the verb, but after be.", "Always, usually, often, sometimes, never বসে verb-এর আগে, তবে be-র পরে।", [["She always walks to work.", "সে সবসময় হেঁটে কাজে যায়।"], ["He is never late.", "সে কখনো দেরি করে না।"]]),
    ],
    slips: [
      slip("My father work in a bank.", "My father works in a bank.", "My father is he, so the verb takes s.", "My father মানে he, তাই verb-এ s।"),
      slip("She go to school every day.", "She goes to school every day.", "Go becomes goes.", "Go থেকে goes।"),
    ],
    worked: ["My sister ___ (watch) the news every evening.", "watches", [
      ["Every evening shows a habit, so present simple.", "Every evening অভ্যাস বোঝায়, তাই present simple।"],
      ["My sister is she, so the verb needs s.", "My sister মানে she, তাই verb-এ s।"],
      ["Watch ends in ch, so add es: watches.", "Watch-এর শেষে ch, তাই es: watches।"],
    ]],
    practice: `
He ___ in Khulna. | lives / live / living | He takes s. | He হলে s।
My parents ___ early. | get up / gets up / getting up | Parents is they, so no s. | Parents মানে they, তাই s নেই।
The shop ___ at nine. | opens / open / opening | The shop is it. | The shop মানে it।
She ___ two children. | has / have / haves | Have becomes has. | Have থেকে has।
Which sentence is right? | I usually drink tea. / I drink usually tea. / Usually I am drink tea. | Usually goes before the verb. | Usually verb-এর আগে।
He is ___ late. | never / no / none | Never goes after be. | Never বসে be-র পরে।
Rina ___ (study) at night. | =studies | y becomes ies. | y হয় ies।
The bus ___ (go) to Gazipur. | =goes | Go becomes goes. | Go থেকে goes।
* My brother play cricket. | =My brother plays cricket. | My brother is he. | My brother মানে he।
* She often is busy. | =She is often busy. | Often goes after be. | Often বসে be-র পরে।`,
    use: t("Describe your day in five sentences, then do it again for your mother or father. The second time every verb needs s.", "পাঁচ sentence-এ নিজের দিনের কথা বলুন, তারপর মা বা বাবার দিনের কথা। দ্বিতীয়বার প্রতিটা verb-এ s লাগবে।"),
  }),
];
