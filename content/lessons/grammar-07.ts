import { grammar, point, slip, t } from "./format";

/* Week 7: B1 to B2 */

export const GRAMMAR_07 = [
  grammar(37, {
    why: t("Use it for the past that did not happen: regrets, mistakes, lucky escapes.", "যা ঘটেনি সেই অতীত নিয়ে বলতে লাগে: আফসোস, ভুল, অল্পের জন্য বেঁচে যাওয়া।"),
    points: [
      point("If + had + participle, and would have + participle in the other part.", "If + had + participle, অন্য অংশে would have + participle।", [
        ["If I had studied, I would have passed.", "পড়লে পাস করতাম (পড়িনি, পাসও করিনি)।"],
      ]),
      point("Both parts are the opposite of what happened.", "দুই অংশই আসল ঘটনার উল্টো।", [], {
        table: { head: ["What happened", "Third conditional"], rows: [["He drove fast and crashed.", "If he hadn't driven fast, he wouldn't have crashed."], ["They left late and missed the train.", "If they had left earlier, they wouldn't have missed the train."]] },
      }),
      point("Could have and might have are weaker than would have.", "Could have আর might have-এর জোর would have-এর চেয়ে কম।", [["She might have won if she had slept better.", "ভালো ঘুম হলে সে হয়তো জিতত।"]]),
    ],
    slips: [
      slip("If I would have known, I would have come.", "If I had known, I would have come.", "No would after if.", "If-এর পরে would হয় না।"),
      slip("If he had came, we would have won.", "If he had come, we would have won.", "Had takes the participle: come.", "Had-এর পরে participle: come।"),
    ],
    worked: ["I didn't know it was your birthday, so I didn't buy a present. If I ___, I ___ a present.", "had known, would have bought", [
      ["The facts: I did not know, I did not buy.", "আসল ঘটনা: জানতাম না, কিনিনি।"],
      ["Turn both round: had known, would have bought.", "দুটোই উল্টে দিন: had known, would have bought।"],
      ["The had part stands beside if.", "Had-এর অংশটা if-এর পাশে।"],
    ]],
    practice: `
If she ___ earlier, she would have caught the bus. | had left / left / would leave | She left late. Turn it round. | সে দেরিতে বেরিয়েছিল। উল্টে দিন।
If it hadn't rained, we ___ to the beach. | would have gone / would go / had gone | It rained, so we did not go. | বৃষ্টি হয়েছিল, তাই যাইনি।
He ___ have died if the doctor had not come so fast. | might / must / will | It was possible, but it did not happen. | হতে পারত, হয়নি।
"If I had seen you, I would have said hello." Did I see you? | No / Yes / We cannot know | The sentence is the opposite of the fact. | কথাটা আসল ঘটনার উল্টো।
They wouldn't have got lost if they ___ a map. | had taken / took / have taken | They had no map. | তাদের map ছিল না।
If you had asked me, I would ___ helped you. | have / had / has | After would always have. | Would-এর পরে সবসময় have।
If the driver had been careful, the accident would not have ___ (happen). | =happened | Have takes the participle. | Have-এর পরে past participle।
* If I would have had money, I would have bought it. | =If I had had money, I would have bought it. | If takes had + participle. | If-এর পরে had + participle।
* If they had trained more, they would win the match last week. | =If they had trained more, they would have won the match last week. | Last week is past: would have won. | গত সপ্তাহের কথা: would have won।
* We would have come if you invited us. | =We would have come if you had invited us. | The if part takes had. | If-এর অংশে had লাগে।`,
    use: t("End a Part 2 story with one: If I had not met that teacher, I would have given up.", "Part 2-র গল্প একটা দিয়ে শেষ করুন: If I had not met that teacher, I would have given up।"),
  }),
  grammar(38, {
    why: t("Real talk mixes past and present. These forms are typical of band 7 and above.", "আসল কথাবার্তায় অতীত-বর্তমান মেশে। এমন গঠন band 7-এর ওপরের লেখায় দেখা যায়।"),
    points: [
      point("Mixed: a past cause and a result now. If + had + participle, would + verb.", "Mixed: কারণ অতীতে, ফল এখন। If + had + participle, তারপর would + verb।", [["If I had taken that job, I would be in Japan now.", "চাকরিটা নিলে এখন Japan-এ থাকতাম।"]]),
      point("Or a general fact and a past result: If + past, would have + participle.", "অথবা সাধারণ সত্য আর অতীতের ফল: If + past, তারপর would have + participle।", [["If he were careful, he wouldn't have lost it.", "সে সাবধানী হলে এটা হারাত না।"]]),
      point("Unless means if not, so there is no second not. Provided that and as long as mean only if.", "Unless মানেই if not, তাই আবার not হয় না। Provided that, as long as মানে \"শুধু যদি\"।", [
        ["You won't pass unless you practise.", "Practice না করলে পাস করবেন না।"],
        ["You can borrow it as long as you bring it back.", "ফেরত দিলে নিতে পারেন।"],
      ]),
    ],
    slips: [
      slip("Unless you don't hurry, you will be late.", "Unless you hurry, you will be late.", "Unless already has not in it.", "Unless-এর মধ্যেই না আছে।", "If you don't hurry, you will be late."),
      slip("I will come provided that I will have time.", "I will come provided that I have time.", "No will after provided that.", "Provided that-এর পরে will হয় না।"),
    ],
    worked: ["He didn't sleep last night. He is tired now. If he ___ last night, he ___ tired now.", "had slept, wouldn't be", [
      ["Cause: last night, past. Had slept.", "কারণ গত রাতে, অতীত: had slept।"],
      ["Result: now, present. Wouldn't be.", "ফল এখন: wouldn't be।"],
      ["Two times, so it is mixed.", "দুই সময়, তাই mixed।"],
    ]],
    practice: `
If I had learnt to drive, I ___ need to take the bus every day now. | wouldn't / wouldn't have / won't | The result is now. | ফল এখনকার।
___ you water the plants, they will die. | Unless / If / Provided | They die if you do not water them. | পানি না দিলে মরবে।
You can use my laptop ___ you are careful. | as long as / unless / although | Only if you are careful. | শুধু সাবধান থাকলে।
If she were braver, she ___ spoken to him yesterday. | would have / would / will have | The result was yesterday. | ফল গতকালের।
We will finish on time ___ that nobody is ill. | provided / unless / as long | The phrase is provided that. | কথাটা provided that।
I won't go unless you ___ with me. | come / don't come / will come | Unless needs no not and no will. | Unless-এর সাথে not বা will হয় না।
If they had saved some money, they would ___ (own) a house today. | =own | Today is now: would + plain verb. | Today মানে এখন: would + সাদামাটা verb।
* Unless it doesn't rain, the crops will fail. | =Unless it rains, the crops will fail;If it doesn't rain, the crops will fail. | Unless means if not. | Unless মানে if not।
* If I had studied law, I would have been a lawyer now. | =If I had studied law, I would be a lawyer now. | The result is now. | ফল এখনকার: would be।
* You may go out as long as you will be back by ten. | =You may go out as long as you are back by ten. | No will after as long as. | As long as-এর পরে will হয় না।`,
    use: t("Use unless once in an essay: Traffic will not improve unless trains become cheaper.", "Essay-তে একবার unless লিখুন: Traffic will not improve unless trains become cheaper।"),
  }),
  grammar(39, {
    why: t("Most opinions in an essay are noun clauses: I believe that..., It is not clear whether...", "Essay-র বেশিরভাগ মতই noun clause: I believe that..., It is not clear whether..."),
    points: [
      point("A noun clause does the work of a noun. That gives a statement, whether a yes-or-no question, what and how an open one.", "Noun clause একটা noun-এর কাজ করে। কথা বলতে that, হ্যাঁ-না প্রশ্নে whether, খোলা প্রশ্নে what, how।", [
        ["I know that he is honest.", "আমি জানি সে সৎ।"],
        ["I don't know whether he is honest.", "জানি না সে সৎ কিনা।"],
      ]),
      point("It can be the subject too. Then the verb is singular.", "এটা subject-ও হতে পারে। তখন verb এক বচন।", [["What people eat affects their health.", "মানুষ কী খায় তা স্বাস্থ্যে প্রভাব ফেলে।"]]),
      point("What means \"the thing that\". Never say \"the thing what\" or \"that what\".", "What মানেই \"যে জিনিসটা\"। The thing what বা that what হয় না।", []),
      point("The order inside is normal: what it means, not what does it mean.", "ভেতরের ক্রম সাধারণ: what it means, what does it mean নয়।", []),
    ],
    slips: [
      slip("I don't understand that what he says.", "I don't understand what he says.", "What is enough.", "What-ই যথেষ্ট।"),
      slip("The question is that whether it is useful.", "The question is whether it is useful.", "Whether needs no that.", "Whether-এর আগে that লাগে না।"),
    ],
    worked: ["Nobody knows ___ the climate will change so quickly everywhere.", "whether", [
      ["Is it a fact? No, nobody knows.", "এটা কি জানা কথা? না, কেউ জানে না।"],
      ["It is a yes-or-no question inside the sentence.", "Sentence-এর ভেতরে হ্যাঁ-না প্রশ্ন।"],
      ["So whether.", "তাই whether।"],
    ]],
    practice: `
I believe ___ education should be free. | that / what / whether | It is a statement. | একটা বক্তব্য, তাই that।
It is not clear ___ the plan will work. | whether / that / what | It is an open yes-or-no question. | হ্যাঁ নাকি না, জানা নেই।
___ he said made me angry. | What / That / Which | The thing that he said. | সে যা বলেছে: What।
The problem is ___ nobody wants to pay. | that / what / whether | It is a fact. | একটা জানা কথা, তাই that।
Scientists do not know ___ life began. | how / that / what | They do not know the way it began. | কীভাবে শুরু, তা জানে না।
What these children need ___ time. | is / are / do | A clause as the subject takes a singular verb. | Clause subject হলে verb এক বচন।
I am not sure ___ or not to accept the offer. | =whether | Before "or not" use whether. | "Or not"-এর আগে whether।
* Can you explain what does this graph show? | =Can you explain what this graph shows? | The order inside is normal. | ভেতরে সাধারণ ক্রম।
* That what you say is true. | =What you say is true. | What is enough. | What-ই যথেষ্ট।
* I wonder that she will come. | =I wonder whether she will come;I wonder if she will come. | Wonder asks a question. | Wonder মানে মনে প্রশ্ন, তাই whether।`,
    use: t("Write a thesis with one: This essay will discuss whether the benefits outweigh the costs.", "Thesis-এ লিখুন: This essay will discuss whether the benefits outweigh the costs।"),
  }),
  grammar(40, {
    why: t("\"Discuss both views\" is a whole essay of contrast. But alone is not enough.", "\"Discuss both views\" মানে পুরো essay-ই দুই দিকের কথা। শুধু but দিয়ে হয় না।"),
    points: [
      point("Although and even though take a sentence. Despite and in spite of take a noun or -ing.", "Although, even though-এর পরে পুরো sentence। Despite, in spite of-এর পরে noun বা -ing।", [
        ["Although it was expensive, we bought it.", "দামি হলেও কিনেছি।"],
        ["Despite the price, we bought it.", "দাম সত্ত্বেও কিনেছি।"],
      ]),
      point("Whereas and while put two facts side by side.", "Whereas আর while দুটো তথ্য পাশাপাশি রাখে।", [["Cities are noisy, whereas villages are quiet.", "শহরে হইচই, অথচ গ্রাম শান্ত।"]]),
      point("Despite the fact that lets you use a whole sentence.", "পুরো sentence বসাতে চাইলে despite the fact that।", [["Despite the fact that he was ill, he worked.", "অসুস্থ হওয়া সত্ত্বেও সে কাজ করেছে।"]]),
    ],
    slips: [
      slip("Despite of the rain, we played.", "Despite the rain, we played.", "Despite takes no of. In spite takes of.", "Despite-এর পরে of হয় না। In spite-এর পরে of হয়।", "In spite of the rain, we played."),
      slip("Despite he was ill, he came.", "Although he was ill, he came.", "A whole sentence needs although.", "পুরো sentence-এর আগে although।", "Despite being ill, he came.", "Despite the fact that he was ill, he came."),
    ],
    worked: ["___ having little money, they were happy.", "Despite", [
      ["Little money, but happy: a contrast.", "টাকা কম, তবু সুখী: উল্টো কথা।"],
      ["What follows? Having, an -ing form.", "পরে কী? Having, অর্থাৎ -ing।"],
      ["An -ing form takes despite, not although.", "-ing থাকলে despite, although নয়।"],
    ]],
    practice: `
___ the heat, they worked all day. | Despite / Although / Whereas | The heat is a noun. | The heat noun, তাই despite।
___ it was hot, they worked all day. | Although / Despite / In spite of | A whole sentence follows. | পরে পুরো sentence।
My brother loves cities, ___ I prefer the countryside. | whereas / despite / in spite of | Two facts side by side. | দুটো তথ্য পাশাপাশি।
In spite ___ his age, he runs every morning. | of / - / to | The phrase is in spite of. | কথাটা in spite of।
Despite ___ hard, she failed. | studying / studied / she studied | After despite: noun or -ing. | Despite-এর পরে noun বা -ing।
Despite the ___ that it is illegal, many people do it. | fact / reason / although | The phrase is despite the fact that. | কথাটা despite the fact that।
Even ___ he apologised, she did not forgive him. | =though | Even though is a strong although. | Even though মানে জোরালো although।
* Despite of the danger, they climbed the hill. | =Despite the danger, they climbed the hill;In spite of the danger, they climbed the hill. | Despite takes no of. | Despite-এর পরে of হয় না।
* Although the bad weather, the plane left on time. | =Despite the bad weather, the plane left on time;In spite of the bad weather, the plane left on time. | The bad weather is a noun. | The bad weather noun, তাই despite।
* While coffee is popular in Italy but tea is popular in Turkey. | =While coffee is popular in Italy, tea is popular in Turkey;Coffee is popular in Italy, but tea is popular in Turkey. | Use while or but, not both. | While অথবা but, দুটো নয়।`,
    use: t("Open a body paragraph with a while sentence: While some people value tradition, others see it as a barrier.", "Body paragraph শুরু করুন while দিয়ে: While some people value tradition, others see it as a barrier।"),
  }),
  grammar(41, {
    why: t("Why does somebody do it, and what comes of it? Causes and results are half of Task 2.", "কেন করে, আর তাতে কী হয়? কারণ আর ফল নিয়েই অর্ধেক Task 2।"),
    points: [
      point("Purpose: to, in order to, so as to + verb; so that + sentence.", "উদ্দেশ্য: to, in order to, so as to-এর পরে verb; so that-এর পরে sentence।", [
        ["She left early to catch the train.", "ট্রেন ধরতে সে আগে বেরিয়েছে।"],
        ["She left early so that she could catch the train.", "সে আগে বেরিয়েছে যাতে ট্রেন ধরতে পারে।"],
      ]),
      point("Result: so + adjective + that; such + a + noun + that.", "ফল: so + adjective + that; such + a + noun + that।", [
        ["It was so hot that we stayed inside.", "এত গরম ছিল যে ভেতরেই ছিলাম।"],
        ["It was such a hot day that we stayed inside.", "এমন গরম দিন ছিল যে ভেতরেই ছিলাম।"],
      ]),
      point("To say no purpose, use so as not to or in order not to.", "কোনো কিছু না করার উদ্দেশ্যে: so as not to, in order not to।", [["He whispered so as not to wake the baby.", "বাচ্চা যেন না জাগে তাই ফিসফিস করল।"]]),
    ],
    slips: [
      slip("I came here for learn English.", "I came here to learn English.", "Purpose with a verb takes to.", "Verb দিয়ে উদ্দেশ্য বলতে to।"),
      slip("It was so a good film that I watched it twice.", "It was such a good film that I watched it twice.", "Before a + noun use such.", "A + noun-এর আগে such।"),
    ],
    worked: ["The exam was ___ difficult ___ half the class failed.", "so, that", [
      ["After the gap: difficult, an adjective with no noun.", "Gap-এর পরে difficult, noun ছাড়া adjective।"],
      ["Adjective alone: so.", "শুধু adjective থাকলে so।"],
      ["The result comes with that.", "ফল আসে that দিয়ে।"],
    ]],
    practice: `
He saved money ___ buy a laptop. | to / for / so | A verb follows: to. | পরে verb, তাই to।
We moved closer ___ that we could hear. | so / such / as | So that + sentence. | So that-এর পরে sentence।
It was ___ a boring talk that I fell asleep. | such / so / very | A + noun takes such. | A + noun-এর আগে such।
The bag was ___ heavy that I couldn't lift it. | so / such / too | An adjective alone takes so. | শুধু adjective-এর আগে so।
She spoke quietly ___ not to disturb the others. | so as / so that / such as | So as not to + verb. | So as not to-র পরে verb।
Governments raise taxes ___ order to pay for hospitals. | in / for / by | The phrase is in order to. | কথাটা in order to।
There was so ___ noise that nobody could hear. | =much | You cannot count noise. | Noise গোনা যায় না, তাই much।
* I went to the shop for to buy milk. | =I went to the shop to buy milk. | To is enough. | শুধু to-ই যথেষ্ট।
* They were such tired that they slept at once. | =They were so tired that they slept at once. | Tired is an adjective alone: so. | শুধু adjective, তাই so।
* He hid the letter so that nobody can find it yesterday. | =He hid the letter so that nobody could find it yesterday;He hid the letter yesterday so that nobody could find it. | The past needs could. | অতীতের কথায় could।`,
    use: t("Join a cause to its result: Rents are so high that young people cannot leave home.", "কারণের সাথে ফল জুড়ুন: Rents are so high that young people cannot leave home।"),
  }),
  grammar(42, {
    why: t("Depend on, interested in, responsible for: a wrong preposition is a small but frequent mistake.", "Depend on, interested in, responsible for: ভুল preposition ছোট ভুল, কিন্তু বারবার হয়।"),
    points: [
      point("Learn the word and its preposition as one piece.", "শব্দ আর তার preposition একসাথে শিখুন।", [], {
        table: { head: ["Verb", "Adjective", "Noun"], rows: [["depend on", "good at, bad at", "a reason for"], ["listen to", "interested in", "a solution to"], ["belong to", "responsible for", "an effect on"], ["consist of", "different from", "an increase in"], ["focus on", "afraid of, proud of", "a need for"]] },
      }),
      point("Some verbs take no preposition, although Bangla makes you want one: discuss, enter, marry, reach, contact, answer.", "কিছু verb-এ preposition লাগেই না, যদিও বাংলায় মনে হয় লাগবে: discuss, enter, marry, reach, contact, answer।", [["We discussed the problem.", "আমরা সমস্যাটা নিয়ে আলোচনা করেছি।"]]),
      point("After any preposition the verb takes -ing.", "যেকোনো preposition-এর পরে verb-এ -ing।", [["She is proud of winning.", "জিতে সে গর্বিত।"]]),
    ],
    slips: [
      slip("We discussed about the plan.", "We discussed the plan.", "Discuss takes no preposition.", "Discuss-এর পরে preposition হয় না।"),
      slip("It depends of the weather.", "It depends on the weather.", "Depend takes on.", "Depend-এর সাথে on।"),
    ],
    worked: ["Parents are responsible ___ ___ (teach) good manners.", "for teaching", [
      ["Responsible takes for.", "Responsible-এর সাথে for।"],
      ["A verb after a preposition takes -ing.", "Preposition-এর পরে verb-এ -ing।"],
      ["Responsible for teaching.", "তাই: responsible for teaching।"],
    ]],
    practice: `
Success depends ___ hard work. | on / of / from | Depend on. | Depend-এর সাথে on।
Smoking has a bad effect ___ health. | on / in / to | An effect on something. | Effect-এর সাথে on।
Who is responsible ___ this mistake? | for / of / to | Responsible for. | Responsible-এর সাথে for।
We need a solution ___ this problem. | to / of / about | A solution to a problem. | Solution-এর সাথে to।
There was an increase ___ the number of visitors. | in / of / on | An increase in something. | কিসে বাড়ল বলতে in।
My opinion is different ___ yours. | from / of / to be | Different from. | Different-এর সাথে from।
A football team consists ___ eleven players. | =of | Consist of. | Consist-এর সাথে of।
* She married with a doctor. | =She married a doctor. | Marry takes no preposition. | Marry-এর পরে with হয় না।
* I am good in maths. | =I am good at maths. | Good at. | Good-এর সাথে at।
* Please contact with me by email. | =Please contact me by email. | Contact takes no preposition. | Contact verb হলে with লাগে না।`,
    use: t("Keep a list of your own wrong pairs in the Error Log. Read it before every essay.", "নিজের ভুল জোড়াগুলো ভুলের তালিকায় রাখুন। প্রতি essay-র আগে একবার পড়ুন।"),
  }),
];
