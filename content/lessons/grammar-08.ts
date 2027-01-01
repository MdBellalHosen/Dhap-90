import { grammar, point, slip, t } from "./format";

/* Week 8: B2 */

export const GRAMMAR_08 = [
  grammar(43, {
    why: t("Every Task 1 with numbers needs this lesson. The same four patterns cover most graphs.", "সংখ্যার প্রতিটা Task 1-এ এই lesson লাগে। চারটা গঠনেই বেশিরভাগ graph হয়ে যায়।"),
    points: [
      point("You can say a change with a verb + adverb, or with an adjective + noun.", "পরিবর্তন বলা যায় verb + adverb দিয়ে, বা adjective + noun দিয়ে।", [
        ["Sales rose sharply. There was a sharp rise in sales.", "বিক্রি খাড়াভাবে বেড়েছে।"],
      ]),
      point("Small words carry the numbers.", "ছোট শব্দগুলোই সংখ্যা বহন করে।", [], {
        table: { head: ["Word", "Use", "Example"], rows: [["by", "the size of the change", "rose by 10%"], ["to", "the end", "rose to 50%"], ["from ... to", "start and end", "fell from 60 to 40"], ["at", "a point", "stood at 30%, peaked at 90"], ["of", "after a noun", "a rise of 10%"], ["in", "what changed", "a rise in prices"]] },
      }),
      point("A period in the past takes past simple. Since or until now takes present perfect. A future year takes is expected to.", "শেষ হওয়া সময়ে past simple। এখন পর্যন্ত হলে present perfect। ভবিষ্যতের সালে is expected to।", [["The figure is expected to reach 80% by 2040.", "২০৪০ নাগাদ এটা ৮০% হবে বলে ধরা হচ্ছে।"]]),
    ],
    slips: [
      slip("The price was increased sharply 10%.", "The price increased sharply, by 10%.", "Prices rise by themselves in a report, and the size takes by.", "Report-এ দাম নিজেই বাড়ে, আর কতটুকু তা by দিয়ে।", "The price increased sharply by 10%."),
      slip("There was an increase of sales.", "There was an increase in sales.", "What changed takes in.", "কী বাড়ল তা in দিয়ে।"),
    ],
    worked: ["The number of users: 2010: 20 million, 2020: 50 million. It rose ___ 30 million ___ 50 million.", "by, to", [
      ["30 is the size of the change: by.", "30 হলো কতটুকু বাড়ল: by।"],
      ["50 is where it ended: to.", "50 হলো কোথায় পৌঁছাল: to।"],
      ["It rose by 30 million to 50 million.", "তাই: rose by 30 million to 50 million।"],
    ]],
    practice: `
Oil prices fell ___ $80 to $50. The drop was $30. | from / by / at | Start and end: from ... to. | শুরু আর শেষ: from ... to।
Unemployment stood ___ 7% in 2015. | at / by / to | One point takes at. | একটা নির্দিষ্ট মানে at।
There was a slight drop ___ the number of visitors. | in / of / by | What changed takes in. | কী কমল তা in দিয়ে।
Profits saw a rise ___ 12%. | of / in / to | After a noun the size takes of. | Noun-এর পরে কতটুকু তা of দিয়ে।
The population grew ___ between 1990 and 2000. | steadily / steady / steadiness | Grew is a verb, so an adverb. | Grew verb, তাই adverb।
There was a ___ fall in exports. | dramatic / dramatically / drama | Fall is a noun here, so an adjective. | এখানে fall noun, তাই adjective।
By 2050 the figure is ___ (expect) to double. | =expected | Is expected to: a forecast. | ভবিষ্যতের অনুমান: is expected to।
* The number of cars raised from 5 to 9 million. | =The number of cars rose from 5 to 9 million;The number of cars increased from 5 to 9 million;The number of cars grew from 5 to 9 million. | Things rise. People raise things. | জিনিস নিজে rise করে। মানুষ কিছু raise করে।
* Sales reached at a peak in June. | =Sales reached a peak in June. | Reach takes no preposition. | Reach-এর পরে at হয় না।
* In 2001, the rate has fallen to 3%. | =In 2001, the rate fell to 3%. | 2001 is finished: past simple. | 2001 শেষ হওয়া সময়: past simple।`,
    use: t("Write the same change twice, once with a verb and once with a noun. That gives you variety at no cost.", "একই পরিবর্তন দুভাবে লিখুন: একবার verb দিয়ে, একবার noun দিয়ে। তাহলেই লেখায় বৈচিত্র্য আসে।"),
  }),
  grammar(44, {
    why: t("Simple comparisons only say more or less. These say how much more.", "সাধারণ তুলনা শুধু বলে বেশি না কম। এগুলো বলে কতটা বেশি।"),
    points: [
      point("How big is the difference? Much, far, considerably for a big one; slightly, a little for a small one. Never very.", "পার্থক্য কতটা? বড় হলে much, far, considerably; ছোট হলে slightly, a little। Very কখনও না।", [["Trains are far cheaper than planes.", "ট্রেন প্লেনের চেয়ে অনেক সস্তা।"]]),
      point("Times and fractions: twice as many as, three times as much as, half as large as.", "কত গুণ: twice as many as, three times as much as, half as large as।", [["Group A read twice as many books as Group B.", "Group A বই পড়েছে Group B-র দ্বিগুণ।"]]),
      point("The more ..., the more ... joins two changes.", "The more ..., the more ... দুটো পরিবর্তন জোড়ে।", [["The more you read, the faster you become.", "যত পড়বেন, তত দ্রুত হবেন।"]]),
      point("Compare like with like: that of, those of.", "একই রকম জিনিসের সাথে তুলনা করুন: that of, those of।", [["The population of Dhaka is larger than that of Khulna.", "Dhaka-র জনসংখ্যা Khulna-র জনসংখ্যার চেয়ে বেশি।"]]),
    ],
    slips: [
      slip("This one is very better.", "This one is much better.", "A comparative takes much, not very.", "তুলনার আগে much, very নয়।", "This one is far better."),
      slip("The climate of Bangladesh is hotter than Japan.", "The climate of Bangladesh is hotter than that of Japan.", "Compare climate with climate.", "Climate-এর তুলনা climate-এর সাথে।"),
    ],
    worked: ["Country A: 60 tonnes. Country B: 20 tonnes. A produced ___ as much as B.", "three times", [
      ["60 divided by 20 is 3.", "60 ভাগ 20 সমান 3।"],
      ["Three times as much as.", "তিন গুণ: three times as much as।"],
      ["Tonnes of something are an amount: much.", "পরিমাণ, তাই much।"],
    ]],
    practice: `
Living in London is ___ more expensive than living in Leeds. | far / very / so | A comparative takes far or much. | তুলনার আগে far বা much।
The more you practise, ___ you will feel. | the better / better / the best | The pattern is the more, the better. | গঠনটা the more, the better।
In 2020, sales were 40. In 2021, they were 80. Sales were ___ as high in 2021. | twice / double / two | Twice as ... as. | দ্বিগুণ: twice as ... as।
The price of gold is higher than ___ of silver. | that / those / it | Price is one thing: that of. | Price একটা, তাই that of।
The results of Group A were better than ___ of Group B. | those / that / them | Results is plural: those of. | Results বহুবচন, তাই those of।
The two figures were almost ___ same. | the / a / - | We say the same. | বলতে হয় the same।
Girls spent half as ___ time on games as boys. | =much | You cannot count time. | Time গোনা যায় না, তাই much।
* This road is more longer than that one. | =This road is longer than that one;This road is much longer than that one. | Use -er alone, or much longer. | শুধু longer, বা much longer।
* The roads of Dhaka are busier than Rajshahi. | =The roads of Dhaka are busier than those of Rajshahi. | Compare roads with roads. | রাস্তার তুলনা রাস্তার সাথে।
* The older he gets, the wise he becomes. | =The older he gets, the wiser he becomes. | Both parts take a comparative. | দুই অংশেই comparative।`,
    use: t("In every Task 1, write one sentence with twice as many as or half as many as, if the numbers allow it.", "সংখ্যা মিললে প্রতি Task 1-এ একটা twice as many as বা half as many as লিখুন।"),
  }),
  grammar(45, {
    why: t("Academic English packs information into long noun phrases. Reading is easier when you can find the head.", "Academic ইংরেজিতে লম্বা noun phrase-এ তথ্য ঠাসা থাকে। আসল শব্দটা চিনলে পড়া সহজ হয়।"),
    points: [
      point("Everything hangs on one noun, the head. Words before it describe it, words after it add details.", "সব কিছু একটা noun-এর সাথে ঝোলে, সেটা head। আগের শব্দ বর্ণনা দেয়, পরের শব্দ বিস্তারিত।", [
        ["the rapid growth of online shopping in Asia", "Asia-য় online কেনাকাটার দ্রুত বৃদ্ধি (head: growth)"],
      ]),
      point("Before the head: opinion, size, age, colour, origin, material, purpose.", "Head-এর আগের ক্রম: মত, আকার, বয়স, রং, উৎস, উপাদান, কাজ।", [["a beautiful old wooden fishing boat", "সুন্দর পুরনো কাঠের মাছ ধরার নৌকা"]]),
      point("A noun can describe a noun. The first one is normally singular: a car park, a ten-year plan.", "এক noun আরেক noun-এর বর্ণনা দিতে পারে। প্রথমটা সাধারণত এক বচন: a car park, a ten-year plan।", []),
    ],
    slips: [
      slip("a five-years-old boy", "a five-year-old boy", "Before a noun, year has no -s.", "Noun-এর আগে year-এ -s হয় না।"),
      slip("a wooden old big table", "a big old wooden table", "Size, age, then material.", "আগে আকার, তারপর বয়স, শেষে উপাদান।"),
    ],
    worked: ["Find the head: the sudden increase in the cost of medical care for elderly people", "increase", [
      ["Words after in, of and for only add details.", "In, of, for-এর পরের সব শুধু বিস্তারিত।"],
      ["Before the first in we have: the sudden increase.", "প্রথম in-এর আগে: the sudden increase।"],
      ["The noun there is increase.", "সেখানে noun হলো increase।"],
    ]],
    practice: `
What is the head of "the main causes of air pollution in big cities"? | causes / pollution / cities | It stands before the first of. | প্রথম of-এর আগের noun।
What is the head of "a new report on the health of young drivers"? | report / health / drivers | It stands before on. | On-এর আগের noun।
Which order is right? | a small red leather bag / a leather small red bag / a red small leather bag | Size, colour, material. | আকার, রং, উপাদান।
She wrote a ___ essay. | 300-word / 300-words / 300 word's | Before a noun, word has no -s. | Noun-এর আগে word-এ -s হয় না।
The effects of this new law ___ not clear yet. | are / is / has | The head is effects, plural. | Head হলো effects, বহুবচন।
We parked in the ___ park. | car / cars / car's | The first noun is singular. | প্রথম noun এক বচন।
They have a two-___ (month) old baby. | =month | Before a noun, month has no -s. | Noun-এর আগে month-এ -s হয় না।
* He is a ten-years-old student. | =He is a ten-year-old student. | Before a noun, year has no -s. | Noun-এর আগে year-এ -s হয় না।
* The growth of the cities create new problems. | =The growth of the cities creates new problems. | The head is growth, singular. | Head হলো growth, এক বচন।
* I bought a cotton blue shirt. | =I bought a blue cotton shirt. | Colour comes before material. | রং আগে, উপাদান পরে।`,
    use: t("In Matching Headings, find the head of every heading first: is it about causes, effects or solutions?", "Matching Headings-এ আগে প্রতিটা heading-এর head খুঁজুন: causes, effects নাকি solutions?"),
  }),
  grammar(46, {
    why: t("Turning verbs into nouns makes writing sound academic, and it lets one sentence lean on the one before.", "Verb-কে noun বানালে লেখা academic শোনায়, আর এক sentence আগেরটার ওপর ভর দিতে পারে।"),
    points: [
      point("Many verbs and adjectives have a noun.", "অনেক verb আর adjective-এর noun রূপ আছে।", [], {
        table: { head: ["Verb or adjective", "Noun", "Verb or adjective", "Noun"], rows: [["grow", "growth", "fail", "failure"], ["develop", "development", "poor", "poverty"], ["reduce", "reduction", "important", "importance"], ["improve", "improvement", "analyse", "analysis"], ["decide", "decision", "able", "ability"]] },
      }),
      point("The first sentence uses the verb, the next one starts with the noun.", "প্রথম sentence-এ verb, পরেরটা শুরু noun দিয়ে।", [
        ["The city expanded quickly. This expansion created jobs.", "শহর দ্রুত বাড়ল। এই বিস্তার চাকরি তৈরি করল।"],
      ]),
      point("Do not overdo it. If every verb becomes a noun, the writing is heavy and hard to read.", "বেশি করবেন না। সব verb noun হয়ে গেলে লেখা ভারী হয়।", []),
    ],
    slips: [
      slip("The develop of technology is fast.", "The development of technology is fast.", "After the you need a noun.", "The-এর পরে noun লাগে।"),
      slip("They took the decide to move.", "They took the decision to move.", "The noun of decide is decision.", "Decide-এর noun decision।", "They made the decision to move.", "They decided to move."),
    ],
    worked: ["Prices rose, and people were angry. The ___ in prices made people angry.", "rise", [
      ["After the you need a noun.", "The-এর পরে noun লাগে।"],
      ["The noun of rise is the same word: rise.", "Rise-এর noun-ও rise।"],
      ["What changed takes in: the rise in prices.", "কী বাড়ল তা in দিয়ে: the rise in prices।"],
    ]],
    practice: `
The government promised a ___ in taxes. | reduction / reduce / reducing | After a you need a noun. | A-এর পরে noun লাগে।
The ___ of the project surprised everyone. | failure / fail / failed | The noun of fail is failure. | Fail-এর noun failure।
Many countries are fighting ___. | poverty / poor / poorly | The noun of poor is poverty. | Poor-এর noun poverty।
The new road led to the ___ of the town. | growth / grow / grown | The noun of grow is growth. | Grow-এর noun growth।
Nobody doubts the ___ of clean water. | importance / important / importantly | The noun of important is importance. | Important-এর noun importance।
They analysed the data. This ___ took three weeks. | analysis / analyse / analytic | This takes a noun. | This-এর পরে noun।
Her ___ (able) to listen makes her a good teacher. | =ability | The noun of able is ability. | Able-এর noun ability।
* The destroy of forests must stop. | =The destruction of forests must stop. | The noun of destroy is destruction. | Destroy-এর noun destruction।
* We need more employ for young people. | =We need more employment for young people. | The noun of employ is employment. | Employ-এর noun employment।
* His arrive was late. | =His arrival was late. | The noun of arrive is arrival. | Arrive-এর noun arrival।`,
    use: t("In your next essay, start one sentence with This + noun: This change, This improvement, This decision.", "পরের essay-তে একটা sentence শুরু করুন This + noun দিয়ে: This change, This improvement, This decision।"),
  }),
  grammar(47, {
    why: t("\"All children love games\" is easy to attack. Careful claims sound academic, and Reading tests them.", "\"All children love games\" সহজেই ভুল প্রমাণ করা যায়। সাবধানী কথা academic শোনায়, Reading-এও আসে।"),
    points: [
      point("Verbs: may, might, can, tend to, seem to, appear to.", "সাবধানী verb: may, might, can, tend to, seem to, appear to।", [["Children tend to copy their parents.", "শিশুরা সাধারণত বাবা-মাকে নকল করে।"]]),
      point("Adverbs and phrases: probably, often, generally, in many cases, is likely to.", "Adverb আর কথা: probably, often, generally, in many cases, is likely to।", [["Prices are likely to rise.", "দাম বাড়ার সম্ভাবনা আছে।"]]),
      point("Amounts: most, many, some, a large number of. Avoid all, always, never, everybody, unless it is true.", "পরিমাণ: most, many, some, a large number of। সত্যি না হলে all, always, never, everybody এড়ান।", []),
      point("One hedge in a sentence is enough.", "এক sentence-এ একটাই যথেষ্ট।", []),
    ],
    slips: [
      slip("All young people use social media.", "Most young people use social media.", "One person who does not makes \"all\" false.", "একজনও না করলে \"all\" মিথ্যা হয়ে যায়।", "Many young people use social media."),
      slip("It is likely to people will move.", "People are likely to move.", "The pattern is be likely to + verb.", "গঠনটা be likely to + verb।", "It is likely that people will move."),
    ],
    worked: ["Make it careful: Technology makes people lonely.", "Technology may make some people lonely.", [
      ["Is it true for everybody? No.", "সবার জন্য সত্যি? না।"],
      ["Add a careful verb: may make.", "সাবধানী verb দিন: may make।"],
      ["Add an amount: some people.", "পরিমাণ দিন: some people।"],
    ]],
    practice: `
Which claim is the most careful? | Coffee may help some people to work better. / Coffee helps everybody to work better. / Coffee always makes work better. | May and some leave room. | May আর some জায়গা রাখে।
People who sleep badly tend ___ eat more. | to / for / that | Tend to + verb. | Tend to-র পরে verb।
The results ___ to support this idea. | seem / likely / probably | Seem to + verb. | Seem to-র পরে verb।
It is ___ that the climate will get warmer. | likely / tend / may | The phrase is "it is likely that". | কথাটা "it is likely that"।
Which word makes the claim the strongest? | always / often / sometimes | Always leaves no room. | Always কোনো ফাঁক রাখে না।
In ___ cases, medicine is not needed. | many / all of / every | In many cases is careful. | In many cases সাবধানী কথা।
Small shops are ___ (like) to close. | =likely | Be likely to + verb. | Be likely to-র পরে verb।
* Prices maybe will fall next year. | =Prices may fall next year;Prices will probably fall next year;Maybe prices will fall next year. | Use the verb may, or will probably. | Verb হিসেবে may, বা will probably।
* Old people tends to live alone. | =Old people tend to live alone. | People is plural. | People বহুবচন।
* It is seem that the plan works. | =It seems that the plan works;The plan seems to work. | Seem is the verb, so there is no is. | Seem নিজেই verb, is লাগে না।`,
    use: t("In True, False, Not Given, compare the strength: the text says some, the question says all. That is False.", "True, False, Not Given-এ জোর মেলান: text-এ some, প্রশ্নে all হলে উত্তর সাধারণত False।"),
  }),
  grammar(48, {
    why: t("Things in a list must have the same form. Examiners notice at once when they do not.", "তালিকার সব কিছু একই রূপে থাকতে হয়। না থাকলে examiner সাথে সাথে ধরেন।"),
    points: [
      point("Noun with noun, -ing with -ing, to with to.", "Noun-এর সাথে noun, -ing-এর সাথে -ing, to-র সাথে to।", [
        ["I like reading, cooking and swimming.", "পড়তে, রাঁধতে আর সাঁতার কাটতে ভালো লাগে।"],
      ]),
      point("The same rule goes for both ... and, either ... or, neither ... nor, not only ... but also.", "Both ... and, either ... or, neither ... nor, not only ... but also-তেও একই নিয়ম।", [["The job is not only hard but also dangerous.", "কাজটা শুধু কঠিন নয়, বিপজ্জনকও।"]]),
      point("Comparisons too: Walking is cheaper than driving, not than to drive.", "তুলনাতেও: Walking is cheaper than driving, than to drive নয়।", []),
    ],
    slips: [
      slip("She likes to read, swimming and cook.", "She likes reading, swimming and cooking.", "Three things, one form.", "তিনটা জিনিস, একই রূপ।", "She likes to read, swim and cook."),
      slip("He is rich, famous and has kindness.", "He is rich, famous and kind.", "Three adjectives.", "তিনটাই adjective।"),
    ],
    worked: ["The course teaches students to think clearly, to write well and ___ in public.", "to speak", [
      ["Look at the other two: to think, to write.", "বাকি দুটো দেখুন: to think, to write।"],
      ["The third needs the same form.", "তৃতীয়টাও একই রূপে।"],
      ["To speak.", "তাই to speak।"],
    ]],
    practice: `
Good teachers are patient, kind and ___. | honest / honesty / honestly | Three adjectives. | তিনটাই adjective।
He spends his evenings reading, painting and ___ music. | playing / to play / plays | Three -ing forms. | তিনটাই -ing।
We can either walk or ___ a bus. | take / taking / to taking | After can both verbs are plain. | Can-এর পরে দুটো verb-ই সাদামাটা।
The plan is not only cheap but also ___. | effective / effect / effectively | Cheap is an adjective, so the other is too. | Cheap adjective, তাই অন্যটাও adjective।
Learning a language is harder than ___ a bike. | riding / to ride / ride | -ing with -ing. | -ing-এর সাথে -ing।
The film was neither funny ___ sad. | nor / or / and | Neither goes with nor. | Neither-এর সাথে nor।
They spent the day swimming, fishing and ___ (lie) in the sun. | =lying | Three -ing forms. Lie becomes lying. | তিনটাই -ing। Lie হয় lying।
* I enjoy swimming and to run. | =I enjoy swimming and running. | -ing with -ing. | -ing-এর সাথে -ing।
* The city is noisy, crowded and it has pollution. | =The city is noisy, crowded and polluted. | Three adjectives. | তিনটাই adjective।
* Both the students and teachers was happy. | =Both the students and the teachers were happy;Both the students and teachers were happy. | Both means two: were. | Both মানে দুই: were।`,
    use: t("Read every list in your essay with your finger on the first word of each part. Do the forms match?", "Essay-র প্রতিটা তালিকায় প্রতি অংশের প্রথম শব্দে আঙুল রাখুন। রূপ মিলছে?"),
  }),
];
