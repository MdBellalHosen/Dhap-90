import type { ProofText } from "@/features/labs/types";

import { t } from "../helpers";

/*
 * True, False or Not Given, and the sentence that proves it.
 * Sentences are numbered from 1. statement | T, F or N | the sentence (for N: the nearest one) | why, English | why, Bangla
 */

function text(id: string, level: string, title: ProofText["title"], sentences: string, statements: string): ProofText {
  return {
    id,
    level,
    title,
    sentences: sentences.trim().split("\n").map((line) => line.trim()),
    statements: statements
      .trim()
      .split("\n")
      .map((line) => {
        const [statement, verdict, at, en, bn] = line.split(" | ").map((part) => part.trim()) as [string, "T" | "F" | "N", string, string, string];
        if (!bn) throw new Error(`A statement needs five parts: ${line}`);
        return { text: statement, verdict, at: Number(at) - 1, why: t(en, bn) };
      }),
  };
}

export const PROOFS: ProofText[] = [
  text("proof-1", "A2-B1", t("A bridge for walkers", "হাঁটার সেতু"), `
The Halden bridge was opened in 1931 by the king himself.
For more than fifty years it carried cars, buses and lorries across the river.
In 1988 a second bridge was built a kilometre to the north, and the old one was closed to motor traffic.
Cyclists and walkers may still cross it free of charge.
The council repaired the railings last year after a visitor complained.
On summer evenings the bridge is full of people who come to watch the sunset.`, `
Cars have not used the old bridge since the 1980s. | T | 3 | Closed to motor traffic in 1988 means no cars since then. | 1988-এ motor traffic বন্ধ, মানে তখন থেকে গাড়ি নেই।
Cyclists pay a small fee to cross. | F | 4 | Free of charge is the opposite of a fee. | Free of charge মানে টাকা লাগে না, উল্টো কথা।
More walkers than cyclists use the bridge. | N | 4 | Both are named, but nobody counts them. | দুটোই আছে, কিন্তু কে বেশি তা বলা নেই।
The king was present when the bridge was opened. | T | 1 | Opened by the king himself. | By the king himself মানে রাজা নিজে ছিলেন।
The new bridge stands south of the old one. | F | 3 | It is to the north. | সেটা উত্তরে।
The railings cost the council a large sum. | N | 5 | They were repaired, but no price is given. | মেরামত হয়েছে, খরচ বলা নেই।`),
  text("proof-2", "B1", t("The smell of rain", "বৃষ্টির গন্ধ"), `
Most people know the pleasant smell that rises from dry ground when the first rain falls.
Two Australian scientists gave it a name, petrichor, in 1964.
They showed that it comes partly from oils which plants release during dry weather and which collect in the soil.
Another part is made by tiny organisms in the earth.
When a drop hits the ground, small bubbles of air rise through it and throw the smell upwards, rather like the bubbles in a glass of lemonade.
Light rain does this far better than heavy rain, because heavy drops fill the soil too quickly.
Human noses are remarkably good at noticing it, even in very small amounts.`, `
The word petrichor is less than a hundred years old. | T | 2 | It dates from 1964. | শব্দটা 1964 সালের।
Plants are the only source of the smell. | F | 4 | Another part comes from tiny organisms. | আরেক অংশ আসে ক্ষুদ্র জীব থেকে।
The smell is stronger in Australia than in other countries. | N | 2 | The scientists were Australian. Nothing compares countries. | বিজ্ঞানীরা Australian, কিন্তু দেশের তুলনা নেই।
Heavy rain produces more of the smell than light rain. | F | 6 | Light rain does it far better. | হালকা বৃষ্টিতে বেশি হয়।
People can notice the smell even when there is very little of it. | T | 7 | Even in very small amounts. | খুব অল্প হলেও টের পায়।
Animals use the smell to find water. | N | 7 | Only human noses are mentioned. | শুধু মানুষের নাকের কথা আছে।`),
  text("proof-3", "B1-B2", t("Bread without an oven", "চুলা ছাড়া রুটি"), `
In parts of Iceland bread is still baked in the ground.
The dough is placed in a metal pot, which is buried about thirty centimetres deep beside a hot spring.
Nobody has to light a fire, since the sand there stays close to a hundred degrees all year round.
After twenty-four hours the pot is dug up and the bread is ready.
It is dark, heavy and slightly sweet, and it is usually eaten warm with butter.
Until the 1950s families did this because fuel was scarce and expensive.
Today it is done mainly for visitors, although a few older people claim that no oven can match the taste.`, `
The pot is left in the sand for a whole day. | T | 4 | Twenty-four hours is a whole day. | চব্বিশ ঘণ্টা মানে পুরো এক দিন।
The sand is hot only in summer. | F | 3 | It stays hot all year round. | সারা বছর গরম থাকে।
The bread contains sugar. | N | 5 | It tastes slightly sweet, but the text does not say why. | একটু মিষ্টি, কিন্তু চিনি দেওয়া হয় কি না বলা নেই।
In the past people baked this way to save money on fuel. | T | 6 | Fuel was scarce and expensive. | জ্বালানি কম আর দামি ছিল।
Most of this bread is now made for local families. | F | 7 | Mainly for visitors. | এখন মূলত পর্যটকদের জন্য।
Visitors can dig up the bread themselves. | N | 7 | It is done for visitors, but by whom is not said. | পর্যটকদের জন্য করা হয়, কে তোলে বলা নেই।`),
  text("proof-4", "B2", t("Sleeping in two halves", "দুই ভাগে ঘুম"), `
Eight hours of unbroken sleep may be a fairly recent habit.
Letters, court records and prayer books from Europe before 1800 often speak of a first and a second sleep.
People went to bed soon after dark, woke around midnight for an hour or two, and then slept again until dawn.
In the quiet time between they prayed, read, talked or visited a neighbour.
Some historians believe that street lighting and coffee houses, which made evenings longer and more attractive, slowly pushed the two sleeps together.
Others point out that the evidence comes largely from wealthier homes and should not be applied to everybody.
Whatever the truth, a person who wakes at two in the morning is not necessarily ill.`, `
Written sources suggest that people once slept in two stages. | T | 2 | Letters, court records and prayer books speak of two sleeps. | চিঠি, আদালতের নথি আর প্রার্থনার বইয়ে দুই ঘুমের কথা আছে।
People stayed in bed during the time between the two sleeps. | F | 4 | Some visited a neighbour. | কেউ কেউ প্রতিবেশীর বাড়িও যেতেন।
All historians agree about why the habit changed. | F | 5 | Only some believe it, and others have doubts. | শুধু কিছু ইতিহাসবিদ মনে করেন, অন্যদের সন্দেহ আছে।
We know less about how poor people slept. | T | 6 | The evidence comes largely from wealthier homes. | প্রমাণ বেশির ভাগ ধনী বাড়ির।
Coffee was cheaper than other drinks at the time. | N | 5 | Coffee houses are named, prices are not. | Coffee house আছে, দামের কথা নেই।
Waking in the night is a sign of illness. | F | 7 | Not necessarily ill. | অসুস্থ হওয়ার কথা নয়।`),
  text("proof-5", "B2", t("The library of seeds", "বীজের গ্রন্থাগার"), `
Inside a mountain on the island of Spitsbergen, more than a million samples of seeds lie in the cold and the dark.
The vault was opened in 2008 as an insurance for the world's food.
If a country loses its own collection through war, flood or simple neglect, it can ask for its seeds back.
This has already happened: a research centre that had to leave Syria withdrew thousands of samples in 2015 and began again in Lebanon and Morocco.
The seeds belong to those who send them, and no one else may open the boxes.
In 2016 water from melting ice entered the tunnel at the entrance, but it froze before it reached the seeds.
The tunnel has since been made watertight, and pumps have been installed in case it happens again.`, `
The vault was created to protect the world's supply of food plants. | T | 2 | An insurance for the world's food. | পৃথিবীর খাদ্যের জন্য বীমা।
Nobody has taken seeds out of the vault so far. | F | 4 | A centre withdrew thousands in 2015. | 2015 সালে হাজার হাজার নমুনা নেওয়া হয়েছে।
Norway owns all the seeds that are stored there. | F | 5 | The seeds belong to those who send them. | বীজের মালিক যারা পাঠায় তারা।
Some seeds were destroyed by water in 2016. | F | 6 | The water froze before it reached them. | পৌঁছানোর আগেই পানি জমে যায়।
The vault costs more to run than was expected. | N | 7 | Repairs are described, costs are not. | মেরামতের কথা আছে, খরচের নেই।
Something has been done to stop water from coming in again. | T | 7 | Made watertight, with pumps. | পানিরোধী করা হয়েছে, pump বসেছে।`),
  text("proof-6", "B2", t("Why cities count their trees", "শহর কেন গাছ গোনে"), `
Only a few decades ago a street tree was seen as decoration.
Now many cities keep a list in which each tree has a number, an age and even a value in money.
The value is worked out from the heat it keeps away, the rain it holds and the dust it catches.
In one study, streets with a closed roof of leaves were up to four degrees cooler on summer afternoons than streets without trees.
Critics reply that the figures are only as good as the formulas behind them.
They also fear that a tree with a price can be sold, whereas a tree that is simply loved cannot.
Even so, when builders must pay for each tree they remove, fewer are removed.`, `
Cities have always kept lists of their trees. | F | 1 | A few decades ago trees were only decoration. | কয়েক দশক আগেও গাছ ছিল শুধু সাজসজ্জা।
Trees can make a street noticeably cooler. | T | 4 | Up to four degrees cooler. | চার ডিগ্রি পর্যন্ত ঠান্ডা।
Older trees are always given a higher value. | N | 2 | Age is on the list, but its effect on value is not stated. | বয়স তালিকায় আছে, দামে তার প্রভাব বলা নেই।
Some people doubt the numbers. | T | 5 | Critics question the formulas. | সমালোচকেরা সূত্র নিয়ে প্রশ্ন তোলেন।
Charging builders has had no effect. | F | 7 | Fewer trees are removed. | কম গাছ কাটা হয়।
Most citizens support the idea of giving trees a price. | N | 6 | Critics are mentioned, citizens in general are not. | সমালোচকদের কথা আছে, সাধারণ মানুষের মত নেই।`),
  text("proof-7", "B2-C1", t("The cost of a free lunch", "বিনামূল্যে দুপুরের খাবার"), `
When Finland began to give every pupil a free school meal in 1948, the country was still poor and recovering from war.
The aim was not charity but attendance: children who were fed came to school.
Pupils helped to grow and gather part of the food, a custom that lasted well into the 1960s.
Supporters of the system like to say that it pays for itself, since healthy children learn more and later earn more.
The claim is difficult to test, because Finland changed much else in its schools during the same years.
What can be measured is that hardly any Finnish pupil goes home hungry, and that the meal costs the state less than three euros a day.
Several richer countries have looked at the scheme and decided that they cannot afford it.`, `
Finland introduced free school meals when it was wealthy. | F | 1 | It was still poor. | তখন দেশটা গরিব ছিল।
The main purpose was to make children attend school. | T | 2 | Not charity but attendance. | উদ্দেশ্য দান নয়, উপস্থিতি।
Parents had to pay for a part of the meal. | N | 3 | Pupils helped to grow food. Parents are not mentioned. | ছাত্ররা খাবার ফলাত। বাবা-মায়ের কথা নেই।
It has been proved that the meals pay for themselves. | F | 5 | The claim is difficult to test. | দাবিটা যাচাই করা কঠিন।
Free meals were the only change in Finnish schools at that time. | F | 5 | Finland changed much else. | আরও অনেক কিছু বদলেছিল।
Some wealthy countries have rejected the idea because of its price. | T | 7 | They decided that they cannot afford it. | তারা বলেছে সামর্থ্য নেই।`),
  text("proof-8", "C1", t("A map that lies", "যে map মিথ্যা বলে"), `
No flat map can be entirely true, for the surface of a ball will not lie flat without being stretched.
The map that hangs in most classrooms was designed in 1569 for sailors, who needed straight lines on paper to be straight courses at sea.
To achieve this, Mercator had to enlarge the regions near the poles, so that Greenland looks as big as Africa although it would fit into it fourteen times.
He never pretended otherwise, and for navigation the map is excellent.
The trouble began when it left the ship and entered the school.
Maps that show areas correctly have existed for well over a century, yet they distort shapes, which many people find even more disturbing.
Perhaps the only remedy is to show children several maps and ask them what each one hides.`, `
It is impossible to draw a flat map without any errors. | T | 1 | No flat map can be entirely true. | কোনো সমতল map পুরো সত্যি হতে পারে না।
Mercator hoped that his map would be used in schools. | N | 5 | It entered the school later. What he hoped is not said. | পরে স্কুলে এসেছে। তিনি কী আশা করেছিলেন বলা নেই।
Greenland is in reality far smaller than Africa. | T | 3 | It would fit into Africa fourteen times. | Africa-র ভেতরে চৌদ্দবার আঁটে।
Mercator hid the weakness of his map from its users. | F | 4 | He never pretended otherwise. | তিনি কখনও লুকাননি।
Maps with correct areas were invented recently. | F | 6 | They have existed for well over a century. | এক শতাব্দীরও বেশি আগে থেকে আছে।
The writer thinks that children should see more than one kind of map. | T | 7 | Show children several maps. | শিশুদের কয়েকটা map দেখানো উচিত।`),
];
