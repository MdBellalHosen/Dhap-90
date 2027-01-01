import { grammar, point, slip, t } from "./format";

/* Week 11: C1 */

export const GRAMMAR_11 = [
  grammar(61, {
    why: t("The same idea has a formal and an everyday form. Writing needs the first, Speaking the second. Mixing them costs marks.", "একই কথার formal আর রোজকার দুই রূপ। Writing-এ প্রথমটা, Speaking-এ দ্বিতীয়টা। মেশালে নম্বর কমে।"),
    points: [
      point("In an academic essay avoid short forms, slang and \"you\" for people in general.", "Academic essay-তে short form, slang আর সাধারণ মানুষ বোঝাতে \"you\" এড়ান।", [], {
        table: { head: ["Everyday", "Academic"], rows: [["don't, it's", "do not, it is"], ["a lot of, lots of", "many, much, a great deal of"], ["kids", "children"], ["get better", "improve"], ["a big problem", "a serious problem"], ["And so..., But...", "Therefore..., However..."]] },
      }),
      point("In Speaking, short forms and simple words are right. \"Moreover\" in a chat sounds odd.", "Speaking-এ short form আর সহজ শব্দই ঠিক। আলাপে \"Moreover\" অদ্ভুত শোনায়।", [["I'm really into cooking, so I do it a lot.", "রান্না আমার খুব পছন্দ, তাই অনেক করি।"]]),
      point("Formal does not mean long or rare. Use the clear word.", "Formal মানে লম্বা বা কঠিন শব্দ নয়। পরিষ্কার শব্দটাই লিখুন।", []),
    ],
    slips: [
      slip("Kids don't get enough sleep nowadays.", "Children do not get enough sleep nowadays.", "In an essay write children and do not.", "Essay-তে children আর do not লিখুন।"),
    ],
    worked: ["Make it academic: If you eat lots of junk food, you'll get sick.", "People who eat a great deal of unhealthy food may become ill.", [
      ["You becomes people.", "You হয় people।"],
      ["Lots of junk food becomes a great deal of unhealthy food.", "Lots of junk food হয় a great deal of unhealthy food।"],
      ["You'll get sick becomes may become ill, more careful.", "You'll get sick হয় may become ill, আরও সাবধানী।"],
    ]],
    practice: `
Which one fits an essay? | The situation has improved considerably. / Things got way better. / It's a lot better now. | No short forms and no everyday words. | Short form বা রোজকার শব্দ নেই।
Which one fits Speaking Part 1? | I'm not that keen on sport. / I do not possess an interest in sport. / Sport is not enjoyed by myself. | It is how people talk. | মানুষ এভাবেই কথা বলে।
Which word fits an essay best? "Traffic is a ___ problem in many cities." | serious / super bad / real big | It is exact and formal. | নির্দিষ্ট আর formal।
Choose the academic form of "find out". | discover / get / look | One exact verb. | এক শব্দের নির্দিষ্ট verb।
Which one fits an essay? | Many people believe that taxes are too high. / Everybody's fed up with taxes. / You know taxes are crazy. | It is careful and neutral. | সাবধানী আর নিরপেক্ষ।
Choose the academic form of "go up". | increase / get up / climb on | One exact verb. | এক শব্দের নির্দিষ্ট verb।
Write the full form of "can't" for an essay. ___ | =cannot;can not | No short forms in an essay. | Essay-তে short form নয়।
* In conclusion, I think kids shouldn't work. Write it for an essay. | =In conclusion, I think children should not work;In conclusion, I believe children should not work;In conclusion, children should not work. | Children and should not. | Children আর should not।
* Firstly, lots of folks can't pay the rent. Write it for an essay. | =Firstly, many people cannot pay the rent;Firstly, many people cannot afford the rent;Firstly, a large number of people cannot pay the rent. | Many people cannot. | Many people cannot লিখুন।
Which one fits a Part 3 answer? | Well, I suppose it depends on the family. / It is hereby noted that families differ. / Dunno, whatever. | Natural and polite. | স্বাভাবিক আর ভদ্র।`,
    use: t("When an essay is ready, search it for the sign '. In an academic essay it should only show who owns something.", "Essay শেষে ' চিহ্নটা খুঁজুন। Academic essay-তে সেটা শুধু \"কার\" বোঝাতে থাকবে।"),
  }),
  grammar(62, {
    why: t("Band 7 says: a range of cohesive devices, used well. Too many connectors pull you down to 6.", "Band 7 চায় নানা উপায়ে কথা জোড়া। Connector বেশি হলে 6-এ আটকে যায়।"),
    points: [
      point("Four ways to join without a connector: a pronoun, this + noun, a word from the same family, and known information first.", "Connector ছাড়া জোড়ার চার উপায়: pronoun, this + noun, একই পরিবারের শব্দ, আর জানা কথা আগে বলা।", [
        ["Cities are growing. This growth puts pressure on water supplies.", "শহর বাড়ছে। এই বৃদ্ধি পানির ওপর চাপ ফেলে।"],
      ]),
      point("End a sentence with the new thing. Start the next one with it.", "নতুন কথাটা sentence-এর শেষে রাখুন। পরেরটা সেটা দিয়ে শুরু করুন।", [["The plan needs money. The money must come from taxes.", "Plan-এ টাকা লাগবে। সেই টাকা আসতে হবে কর থেকে।"]]),
      point("Use a connector when the logic turns: however, as a result. Do not use one only to start a sentence.", "যুক্তি মোড় নিলে connector দিন: however, as a result। শুধু sentence শুরু করতে নয়।", []),
    ],
    slips: [
      slip("Firstly, moreover, people are busy.", "Firstly, people are busy.", "One connector is enough.", "একটা connector-ই যথেষ্ট।", "Moreover, people are busy."),
    ],
    worked: ["Join without a connector: Young people spend hours online. Parents worry about ___.", "this habit", [
      ["What do they worry about? Spending hours online.", "কী নিয়ে চিন্তা? ঘণ্টার পর ঘণ্টা online থাকা।"],
      ["Give the action a name: a habit.", "কাজটার একটা নাম দিন: habit (অভ্যাস)।"],
      ["This + name: this habit.", "This + নাম: this habit।"],
    ]],
    practice: `
The company cut its prices by half. This ___ brought in many new customers. | reduction / growth / people | Give the action a name. | কাজটার নাম দিন: কমানো।
Many species are disappearing. ___ loss cannot be repaired. | This / However / Besides | This + noun points back. | This + noun আগের কথা বোঝায়।
Which pair is joined best? | The river floods every year. The floods destroy crops. / The river floods every year. Moreover, crops. / The river floods every year. Destroying is crops. | The new word of the first sentence starts the second. | প্রথমটার নতুন কথা দিয়ে দ্বিতীয়টা শুরু।
Doctors advise people to walk more. ___ advice is often ignored. | Their / Its / There | Their means the doctors'. | Their মানে doctor-দের।
Which paragraph start has too many connectors? | Firstly, and moreover, in addition, sport is good. / Sport has two benefits. / One benefit of sport is health. | One is enough. | একটাই যথেষ্ট।
He wanted to stop smoking. The ___ failed twice before he succeeded. | attempt / however / smoke | It gives the action a name. | কাজটার নাম: চেষ্টা।
Governments could tax sugar. Such a ___ already works in several countries. | policy / sugar / reason | It names the whole idea. | পুরো কথাটার নাম: policy।
* Cars are noisy. However, they are noisy, so people sleep badly. Keep the facts, and use one joining word. | =Cars are noisy, so people sleep badly;Because cars are noisy, people sleep badly;People sleep badly because cars are noisy. | The second sentence repeats the first. | দ্বিতীয় sentence প্রথমটাই আবার বলছে।
Which word can replace "the use of bicycles" in the next sentence? "The city supports the use of bicycles. ___ has doubled since 2015." | It / They / There | The use is one thing. | The use একটা জিনিস, তাই it।
Which pair shows a turn in the logic? | The flat is cheap. However, it is far from work. / The flat is cheap. However, it is not expensive. / The flat is cheap. However, I like cheap flats. | Far from work goes against cheap. | সস্তা, কিন্তু দূরে: উল্টো কথা।`,
    use: t("Take an old essay and cross out every connector. Put back only those the reader really misses.", "পুরনো essay-র সব connector কেটে দিন। যেগুলো ছাড়া বোঝা যায় না, শুধু সেগুলো ফেরত আনুন।"),
  }),
  grammar(63, {
    why: t("Ten sentences of the same shape are dull, even without mistakes. Variety is half of the grammar mark.", "একই ছাঁচের দশটা sentence ভুল না থাকলেও একঘেয়ে। Grammar-এর অর্ধেক নম্বর বৈচিত্র্যে।"),
    points: [
      point("Mix three kinds: simple (one idea), compound (and, but, so), complex (because, which, although).", "তিন রকম মেশান: simple (এক কথা), compound (and, but, so), complex (because, which, although)।", []),
      point("Change the beginning: with a time, a place, an adverb, an -ing form, an if.", "শুরুটা বদলান: সময়, জায়গা, adverb, -ing বা if দিয়ে।", [
        ["In many villages, clean water is still rare.", "অনেক গ্রামে পরিষ্কার পানি এখনও দুর্লভ।"],
      ]),
      point("A short sentence after a long one is strong.", "লম্বা sentence-এর পরে ছোট একটা sentence জোরালো হয়।", [["Although millions were spent on the project, the roads are still broken. Money was not the problem.", "কোটি টাকা খরচ হলেও রাস্তা এখনও ভাঙা। সমস্যা টাকার ছিল না।"]]),
      point("A long sentence with a mistake is worth less than a clear short one.", "ভুলসহ লম্বা sentence-এর চেয়ে পরিষ্কার ছোট sentence-এর দাম বেশি।", []),
    ],
    slips: [
      slip("There are many people who they want to help.", "Many people want to help.", "Say it directly.", "সোজা করে বলুন।", "There are many people who want to help."),
    ],
    worked: ["Join in three ways: The park is small. It is popular.", "The park is small but popular. Although the park is small, it is popular. Despite being small, the park is popular.", [
      ["Compound: but.", "Compound: but দিয়ে।"],
      ["Complex: although + sentence.", "Complex: although + sentence দিয়ে।"],
      ["With -ing: despite being small.", "-ing দিয়ে: despite being small।"],
    ]],
    practice: `
"The school, which opened in 1920, is closing." What kind of sentence is it? | complex / simple / compound | It has a clause with which. | Which দিয়ে একটা clause আছে।
"The sun set and the birds became quiet." What kind is it? | compound / complex / simple | Two equal parts with and. | And দিয়ে সমান দুই অংশ।
"In the last ten years, the number of cars has doubled." What kind is it? | simple / compound / complex | There is one subject and one verb. | একটা subject, একটা verb।
Which beginning is different from the other two? | By 2030, robots will cook for us. / Robots will cook for us by 2030. / Robots will clean for us by 2030. | It starts with a time. | সময় দিয়ে শুরু।
___ being the smallest team, they won. | Despite / Although / But | Before -ing use despite. | -ing-এর আগে despite।
The film was long. ___ we enjoyed it. | However, / Although / Because | A new sentence starts here. | এখানে নতুন sentence শুরু।
Join with one word: He was ill, ___ he went to work. | =but;yet | It is a contrast inside one sentence. | একই sentence-এ উল্টো কথা।
* There are some students they work at night. | =There are some students who work at night;Some students work at night. | Join with who, or say it directly. | Who দিয়ে জুড়ুন, বা সোজা বলুন।
* The reason of the delay it was the weather. | =The reason for the delay was the weather. | One subject is enough. | একটা subject-ই যথেষ্ট, it বাদ।
* Because of she was late, she ran. | =Because she was late, she ran;She was late, so she ran;As she was late, she ran. | A sentence follows, so because alone. | পরে sentence, তাই শুধু because।`,
    use: t("Count the first words of your last ten sentences. If more than four are The, People or It, change some.", "শেষ দশটা sentence-এর প্রথম শব্দ গুনুন। চারটার বেশি The, People বা It হলে কয়েকটা বদলান।"),
  }),
  grammar(64, {
    why: t("At a high level most articles are right, and the last mistakes hide in a few special cases.", "উঁচু level-এ বেশিরভাগ article ঠিক হয়, শেষ ভুলগুলো লুকিয়ে থাকে কয়েকটা বিশেষ জায়গায়।"),
    points: [
      point("The same noun can be general or special. Of or a clause after it often makes it special.", "একই noun সাধারণ বা বিশেষ হতে পারে। পরে of বা clause থাকলে প্রায়ই বিশেষ হয়।", [
        ["Education is expensive. The education of girls changes villages.", "শিক্ষা ব্যয়বহুল। মেয়েদের শিক্ষা গ্রাম বদলে দেয়।"],
      ]),
      point("The + adjective means all such people, and it is plural.", "The + adjective মানে ওই রকম সব মানুষ, আর সেটা বহুবচন।", [["The rich are getting richer.", "ধনীরা আরও ধনী হচ্ছে।"]]),
      point("The + singular noun can mean a whole kind, for inventions and animals.", "The + এক বচন noun দিয়ে পুরো জাত বোঝানো যায়, আবিষ্কার আর প্রাণীর বেলায়।", [["The computer changed everything.", "Computer সব বদলে দিয়েছে।"]]),
      point("Go to school, hospital, prison, church: no article when you go there for its purpose.", "যে কাজের জায়গা সেই কাজেই গেলে article নেই: go to school, hospital, prison।", [["He is in hospital. I went to the hospital to visit him.", "সে হাসপাতালে ভর্তি। আমি তাকে দেখতে হাসপাতালে গিয়েছিলাম।"]]),
    ],
    slips: [
      slip("The poor needs help.", "The poor need help.", "The poor is plural.", "The poor বহুবচন।"),
      slip("The nature is beautiful.", "Nature is beautiful.", "Nature in general takes no article.", "সাধারণভাবে nature-এর আগে কিছু না।"),
    ],
    worked: ["___ history is my favourite subject, above all ___ history of Bengal.", "nothing, the", [
      ["The first history is the subject in general: nothing.", "প্রথমটা সাধারণভাবে history: কিছু না।"],
      ["The second has of Bengal after it: one special history.", "দ্বিতীয়টার পরে of Bengal: বিশেষ একটা।"],
      ["So the history of Bengal.", "তাই the history of Bengal।"],
    ]],
    practice: `
___ unemployed need training, not only money. | The / An / - | The + adjective: all such people. | The + adjective: ওই রকম সবাই।
___ music of the 1970s is popular again. | The / - / A | Of the 1970s makes it special. | Of the 1970s থাকায় বিশেষ।
___ music helps me relax. | - / The / A | It is music in general. | সাধারণভাবে music।
The thief was sent to ___ prison for two years. | - / the / a | He is there as a prisoner. | বন্দি হিসেবে গেছে, তাই article নেই।
My uncle is a guard. He goes to ___ prison every morning to work. | the / - / an | He is not a prisoner. It is the building. | তিনি বন্দি নন, জায়গাটা বোঝাচ্ছে।
The elderly ___ often lonely. | are / is / has | The elderly is plural. | The elderly বহুবচন।
___ telephone was invented in the nineteenth century. Write one word. | =The | The + singular: an invention. | আবিষ্কারের নাম: the + এক বচন।
* The society should protect children. | =Society should protect children. | Society in general takes no article. | সাধারণভাবে society-র আগে কিছু না।
* Life of a sailor is hard. | =The life of a sailor is hard;A sailor's life is hard. | Of a sailor makes it special. | Of a sailor থাকায় বিশেষ।
* He plays piano in a band. | =He plays the piano in a band. | In British English instruments take the. | British ইংরেজিতে বাদ্যযন্ত্রের আগে the।`,
    use: t("Four essay words to watch: society, nature, education, technology. In general they take nothing.", "Essay-র চারটা শব্দে নজর রাখুন: society, nature, education, technology। সাধারণ অর্থে আগে কিছু হয় না।"),
  }),
  grammar(65, {
    why: t("Academic writing is built on nouns, and each noun brings its own preposition.", "Academic লেখা noun দিয়ে গড়া, আর প্রতিটা noun নিজের preposition নিয়ে আসে।"),
    points: [
      point("Learn these in pairs.", "জোড়ায় শিখুন।", [], {
        table: { head: ["for", "in", "to", "of / on / between"], rows: [["a reason for", "a rise in", "a solution to", "the cause of"], ["a need for", "a change in", "an approach to", "an advantage of"], ["a demand for", "an interest in", "access to", "an effect on"], ["responsibility for", "a role in", "damage to", "a difference between"]] },
      }),
      point("A noun and its verb may differ: to affect something, but an effect on something. To demand something, but a demand for something.", "Noun আর তার verb-এর নিয়ম আলাদা হতে পারে: affect something, কিন্তু an effect on something।", [["Noise affects sleep. Noise has an effect on sleep.", "শব্দ ঘুমে প্রভাব ফেলে।"]]),
      point("After in, of, for, to as a preposition, a verb takes -ing: a way of saving money. But: a way to save money, the right to vote.", "Preposition-এর পরে verb-এ -ing: a way of saving money। তবে: a way to save money, the right to vote।", []),
    ],
    slips: [
      slip("There is a big demand of nurses.", "There is a big demand for nurses.", "Demand takes for.", "Demand-এর সাথে for।"),
      slip("Technology affects on our lives.", "Technology affects our lives.", "The verb affect takes no preposition.", "Affect verb হলে preposition লাগে না।", "Technology has an effect on our lives."),
    ],
    worked: ["Everyone should have access ___ clean water.", "to", [
      ["The key word is the noun access.", "মূল শব্দ noun: access।"],
      ["Its partner is to.", "এর সঙ্গী to।"],
      ["Access to clean water.", "তাই access to clean water।"],
    ]],
    practice: `
What is the cause ___ this problem? | of / for / to | The cause of something. | Cause-এর সাথে of।
What is the reason ___ this delay? | for / of / to | A reason for something. | Reason-এর সাথে for।
Parents play an important role ___ education. | in / on / for | A role in something. | Role-এর সাথে in।
There is a clear difference ___ the two groups. | between / of / from | A difference between two things. | দুইয়ের মাঝে: between।
The flood did a lot of damage ___ the crops. | to / of / on | Damage to something. | Damage-এর সাথে to।
One advantage ___ living here is the quiet. | of / for / to | An advantage of something. | Advantage-এর সাথে of।
We need a new approach ___ teaching maths. | =to | An approach to something. | Approach-এর সাথে to।
* The price effects the number of buyers. | =The price affects the number of buyers;The price has an effect on the number of buyers. | Affect is the verb, effect is the noun. | Affect হলো verb, effect হলো noun।
* People lack of time. | =People lack time;There is a lack of time. | The verb lack takes no preposition. | Lack verb হলে of লাগে না।
* She has a great interest for science. | =She has a great interest in science. | An interest in something. | Interest-এর সাথে in।`,
    use: t("Choose five pairs from the table and put them in one paragraph about your city.", "Table থেকে পাঁচটা জোড়া বেছে নিজের শহর নিয়ে একটা paragraph লিখুন।"),
  }),
  grammar(66, {
    why: t("Used well, these three marks show control. Used badly, they show the opposite. Commas and full stops are always safe.", "ঠিকভাবে দিলে এই তিনটা চিহ্ন দক্ষতা দেখায়, ভুল দিলে উল্টো। Comma আর full stop সবসময় নিরাপদ।"),
    points: [
      point("A semicolon joins two complete sentences that belong together. It also comes before however and therefore.", "Semicolon কাছাকাছি অর্থের দুটো পুরো sentence জোড়ে। However, therefore-এর আগেও বসে।", [["Some students work; others rely on their parents.", "কিছু student কাজ করে; অন্যরা বাবা-মায়ের ওপর নির্ভর করে।"]]),
      point("A colon says: here it is. What comes before it must be a complete sentence.", "Colon মানে: এই যে। এর আগের অংশ পুরো sentence হতে হবে।", [["The plan has one weakness: it is expensive.", "Plan-টার একটা দুর্বলতা আছে: এটা ব্যয়বহুল।"]]),
      point("A dash adds a remark. It is less formal. In an essay use commas or brackets.", "Dash একটা মন্তব্য জোড়ে। কম formal। Essay-তে comma বা bracket দিন।", []),
      point("No colon after such as, including or are.", "Such as, including বা are-এর পরে colon হয় না।", []),
    ],
    slips: [
      slip("The three causes are: cost, time and distance.", "The three causes are cost, time and distance.", "Before the colon there is no complete sentence.", "Colon-এর আগে পুরো sentence নেই।", "There are three causes: cost, time and distance."),
    ],
    worked: ["Which mark? The results were clear ___ nobody liked the new logo.", ":", [
      ["Before the gap: The results were clear. A complete sentence.", "Gap-এর আগে: The results were clear। পুরো sentence।"],
      ["After it comes the result itself: here it is.", "পরে ফলটাই বলা: এই যে।"],
      ["So a colon.", "তাই colon।"],
    ]],
    practice: `
Which one is correct? | She was tired; however, she kept working. / She was tired, however; she kept working. / She was tired however, she kept working. | The semicolon stands before however, the comma after it. | However-এর আগে semicolon, পরে comma।
Which one is correct? | I need three things: time, money and luck. / I need: time, money and luck. / I: need time, money and luck. | Before the colon is a complete sentence. | Colon-এর আগে পুরো sentence।
Which one is correct? | The city has many parks, such as Ramna and Baldha. / The city has many parks, such as: Ramna and Baldha. / The city has many parks; such as Ramna and Baldha. | No colon after such as. | Such as-এর পরে colon হয় না।
What can join "The road was closed" and "we walked" without another word? | a semicolon / a comma / nothing | A comma cannot join two sentences. | Comma দুটো sentence জুড়তে পারে না।
Which one is correct? | There is one problem: the cost. / There is one: problem the cost. / There is one problem; the cost. | After a semicolon you need a complete sentence. | Semicolon-এর পরে পুরো sentence লাগে।
Which mark is the least formal? | a dash / a semicolon / a colon | Dashes belong to friendly writing. | Dash বন্ধুসুলভ লেখার।
Which one is correct? | Although it was late, we went on. / Although it was late; we went on. / Although it was late: we went on. | The first part is not a complete sentence. | প্রথম অংশ পুরো sentence নয়।
Which one is correct? | The evidence is strong; the theory is probably right. / The evidence; is strong the theory is probably right. / The evidence is strong; because of the theory. | There is a complete sentence on both sides. | দুই পাশেই পুরো sentence।
Which one is correct? | The causes are cost and distance. / The causes are: cost and distance. / The causes: are cost and distance. | No colon after are. | Are-এর পরে colon হয় না।
You are not sure about a semicolon. What is the safe choice? | a full stop / a comma / a dash | Two short correct sentences are fine. | দুটো ছোট ঠিক sentence-ই ভালো।`,
    use: t("One semicolon and one colon in an essay are plenty. If you are not sure, use a full stop.", "এক essay-তে একটা semicolon আর একটা colon-ই যথেষ্ট। নিশ্চিত না হলে full stop।"),
  }),
];
