import type { Exercise } from "@/features/lessons/types";
import type { Text } from "@/lib/i18n";

import { t } from "../helpers";

/*
 * Long sentences, taken apart: who, does what, and what it means.
 * sentence | the word that is the subject / two others | the verb / two others | the same meaning / two others | why in Bangla
 */

export type LongSentence = { sentence: string; questions: { ask: Text; options: [string, string, string]; why: Text }[] };

const WHO = t("Who or what is the sentence about? The one word that the verb belongs to.", "কার বা কীসের কথা? যে শব্দের সাথে মূল verb যায়।");
const DOES = t("What is the main verb?", "মূল verb কোনটা?");
const MEANS = t("Which sentence says the same?", "কোনটা একই কথা বলে?");

export const LONG_SENTENCES: LongSentence[] = `
The decline in hedgehog numbers, which many farmers blamed on a harsh winter, was in fact caused by the loss of the hedges in which the animals nest. | decline / numbers / farmers | was caused / blamed / nest | Hedgehogs became fewer because hedges disappeared. / A hard winter killed the hedgehogs. / Farmers removed the animals from the hedges. | কমা দুটোর মাঝের অংশ বাদ দিন: The decline was caused by the loss of the hedges। Winter শুধু কৃষকদের ধারণা।
Not until the late nineteenth century did doctors begin to wash their hands between patients, a habit that earlier generations would have thought ridiculous. | doctors / generations / hands | begin / wash / thought | Doctors started washing their hands only in the late 1800s. / Doctors stopped washing their hands in the 1800s. / Earlier doctors laughed at dirty hands. | Not until ... did মানে তার আগে নয়, কেবল তখনই।
What surprised the researchers was not that the birds could count but that they remembered the answer a week later. | What surprised the researchers / the birds / the answer | was / count / remembered | The birds' memory was the real surprise. / Nobody expected the birds to count. / The researchers forgot the answer. | Not ... but: প্রথমটা নয়, দ্বিতীয়টাই আসল।
The houses built along the canal by merchants who had grown rich on sugar are now, with few exceptions, divided into small flats. | houses / merchants / flats | are divided / built / had grown | Most of the merchants' houses contain small flats today. / The merchants live in small flats today. / All the canal houses have been pulled down. | Built ... আর who ... শুধু houses আর merchants-এর পরিচয়। মূল কথা: The houses are now divided।
Far from being a modern invention, fast food was sold at street corners in ancient Rome, where few people owned a kitchen. | fast food / invention / kitchen | was sold / being / owned | Fast food is much older than people think. / The Romans invented modern cooking. / Most Romans cooked at home. | Far from being মানে একেবারেই নয়।
Had the letter arrived a day earlier, the expedition would never have left the harbour. | expedition / letter / harbour | would have left / arrived / had | The letter came too late to stop the expedition. / The expedition did not leave. / The letter came a day early. | Had the letter arrived মানে if it had arrived। আসলে আসেনি, তাই অভিযান রওনা হয়েছিল।
Although the drug appears to slow the disease, the studies that say so were paid for by the company that makes it, and some of them have never been published. | studies / drug / company | were paid for / slow / makes | There are reasons to doubt the good results. / The drug has been proved to work. / The company has published everything. | Although-এর পরে আসল কথা: গবেষণার টাকা দিয়েছে কোম্পানি নিজেই।
Rather than replacing workers, as had been widely feared, the machines changed what the workers did all day. | machines / workers / day | changed / replacing / feared | The workers kept their jobs but did other tasks. / The machines took the workers' jobs. / The workers changed the machines. | Rather than মানে এটা নয়, বরং ওটা।
Only a handful of the two thousand languages spoken on the continent are taught in schools, and fewer still are used in courts. | a handful / languages / schools | are taught / spoken / used in courts | Very few of the languages are taught, and even fewer are used in courts. / Two thousand languages are taught in schools. / Courts use more languages than schools. | Fewer still মানে তার চেয়েও কম।
The more choices shoppers were given, the less satisfied they turned out to be with what they finally bought. | they / choices / less | turned out to be / were given / bought | Too much choice made shoppers less happy. / Shoppers bought more when they had more choice. / Shoppers were given less than they wanted. | The more ..., the less ...: একটা বাড়লে আরেকটা কমে।
It is not the height of the wave but its length, which can exceed two hundred kilometres, that makes a tsunami so destructive. | length / height / wave | makes / exceed / is not | The danger comes from how long the wave is. / The danger comes from how high the wave is. / Tsunamis travel two hundred kilometres. | It is not A but B that: আসল কারণ B।
The village, once so remote that news of the war is said to have reached it only after peace had been signed, now receives a thousand visitors a day. | village / news / visitors | receives / reached / signed | A place that used to be cut off is now full of tourists. / The war began in this village. / The village has been remote since the war. | Once ... আর now ...: আগে বনাম এখন। দুই কমার মাঝের অংশ বাড়তি।
Were the glacier to melt completely, a loss that some now regard as unavoidable, the towns below would face floods first and drought later. | towns / glacier / loss | would face / melt / regard | If all the ice goes, the towns will first have too much water and then too little. / The glacier has already melted. / The towns will avoid floods. | Were the glacier to melt মানে if it melted।
Few inventions have been so quickly accepted, or so soon taken for granted, as the zip. | inventions / the zip / few | have been accepted / taken / granted | The zip became normal very fast. / The zip was accepted slowly. / Few people accepted the zip. | Few ... so ... as the zip মানে zip-এর মতো আর প্রায় কিছুই নয়।
Critics who had dismissed the painting as a clumsy copy were obliged to think again when a signature, hidden for centuries under a layer of varnish, came to light. | critics / painting / signature | were obliged / had dismissed / came to light | The critics had to change their minds. / The painting was proved to be a copy. / The critics hid the signature. | Who ... copy বাদ দিন: Critics were obliged to think again। Came to light মানে ধরা পড়ল।
That a plant can warn its neighbours of danger, an idea laughed at in the 1980s, is no longer seriously disputed. | That a plant can warn its neighbours / neighbours / an idea | is disputed / warn / laughed | Scientists now accept that plants can send warnings. / Scientists still laugh at the idea. / Plants laugh at danger. | পুরো That ... danger অংশটাই subject। No longer disputed মানে এখন সবাই মানে।
`
  .trim()
  .split("\n")
  .map((line) => {
    const [sentence, who, does, means, why] = line.split(" | ") as [string, string, string, string, string];
    const three = (text: string) => text.split(" / ") as [string, string, string];
    return {
      sentence,
      questions: [
        { ask: WHO, options: three(who), why: t(`The subject is “${three(who)[0]}”.`, `Subject হলো “${three(who)[0]}”।`) },
        { ask: DOES, options: three(does), why: t(`The main verb is “${three(does)[0]}”. The others belong to smaller parts.`, `মূল verb “${three(does)[0]}”। বাকিগুলো ছোট অংশের।`) },
        { ask: MEANS, options: three(means), why: { en: `It means: ${three(means)[0]}`, bn: why } },
      ],
    };
  });

/** Same meaning or not: the heart of Reading. The first is the same, the others change one small thing. */
export const SAME: Exercise[] = `
Hardly anyone in the village owned a car. | Very few villagers had a car. / Nobody in the village had a car. / Everyone found it hard to buy a car. | Hardly anyone = almost nobody, not nobody. | Hardly anyone মানে প্রায় কেউ না, কেউই না নয়।
The museum is open daily except on Mondays. | It is closed one day a week. / It is open on Mondays only. / It is open every day. | Except Mondays leaves six open days. | Monday বাদে বাকি ছয় দিন খোলা।
Sales more than doubled in a decade. | In ten years they grew by over 100 per cent. / They grew by exactly twice in ten years. / They doubled every ten years. | More than doubled = over 100 per cent more. | দ্বিগুণের বেশি মানে ১০০ শতাংশের বেশি বৃদ্ধি।
He denied having seen the letter. | He said that he had not seen it. / He had not seen it. / He refused to look at it. | Denied is what he said, not what is true. | Denied মানে সে অস্বীকার করেছে, সত্যি কি না জানা নেই।
The drug may cause sleepiness in some patients. | It is possible that a few patients feel sleepy. / Patients will feel sleepy. / The drug helps patients to sleep. | May and some both make the claim smaller. | May আর some দুটোই দাবিটা ছোট করে।
Unlike her brother, Ana never learnt to swim. | Her brother can swim. / Neither of them can swim. / Ana taught her brother. | Unlike shows that he is different: he learnt. | Unlike মানে ভাই আলাদা: সে শিখেছিল।
The bridge was not repaired until 1990. | The repairs came in 1990. / The bridge was repaired before 1990. / Repairs stopped in 1990. | Not until 1990 = only in 1990. | Not until 1990 মানে কেবল 1990-এ।
Most of the visitors were under thirty. | The majority were younger than thirty. / All the visitors were young. / Most visitors were thirty. | Most = the majority, not all. | Most মানে বেশির ভাগ, সবাই নয়।
The plan was abandoned for lack of money. | They gave it up because they could not pay for it. / They changed the plan to save money. / The plan lost a lot of money. | Abandon = give up. | Abandon মানে ছেড়ে দেওয়া।
Farmers were reluctant to use the new seeds. | They did not really want to use them. / They refused to use them. / They were eager to use them. | Reluctant = not willing, but it is not a refusal. | Reluctant মানে অনিচ্ছুক, প্রত্যাখ্যান নয়।
The theory has yet to be proved. | There is no proof so far. / It has already been proved. / It can never be proved. | Has yet to = not done so far. | Has yet to মানে এখনও হয়নি।
Rainfall is the chief cause of the erosion. | Rain causes more of it than anything else. / Rain is the only cause. / Rain prevents it. | Chief = main. There may be others. | Chief মানে প্রধান, একমাত্র নয়।
The two reports contradict each other. | They cannot both be right. / They agree with each other. / They were written by two people. | Contradict = say the opposite. | Contradict মানে উল্টো কথা বলা।
She is no longer in charge of the project. | Somebody else runs it now, or it has ended. / She has never run it. / She will soon run it. | No longer = before yes, now no. | No longer মানে আগে ছিল, এখন নেই।
Few of the letters have survived. | Nearly all of them are lost. / A few of them are famous. / All of them are lost. | Few without a = almost none. | A ছাড়া few মানে প্রায় নেই।
The scheme was so popular that it had to be limited. | Too many people wanted to join. / Nobody liked it because it was limited. / It became popular when it was limited. | So ... that: the limit is the result. | So ... that: সীমা দেওয়াটা ফল।
Only trained staff may open the cabinet. | Other people are not allowed to open it. / Staff may only open the cabinet. / The staff must open it. | Only stands before trained staff: nobody else. | Only বসেছে trained staff-এর আগে: আর কেউ নয়।
The city grew at the expense of the surrounding farms. | The farms lost land as the city grew. / The farms paid for the city. / The farms grew with the city. | At the expense of = with a loss for. | At the expense of মানে অন্যের ক্ষতিতে।
He was by no means the first to notice it. | Others had noticed it before him. / He was the first. / He noticed it by accident. | By no means = not at all. | By no means মানে মোটেই নয়।
Attendance is compulsory for first-year students. | They must be present. / They may be present. / They are usually present. | Compulsory = must. | Compulsory মানে বাধ্যতামূলক।
The species was once common along the coast. | It is rarer there now. / It is common there now. / It was seen there one time. | Once = in the past. | Once মানে এককালে, একবার নয়।
The results were inconclusive. | They did not give a clear answer. / They were wrong. / They were not finished. | Inconclusive = no clear conclusion. | Inconclusive মানে স্পষ্ট সিদ্ধান্ত নেই।
Apart from a short gap in 2020, the festival has been held every year. | It was missed for a short time in 2020. / It began in 2020. / It has been held every year without a break. | Apart from = except for. | Apart from মানে বাদে।
The new law was met with widespread criticism. | Many people spoke against it. / A few people liked it. / It criticised many people. | Widespread = from many people. | Widespread মানে অনেকের কাছ থেকে।
The engineer's design was ahead of its time. | People were not ready for it yet. / It was finished early. / It was old-fashioned. | Ahead of its time = too modern for then. | Ahead of its time মানে সময়ের আগে, তখনকার জন্য বেশি আধুনিক।
Tourism accounts for a third of the island's income. | One third of the money comes from visitors. / Visitors spend a third of their income. / Income from tourism fell by a third. | Accounts for = makes up. | Accounts for মানে অংশ হওয়া।
The writer takes issue with the committee's findings. | The writer disagrees with them. / The writer accepts them. / The writer reports them. | Take issue with = disagree. | Take issue with মানে দ্বিমত হওয়া।
It is doubtful whether the two men ever met. | They probably never met. / They certainly met. / They met once. | Doubtful = probably not. | Doubtful মানে সম্ভবত নয়।
The price includes everything but flights. | You pay extra for flights. / Flights are in the price. / Only flights are in the price. | Everything but = everything except. | Everything but মানে এটা ছাড়া সব।
The disease was virtually wiped out by 1975. | It had almost disappeared. / It had disappeared completely. / It began to spread. | Virtually = almost. | Virtually মানে প্রায়।
`
  .trim()
  .split("\n")
  .map((line, i) => {
    const [prompt, options, en, bn] = line.split(" | ") as [string, string, string, string];
    const list = options.split(" / ");
    return { no: i + 1, kind: "choose" as const, prompt, options: list, accepted: [list[0]!], explain: t(en, bn) };
  });
