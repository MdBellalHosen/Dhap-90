import type { ParaphraseSet } from "@/features/labs/types";

import { t } from "../helpers";
import { exercises } from "../lessons/format";

/* The same idea in other words: for the first sentence of an essay, and for finding answers in Reading. */

export const PARAPHRASE: ParaphraseSet[] = [
  {
    id: "synonyms",
    level: "A2-B1",
    title: t("Change the words", "শব্দ বদলানো"),
    rule: t("Use another word with the same meaning, but only if it fits the sentence. Big is not always large: a big mistake, a large number.", "একই অর্থের অন্য শব্দ নিন, তবে sentence-এ মানানসই হলে তবেই। Big সবসময় large নয়: a big mistake, a large number।"),
    exercises: exercises(`
Many people think that cars are necessary. | A lot of people believe that we need cars. / Many people think that cars are expensive. / Few people believe that we need cars. | Think becomes believe, and necessary becomes need. | Think হয়েছে believe, necessary হয়েছে need।
Children spend a lot of time online. | Young people are on the internet for many hours. / Children waste their time online. / Children should spend less time online. | Waste and should add an opinion that is not there. | Waste আর should একটা বাড়তি মত ঢোকায়, যা মূল কথায় নেই।
The price of food has increased. | Food has become more expensive. / Food is expensive. / The price of food will increase. | Has become keeps the change that has already happened. | Has become দিয়ে ঘটে যাওয়া পরিবর্তনটা থাকে।
The government should help poor families. | Families with little money should get support from the state. / The government helps poor families. / Poor families should help the government. | Should has to stay: it is advice, not a fact. | Should থাকতেই হবে: এটা পরামর্শ, তথ্য নয়।
Most students live near the college. | The majority of students have homes close to the college. / All students live near the college. / Most colleges are near the students. | Most is the majority, not all. | Most মানে majority, all নয়।
It is hard to find a job in a small town. | Finding work in a small town is difficult. / It is hard to work in a small town. / There are no jobs in small towns. | Hard to find is not the same as no jobs. | খুঁজে পাওয়া কঠিন মানে নেই নয়।
Exercise is good for your health. | Physical activity keeps you healthy. / Exercise makes you thin. / Healthy people exercise. | Only the first says what the sentence says. | শুধু প্রথমটাই মূল কথা বলে।
He rarely eats meat. | He hardly ever eats meat. / He never eats meat. / He does not like meat. | Rarely is almost never, but not never. | Rarely মানে প্রায় কখনোই না, কিন্তু একেবারে না নয়।`),
    free: [
      { from: "Many young people leave their villages to find work.", to: "A large number of young adults move away from the countryside in search of a job." },
      { from: "Fast food is popular because it is cheap.", to: "People like fast food since it does not cost much." },
      { from: "Some people think that homework is useless.", to: "There are those who believe that homework has no value." },
    ],
  },
  {
    id: "forms",
    level: "B1",
    title: t("Change the form of a word", "শব্দের রূপ বদলানো"),
    rule: t("A verb can become a noun, and a noun an adjective: pollute, pollution, polluted. Then the sentence around it changes too.", "Verb থেকে noun, noun থেকে adjective হয়: pollute, pollution, polluted। তখন চারপাশের sentence-ও বদলায়।"),
    exercises: exercises(`
Cities grow quickly. → The ___ of cities is rapid. | =growth | The verb grow has the noun growth. | Grow থেকে noun হয় growth।
The factory pollutes the river. → The factory causes river ___. | =pollution | The verb pollute has the noun pollution. | Pollute থেকে noun হয় pollution।
She decided to study abroad. → She made a ___ to study abroad. | =decision | We make a decision. | Make-এর সাথে decision বসে।
The two schools are very different. → There is a big ___ between the two schools. | =difference | Different becomes difference, with between. | Different থেকে difference, সাথে between।
People depend on their phones. → People are ___ on their phones. | =dependent | Depend on, but dependent on. Be careful with the ending -ent. | Depend on থেকে dependent on। শেষে -ent।
Prices rose sharply. → There was a sharp ___ in prices. | =rise;increase | The adverb sharply becomes the adjective sharp. | Adverb sharply হয়েছে adjective sharp।
The medicine is effective. → The medicine has a good ___. | =effect | Effective is the adjective, effect the noun. | Effective adjective, effect noun।
It is important to read. → The ___ of reading is clear. | =importance | Important becomes importance. | Important থেকে importance।`),
    free: [
      { from: "The number of tourists increased quickly.", to: "There was a rapid increase in the number of tourists." },
      { from: "If people are educated, they earn more.", to: "Education leads to higher incomes." },
      { from: "The new road helped the town to develop.", to: "The new road contributed to the development of the town." },
    ],
  },
  {
    id: "grammar",
    level: "B1-B2",
    title: t("Change the grammar", "গঠন বদলানো"),
    rule: t("Turn an active sentence into a passive one, begin with It is, or join two sentences. The words may stay, the shape is new.", "Active থেকে passive করুন, It is দিয়ে শুরু করুন, বা দুটো sentence জোড়া দিন। শব্দ একই থাকতে পারে, গঠন নতুন।"),
    exercises: exercises(`
People throw away too much food. → Too much food ___ thrown away. | =is | Food is the new subject, and it is singular. | নতুন subject food, একবচন, তাই is।
They will build a new bridge. → A new bridge will ___ built. | =be | Will plus be plus the third form. | Will + be + তৃতীয় রূপ।
Learning a language is not easy. → ___ is not easy to learn a language. | =It | It stands at the start, and the real subject comes later. | শুরুতে It, আসল subject পরে।
Although it rained, they played. → They played in ___ of the rain. | =spite | In spite of takes a noun, although takes a sentence. | In spite of-এর পরে noun, although-এর পরে sentence।
The bus was late, so we missed the film. → We missed the film ___ the bus was late. | =because;as;since | The reason now comes second. | কারণটা এখন পরে এসেছে।
No other city is bigger than Dhaka in this country. → Dhaka is the ___ city in this country. | =biggest;largest | Nothing is bigger, so it is the biggest. | এর চেয়ে বড় নেই, তাই এটাই biggest।
You cannot enter if you have no ticket. → You cannot enter ___ a ticket. | =without | If you have no becomes without. | If you have no হয়েছে without।
This is the first time I have flown. → I have ___ flown before. | =never;not | First time means never before. | প্রথমবার মানে আগে কখনো না।`),
    free: [
      { from: "Teachers give students too many tests.", to: "Students are given too many tests." },
      { from: "We must protect these forests.", to: "It is essential that these forests are protected." },
      { from: "The film was long but people enjoyed it.", to: "Despite its length, the film was enjoyed by the audience." },
    ],
  },
  {
    id: "questions",
    level: "B2-C1",
    title: t("The first sentence of an essay", "Essay-র প্রথম sentence"),
    rule: t("The examiner does not count words copied from the question. Say what the question is about in your own words, and keep its exact meaning: some people, should and all must not disappear.", "প্রশ্ন থেকে হুবহু নেওয়া শব্দ examiner গোনেন না। প্রশ্নের বিষয়টা নিজের ভাষায় বলুন, কিন্তু অর্থ ঠিক রাখুন: some people, should, all যেন হারিয়ে না যায়।"),
    exercises: exercises(`
Some people think that museums should be free. | It is sometimes argued that there should be no charge for entering a museum. / Museums are free for some people. / Everyone agrees that museums should be free. | Some people think becomes it is sometimes argued. | Some people think হয়েছে it is sometimes argued।
More and more people work from home. | The number of employees who do their jobs from home is growing. / Most people now work from home. / More people want to work from home. | Growing is not the same as most. | বাড়ছে মানে বেশির ভাগ নয়।
Children should learn to manage money at school. | Schools ought to teach pupils how to handle money. / Children learn about money at school. / Schools should give children money. | Should becomes ought to, and manage becomes handle. | Should হয়েছে ought to, manage হয়েছে handle।
Traditional shops are disappearing. | Old-fashioned shops are becoming fewer and fewer. / Traditional shops have gone. / People do not like traditional shops. | Are disappearing is a change that is still going on. | Are disappearing মানে পরিবর্তনটা এখনও চলছে।
Is this a positive or a negative development? | This essay will consider whether this trend is beneficial. / This trend is very positive. / There are many developments. | The task asks you to judge, so the first sentence says what you will judge. | প্রশ্ন বিচার করতে বলেছে, তাই কী বিচার করবেন সেটাই বলুন।
Governments should spend more on trains than on roads. | Public money should go to railways rather than to roads. / Governments should spend money on trains and roads. / Trains are better than roads. | The comparison has to stay. | তুলনাটা থাকতেই হবে।`),
    free: [
      { from: "Every student should learn to cook before leaving secondary school.", to: "It has been suggested that no young person should finish school without knowing how to prepare a meal." },
      { from: "People in many countries sleep less than people did thirty years ago.", to: "Compared with three decades ago, the average night's sleep has become shorter in much of the world." },
      { from: "Large cities are the best places for young people to live.", to: "Many believe that young adults are better off in a big city than anywhere else." },
    ],
  },
];
