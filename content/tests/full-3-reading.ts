import type { ReadingSection } from "@/features/tests/types";

import { features, flow, information, mcq, moved, notes, reading, sentences, tfng, whichText, wordBank, ynng } from "./write";

/* Full Test 3, Reading: Academic, then General Training. */

const tin = reading(
  1,
  "The box that fed the world",
  `
Armies have always marched more slowly than their bread went bad. At the end of the eighteenth century the French government offered a prize of twelve thousand francs to anyone who could find a way of keeping food fresh for its soldiers and sailors. Nicolas Appert, who made sweets in Paris, worked on the problem for about fifteen years. He filled thick glass bottles with soup, vegetables or milk, closed them with a cork, and boiled them for hours in a pan of water. Months later the food was still good. Appert could not explain why, and nobody else could either. In 1810 he received the money, on condition that he described his method in a book that everyone could buy. | সেনাবাহিনীর হাঁটার চেয়ে রুটি নষ্ট হয়েছে সবসময় তাড়াতাড়ি। আঠারো শতকের শেষে ফরাসি সরকার বারো হাজার franc পুরস্কার ঘোষণা করে, যে সৈনিক আর নাবিকদের খাবার টাটকা রাখার উপায় বের করবে তার জন্য। Paris-এর মিষ্টি নির্মাতা Nicolas Appert প্রায় পনেরো বছর এ নিয়ে কাজ করেন। মোটা কাচের বোতলে soup, সবজি বা দুধ ভরে cork দিয়ে বন্ধ করতেন, তারপর পাত্রের পানিতে ঘণ্টার পর ঘণ্টা ফোটাতেন। কয়েক মাস পরেও খাবার ভালো থাকত। কেন, তা Appert বোঝাতে পারেননি, আর কেউও পারেনি। ১৮১০-এ টাকাটা পান, এই শর্তে যে পদ্ধতিটা এমন বইয়ে লিখবেন যা সবাই কিনতে পারে।
Glass is heavy, however, and it breaks. In the same year a British merchant, Peter Durand, was granted the rights to a similar method that used "vessels of glass, pottery, tin or other metals". He did not want to become a manufacturer himself, and sold his rights to an engineer called Bryan Donkin. By 1813 Donkin and his partners were running a small factory in the south of London, and they were clever salesmen. They sent samples to generals and had a tin of beef served to the royal family, whose approval they then printed in their letters to the navy. | তবে কাচ ভারী, আর ভাঙে। একই বছর ব্রিটিশ ব্যবসায়ী Peter Durand একই রকম এক পদ্ধতির স্বত্ব পান, যাতে ব্যবহার হতো "vessels of glass, pottery, tin or other metals"। নিজে নির্মাতা হতে চাননি, স্বত্ব বিক্রি করেন Bryan Donkin নামের এক প্রকৌশলীর কাছে। ১৮১৩-র মধ্যে Donkin ও তাঁর অংশীদাররা দক্ষিণ London-এ ছোট একটা কারখানা চালাচ্ছিলেন, আর তাঁরা ছিলেন চতুর বিক্রেতা। সেনাপতিদের নমুনা পাঠান, রাজপরিবারের সামনে এক টিন গরুর মাংস পরিবেশন করান, আর তাঁদের প্রশংসা নৌবাহিনীকে লেখা চিঠিতে ছেপে দেন।
The early tins were made entirely by hand. A worker bent a sheet of iron, which had been covered with tin against rust, around a wooden form and closed the side with melted metal. Then he fixed the bottom, filled the tin through a small hole in the lid, boiled it, and finally sealed the hole. A skilled man could finish about ten in a day. The walls were so thick that an empty tin could weigh more than the meat inside it. On the label of one of them, sailors were advised to cut round the top with a chisel and a hammer. Machines changed this only slowly. In the eighteen forties a press was introduced that stamped the tops and bottoms out of a sheet, and by the end of the century the sides were being folded together instead of melted. A factory could then make thousands in the time that one man had needed for ten. | প্রথম দিকের টিন পুরোটাই হাতে তৈরি। মরচে ঠেকাতে টিনের প্রলেপ দেওয়া লোহার পাত শ্রমিক কাঠের ছাঁচে বাঁকিয়ে পাশটা গলানো ধাতু দিয়ে বন্ধ করত। তারপর তলা লাগাত, ঢাকনার ছোট ফুটো দিয়ে ভরত, ফোটাত, শেষে ফুটোটা আটকে দিত। দক্ষ একজন দিনে প্রায় দশটা শেষ করতে পারত। দেয়াল এত মোটা ছিল যে খালি টিনের ওজন ভেতরের মাংসের চেয়ে বেশি হতে পারত। একটার label-এ নাবিকদের বলা হয়েছিল ছেনি আর হাতুড়ি দিয়ে ওপরটা চারদিকে কাটতে। যন্ত্র এটা বদলায় ধীরে। ১৮৪০-এর দশকে এমন press আসে যা পাত থেকে ওপর-নিচ কেটে বের করে, আর শতকের শেষে পাশগুলো গলানোর বদলে ভাঁজ করে জোড়া হচ্ছিল। যে সময়ে একজনের দশটা লাগত, কারখানা তখন হাজার হাজার বানাতে পারত।
For several decades tinned food was a luxury. It was bought by explorers and by rich families who wanted to surprise their guests, since an ordinary worker would have had to spend a third of his weekly rent on a single tin of peas. Its reputation then suffered a heavy blow. In 1852 inspectors at the harbour of Portsmouth opened several hundred tins that had been delivered to the navy by the cheapest supplier. Most of the meat was rotten, and the smell was so strong that the men had to cover the floor with chemicals before they could go on. The story filled the newspapers, and for years many people refused to touch anything from a tin. | কয়েক দশক টিনের খাবার ছিল বিলাসিতা। কিনত অভিযাত্রীরা আর ধনী পরিবার, যারা অতিথিকে চমক দিতে চাইত, কারণ এক টিন মটরশুঁটির জন্য সাধারণ শ্রমিককে সপ্তাহের ভাড়ার এক-তৃতীয়াংশ দিতে হতো। তারপর সুনামে বড় আঘাত লাগে। ১৮৫২-তে Portsmouth বন্দরে পরিদর্শকরা সবচেয়ে সস্তা সরবরাহকারীর দেওয়া কয়েকশো টিন খোলেন। বেশির ভাগ মাংস পচা, গন্ধ এত তীব্র যে কাজ চালিয়ে যেতে মেঝেতে রাসায়নিক ছড়াতে হয়। খবরের কাগজ ভরে যায় এ গল্পে, আর বহু বছর অনেকে টিনের কিছু ছুঁতেই চাইত না।
What had gone wrong became clear only later. The supplier had begun to use larger tins, and the heat had not reached the middle of them. In the eighteen sixties Louis Pasteur showed that food goes bad because of tiny living things, and that heat kills them. At last the makers knew what they were doing, and how long they had to do it. Just how well the method works was proved in 1939, when scientists in London opened a tin of veal that had travelled to the Arctic and back in 1824. They fed the meat to rats and a cat, and the animals enjoyed it without any harm. | কী ভুল হয়েছিল তা পরিষ্কার হয় অনেক পরে। সরবরাহকারী বড় টিন ব্যবহার শুরু করেছিল, আর তাপ মাঝখান পর্যন্ত পৌঁছায়নি। ১৮৬০-এর দশকে Louis Pasteur দেখান, খাবার নষ্ট হয় অতি ক্ষুদ্র জীবের কারণে, আর তাপ তাদের মারে। অবশেষে নির্মাতারা জানলেন কী করছেন, আর কতক্ষণ করতে হবে। পদ্ধতিটা কত ভালো, তার প্রমাণ মেলে ১৯৩৯-এ, যখন London-এর বিজ্ঞানীরা এমন এক টিন বাছুরের মাংস খোলেন যা ১৮২৪-এ Arctic ঘুরে এসেছিল। মাংসটা ইঁদুর আর এক বিড়ালকে খাওয়ান, প্রাণীগুলো মজা করে খায়, কোনো ক্ষতি হয়নি।
Strangest of all, perhaps, is how long it took to invent something to open the thing with. For almost half a century people used knives, stones and, in war, the points of their bayonets. Only when the walls had become thinner did a simple tool make sense. The first was sold in the eighteen fifties; it looked like a bent spear and was so dangerous that grocers preferred to open the tins for their customers in the shop. The familiar opener with a cutting wheel followed in 1870. As for the small ring that makes every tool unnecessary, it is said to go back to an American engineer who found himself at a picnic in 1959 with plenty to drink and nothing to open it with. He ended up using the bumper of his car. | সবচেয়ে অদ্ভুত হয়তো এই যে, জিনিসটা খোলার কিছু উদ্ভাবন করতে কত সময় লেগেছে। প্রায় অর্ধশতক মানুষ ব্যবহার করেছে ছুরি, পাথর, আর যুদ্ধে bayonet-এর ডগা। দেয়াল পাতলা হওয়ার পরই সহজ একটা যন্ত্রের মানে হলো। প্রথমটা বিক্রি হয় ১৮৫০-এর দশকে; দেখতে বাঁকা বর্শার মতো, এত বিপজ্জনক যে মুদিরা দোকানেই ক্রেতার টিন খুলে দিতে চাইতেন। কাটার চাকাওয়ালা চেনা opener আসে ১৮৭০-এ। আর যে ছোট আংটা সব যন্ত্র অদরকারি করে দেয়, তার শুরু নাকি এক মার্কিন প্রকৌশলীর হাতে, যিনি ১৯৫৯-এ এক picnic-এ গিয়ে দেখেন পানীয় প্রচুর, খোলার কিছু নেই। শেষে কাজে লাগান গাড়ির bumper।
`,
  [
    tfng(`
1 Appert understood why his method worked. | FALSE | Appert could not explain why, and nobody else could either. | The explanation came with Pasteur, fifty years later. | ব্যাখ্যা আসে পঞ্চাশ বছর পরে, Pasteur-এর সাথে।
2 Appert had to make his discovery public in order to get the prize. | TRUE | on condition that he described his method in a book that everyone could buy | On condition that: only if he did so. | On condition that মানে এই শর্তে।
3 Peter Durand opened a factory in London. | FALSE | He did not want to become a manufacturer himself, and sold his rights to an engineer | The factory belonged to Donkin and his partners. | কারখানা ছিল Donkin আর তাঁর অংশীদারদের।
4 The royal family paid for the beef that it was served. | NOT GIVEN | had a tin of beef served to the royal family | We read that they liked it, not who paid. | তাঁদের ভালো লেগেছিল লেখা আছে, কে টাকা দিয়েছে তা নয়।
5 In its first decades, tinned food was too expensive for most workers. | TRUE | an ordinary worker would have had to spend a third of his weekly rent on a single tin of peas | It was a luxury. | ওটা ছিল বিলাসিতা।
6 The meat that was opened in 1939 was no longer safe to eat. | FALSE | the animals enjoyed it without any harm | Without any harm means that it was safe. | কোনো ক্ষতি হয়নি মানে নিরাপদ ছিল।
`),
    flow(
      "wordFromPassage",
      "How the first tins were made",
      `
A sheet of {7} was bent around a form of wood
The side was closed, and the bottom was fixed
The food was put in through a {8} in the lid
The tin was heated in water, and the opening was closed
`,
      `
7 | iron | A worker bent a sheet of iron, which had been covered with tin against rust | Tin was only the thin cover. | Tin ছিল শুধু পাতলা প্রলেপ।
8 | hole | filled the tin through a small hole in the lid | The hole was sealed at the end. | ফুটোটা শেষে আটকে দেওয়া হতো।
`,
    ),
    notes(
      "wordFromPassage",
      "Problems and answers",
      `
In 1852 the navy found that most of the {9} in hundreds of tins was bad
Reason: in larger tins the {10} had not got to the centre
Pasteur explained that food is spoiled by very small {11} things
Early openers were dangerous, so {12} opened tins in their shops
From 1870 there were openers with a {13} that cuts
`,
      `
9 | meat | Most of the meat was rotten | Rotten means gone bad. | Rotten মানে পচা।
10 | heat | the heat had not reached the middle of them | "Reached the middle" becomes "got to the centre". | "Reached the middle" হয়েছে "got to the centre"।
11 | living | food goes bad because of tiny living things | Tiny living things: what we call bacteria. | Tiny living things: যাকে আমরা bacteria বলি।
12 | grocers | grocers preferred to open the tins for their customers in the shop | A grocer sells food. | Grocer মানে মুদি।
13 | wheel | The familiar opener with a cutting wheel followed in 1870. | "A cutting wheel" becomes "a wheel that cuts". | "A cutting wheel" হয়েছে "a wheel that cuts"।
`,
    ),
  ],
);

const queues = reading(
  2,
  "The science of waiting in line",
  `
A: In 1909 a young Danish engineer, Agner Krarup Erlang, published a paper that hardly anyone noticed. He worked for the telephone company of Copenhagen, where every call had to be connected by hand, and his employers wanted to know how many lines and how many women at the switchboard a town would need. Erlang saw that calls do not arrive one after the other like soldiers. They come in bunches, with gaps in between, and a company that plans for the average will keep its customers waiting. His formulas are still in use today, not only for telephones but for hospitals, airports and the servers of the internet. | ১৯০৯-এ তরুণ Danish প্রকৌশলী Agner Krarup Erlang একটা গবেষণাপত্র ছাপেন, যা প্রায় কারও নজরে পড়েনি। কাজ করতেন Copenhagen-এর telephone company-তে, যেখানে প্রতিটা call হাতে জোড়া দিতে হতো, আর মালিকরা জানতে চাইতেন একটা শহরে কয়টা line আর switchboard-এ কয়জন নারী লাগবে। Erlang দেখলেন call সৈনিকের মতো একের পর এক আসে না। আসে দলে দলে, মাঝে ফাঁক দিয়ে, আর যে company গড় ধরে পরিকল্পনা করে সে ক্রেতাদের অপেক্ষা করাবে। তাঁর সূত্র আজও চলে, শুধু telephone-এ নয়, হাসপাতাল, বিমানবন্দর আর internet-এর server-এও।
B: One of the results that surprise people most concerns shops. Imagine three cash desks, each with its own line. However carefully you choose, one of the other two will move faster in two cases out of three, and that is the one you will remember. If, on the other hand, all customers stand in a single long line and the first one goes to whichever desk is free, nobody can be overtaken, and the waiting time is shorter on average as well, because no desk ever stands idle while people wait at another. Banks and airports adopted the single line in the nineteen sixties and seventies. Supermarkets have been slower, partly because a long line frightens customers at the door. They prefer to open another desk as soon as three or four people are waiting, and they have put sweets and magazines beside the desks, which fill the time and the basket at the same moment. | যে ফলগুলো মানুষকে সবচেয়ে অবাক করে তার একটা দোকান নিয়ে। তিনটা টাকা দেওয়ার desk ভাবুন, প্রতিটার নিজের লাইন। যত ভেবেই বাছুন, তিনবারে দুবার বাকি দুটোর একটা দ্রুত এগোবে, আর ওটাই আপনার মনে থাকবে। অন্যদিকে সব ক্রেতা যদি একটা লম্বা লাইনে দাঁড়ান আর প্রথমজন যে desk খালি সেখানে যান, তাহলে কেউ কাউকে ডিঙাতে পারে না, আর গড় অপেক্ষাও কমে, কারণ এক desk-এ মানুষ অপেক্ষা করছে অথচ আরেকটা খালি, এমন কখনো হয় না। ব্যাংক আর বিমানবন্দর এক লাইন চালু করে ষাট ও সত্তরের দশকে। Supermarket ধীর, কিছুটা এই কারণে যে লম্বা লাইন দরজাতেই ক্রেতাকে ভয় দেখায়। তিন-চারজন দাঁড়ালেই তারা বরং আরেকটা desk খোলে, আর desk-এর পাশে রেখেছে চকলেট ও magazine, যা একই সাথে সময় আর ঝুড়ি দুটোই ভরে।
C: Mathematics, however, is only half of the story, for a minute by the clock is not the same as a minute in the mind. Richard Larson of the Massachusetts Institute of Technology, who is known to his colleagues as Doctor Queue, likes to tell of an airport in Houston. Passengers there complained about the long wait for their luggage. The airport employed more people, and the wait fell to eight minutes, but the complaints went on. So the planes were directed to gates that lay further away. Passengers now had to walk six times as far, the suitcases were waiting for them when they arrived, and the complaints stopped almost completely. | তবে গণিত গল্পের অর্ধেক মাত্র, কারণ ঘড়ির এক মিনিট আর মনের এক মিনিট এক নয়। Massachusetts Institute of Technology-র Richard Larson, সহকর্মীদের কাছে যাঁর নাম Doctor Queue, Houston-এর এক বিমানবন্দরের গল্প বলতে ভালোবাসেন। যাত্রীরা মালপত্রের জন্য লম্বা অপেক্ষার অভিযোগ করত। বিমানবন্দর বেশি লোক নেয়, অপেক্ষা নামে আট মিনিটে, তবু অভিযোগ চলে। তখন বিমানগুলোকে দূরের gate-এ পাঠানো হয়। যাত্রীদের এখন ছয় গুণ হাঁটতে হয়, পৌঁছে দেখে suitcase অপেক্ষা করছে, আর অভিযোগ প্রায় পুরোপুরি বন্ধ।
D: The story agrees with what David Maister, a teacher at the Harvard Business School, wrote in 1985. Time that is filled with something feels shorter than empty time, he observed, and a wait seems longer when one does not know how long it will last or why it is happening. That is why amusement parks tell visitors that they will reach the front in forty minutes, and then, quite deliberately, let them in after thirty. People who ought to be angry about half an hour of their lives go in feeling that they have been given a present. Hospitals have learned the same lesson in a more honest way. Where patients are told every quarter of an hour how many people are in front of them, and that an urgent case has just arrived, far fewer of them lose their temper, even though they are seen no sooner. | গল্পটা মেলে Harvard Business School-এর শিক্ষক David Maister ১৯৮৫-তে যা লিখেছিলেন তার সাথে। তিনি খেয়াল করেন, কিছু দিয়ে ভরা সময় খালি সময়ের চেয়ে ছোট লাগে, আর কতক্ষণ বা কেন অপেক্ষা তা না জানলে সময় বেশি লম্বা লাগে। তাই amusement park দর্শকদের বলে চল্লিশ মিনিটে সামনে পৌঁছাবেন, তারপর ইচ্ছা করেই ত্রিশ মিনিটে ঢুকতে দেয়। জীবনের আধা ঘণ্টা নিয়ে যাদের রাগ করার কথা, তারা ঢোকে উপহার পাওয়ার অনুভূতি নিয়ে। হাসপাতালগুলো একই শিক্ষা নিয়েছে আরও সৎভাবে। যেখানে রোগীদের পনেরো মিনিট পরপর বলা হয় সামনে কয়জন আছে, আর জরুরি একজন সবে এসেছে, সেখানে অনেক কম মানুষ মেজাজ হারায়, যদিও ডাক্তার দেখানো আগে হয় না।
E: The end matters more than the rest. Ziv Carmon and the Nobel prize winner Daniel Kahneman asked people to tell them, again and again, how they felt while they were moving forward in a line. Those who had waited for a long time, but had seen the line speed up just before their turn, remembered the experience as a good one. Others, whose line had been quick at first and slow at the end, went home annoyed, although they had spent less time in it. Memory, it seems, does not count minutes. It takes a picture of the last few. | বাকি সবকিছুর চেয়ে শেষটা বেশি জরুরি। Ziv Carmon আর Nobel বিজয়ী Daniel Kahneman লাইনে এগোনোর সময় মানুষকে বারবার জিজ্ঞেস করেন কেমন লাগছে। যারা অনেকক্ষণ অপেক্ষা করেছে, কিন্তু নিজের পালার ঠিক আগে লাইনটা দ্রুত হতে দেখেছে, তারা অভিজ্ঞতাটা ভালো বলে মনে রেখেছে। অন্যদের লাইন প্রথমে দ্রুত, শেষে ধীর ছিল, তারা বিরক্ত হয়ে বাড়ি গেছে, যদিও সময় কম লেগেছে। মনে হয় স্মৃতি মিনিট গোনে না। শেষের কয়েকটার ছবি তুলে রাখে।
F: Above all, a line is a small society with a single law: whoever comes first is served first. Experiments in which an actor pushed in near the front have shown that the person directly behind him usually protests, while those further back only sigh, although they all lose the same amount of time. Modern technology is now putting this law to the test. Passengers can buy the right to pass the others, and a visitor to a theme park may hold a place on his telephone while he eats an ice cream. Nobody has to stand any more. Whether it will still feel fair when we can no longer see who is in front of us, the mathematicians cannot say. | সবচেয়ে বড় কথা, লাইন হলো ছোট একটা সমাজ, আইন একটাই: যে আগে আসে সে আগে পায়। এক অভিনেতা সামনের দিকে ঢুকে পড়ার পরীক্ষায় দেখা গেছে, ঠিক পেছনের জন সাধারণত প্রতিবাদ করে, আরও পেছনেররা শুধু দীর্ঘশ্বাস ফেলে, যদিও সবারই সমান সময় নষ্ট হয়। আধুনিক প্রযুক্তি এখন এই আইনকে পরীক্ষায় ফেলছে। যাত্রী অন্যদের পার হওয়ার অধিকার কিনতে পারে, আর theme park-এর দর্শক ice cream খেতে খেতে phone-এ জায়গা ধরে রাখতে পারে। কাউকে আর দাঁড়াতে হয় না। সামনে কে আছে তা যখন আর দেখা যাবে না, তখনও কি এটা ন্যায্য লাগবে, গণিতবিদরা তা বলতে পারেন না।
`,
  [
    information(
      "F",
      `
14 an example of giving people false information on purpose | D | tell visitors that they will reach the front in forty minutes, and then, quite deliberately, let them in after thirty | Deliberately means on purpose. | Deliberately মানে ইচ্ছা করে।
15 a reason why some businesses do not change their system | B | partly because a long line frightens customers at the door | Supermarkets are afraid of losing customers. | Supermarket ক্রেতা হারানোর ভয় পায়।
16 a description of how people react to unfair behaviour | F | the person directly behind him usually protests, while those further back only sigh | An actor pushed in, which is unfair. | এক অভিনেতা ঢুকে পড়ে, যা অন্যায়।
17 a method that was developed for one field and is now used in many | A | not only for telephones but for hospitals, airports and the servers of the internet | It was developed for telephones. | এটা তৈরি হয়েছিল telephone-এর জন্য।
18 an improvement that did not make people happier | C | the wait fell to eight minutes, but the complaints went on | The wait was shorter, but people still complained. | অপেক্ষা কমেছে, তবু অভিযোগ ছিল।
`,
    ),
    features(
      ["Match each statement with the correct person.", "কোন কথাটা কার?"],
      `
Agner Krarup Erlang
Richard Larson
David Maister
Ziv Carmon and Daniel Kahneman
`,
      `
19 People dislike waiting more when they do not know the reason. | C | a wait seems longer when one does not know how long it will last or why it is happening | "Why it is happening" is the reason. | "Why it is happening" মানে কারণ।
20 The last part of a wait decides how we remember it. | D | had seen the line speed up just before their turn, remembered the experience as a good one | The end matters more than the rest. | বাকির চেয়ে শেষটা বেশি জরুরি।
21 Demand does not come regularly. | A | They come in bunches, with gaps in between | Calls are the demand here. | এখানে call-ই হলো চাহিদা।
22 Walking is easier to accept than standing and waiting. | B | Passengers now had to walk six times as far | The complaints stopped although people had to walk further. | বেশি হাঁটতে হলেও অভিযোগ বন্ধ হয়।
`,
    ),
    sentences(
      "wordFromPassage",
      `
With one line for all desks, no desk is ever {23}.
People who study their feelings in a line seem to forget how many {24} they stood in it.
In a line, the person who arrives {25} should be served before the others.
Today one can keep a place in a line with a {26}.
`,
      `
23 | idle | no desk ever stands idle while people wait at another | Idle means without work. | Idle মানে কাজ ছাড়া, খালি।
24 | minutes | Memory, it seems, does not count minutes. | "Does not count" becomes "forget how many". | "Does not count" হয়েছে "forget how many"।
25 | first | whoever comes first is served first | This is the one law of the line. | এটাই লাইনের একমাত্র আইন।
26 | telephone | may hold a place on his telephone while he eats an ice cream | Copy the word from the passage: telephone. | Passage-এর শব্দটাই লিখুন: telephone।
`,
    ),
  ],
);

const average = reading(
  3,
  "Nobody is average",
  `
In the late nineteen forties the air force of the United States had a problem. Its new aircraft were fast, and its pilots kept losing control of them, on the worst day seventeen times. The engineers found no fault in the machines, and the instructors none in the men. Attention finally turned to the cockpit. It had been designed in 1926 to fit the average pilot, and somebody suggested that the average might have grown. So the air force measured more than four thousand men, from the length of the thumb to the distance between eye and ear. | ১৯৪০-এর দশকের শেষে যুক্তরাষ্ট্রের বিমানবাহিনী সমস্যায় পড়ে। নতুন বিমান দ্রুত, আর pilot-রা বারবার নিয়ন্ত্রণ হারাচ্ছিলেন, সবচেয়ে খারাপ দিনে সতেরোবার। প্রকৌশলীরা যন্ত্রে দোষ পাননি, প্রশিক্ষকরা মানুষে নয়। শেষে নজর গেল cockpit-এ। ১৯২৬-এ গড় pilot-এর মাপে বানানো, আর কেউ বললেন গড়টা হয়তো বড় হয়েছে। তাই বিমানবাহিনী চার হাজারের বেশি মানুষকে মাপে, বুড়ো আঙুলের দৈর্ঘ্য থেকে চোখ-কানের দূরত্ব পর্যন্ত।
One of the people with a tape measure was Gilbert Daniels, who was twenty-three years old and had studied the hands of students at Harvard. He had noticed there that a typical hand did not look like anybody's hand. Now he asked a question that had not been part of his orders. Of these 4,063 pilots, how many were average in all of the ten measurements that mattered for a cockpit? He was generous, and counted everyone in the middle third as average. His colleagues expected that most would pass. The answer was none. Even with only three measurements, fewer than four in a hundred were average in all of them. A seat that had been built for everybody fitted nobody. | মাপার ফিতা হাতে যাঁরা ছিলেন তাঁদের একজন Gilbert Daniels, বয়স তেইশ, Harvard-এ ছাত্রদের হাত নিয়ে পড়েছেন। সেখানে খেয়াল করেছিলেন, typical হাত কারও হাতের মতোই দেখতে নয়। এবার এমন এক প্রশ্ন করলেন যা তাঁর নির্দেশে ছিল না। এই ৪,০৬৩ জন pilot-এর কয়জন cockpit-এর জন্য জরুরি দশটা মাপের সবগুলোতে গড়? উদারভাবে মাঝের এক-তৃতীয়াংশের সবাইকে গড় ধরেন। সহকর্মীরা ভেবেছিলেন বেশির ভাগই পাস করবে। উত্তর: একজনও না। এমনকি মাত্র তিনটা মাপ নিলেও একশোতে চারজনের কম সবগুলোতে গড়। সবার জন্য বানানো সিট কারও গায়েই লাগেনি।
The air force, to its great credit, did not ask for better pilots. It told its suppliers to make whatever could be moved movable: seats, pedals, the straps of the helmet. The makers protested that this would be expensive and impossible, and then found that it was neither. Accidents became rarer. If you have ever pushed back the seat of a car, you have Daniels to thank. The newspapers had missed the point, by the way. A few years earlier one of them had looked for the most typical woman in Ohio, with a statue made from the average of fifteen thousand women as the model. Almost four thousand entered the competition. Not one of them matched the statue, and the judges blamed the women for doing too little sport. | বিমানবাহিনীর প্রশংসা করতেই হয়, তারা আরও ভালো pilot চায়নি। সরবরাহকারীদের বলে, যা নাড়ানো যায় তা নাড়ানোর মতো করে বানাতে: সিট, pedal, helmet-এর ফিতা। নির্মাতারা প্রতিবাদ করে, খরচ বেশি আর অসম্ভব, তারপর দেখে দুটোর কোনোটাই নয়। দুর্ঘটনা কমে আসে। কখনো গাড়ির সিট পেছনে ঠেলে থাকলে ধন্যবাদটা Daniels-এর প্রাপ্য। খবরের কাগজ অবশ্য আসল কথাটা ধরতে পারেনি। কয়েক বছর আগে এক কাগজ Ohio-র সবচেয়ে typical নারী খোঁজে, নমুনা ছিল পনেরো হাজার নারীর গড় থেকে বানানো এক মূর্তি। প্রায় চার হাজার প্রতিযোগী নাম দেন। মূর্তির সাথে একজনও মেলেননি, আর বিচারকরা দোষ দেন নারীদের, তারা নাকি খেলাধুলা কম করেন।
I tell this story because we have forgotten its lesson nearly everywhere else. The idea of the average man was born in the eighteen forties, when the Belgian astronomer Adolphe Quetelet applied to human beings a method that he knew from the stars. Astronomers who measured a planet ten times took the average, since each single measurement contained an error. Quetelet did the same with the chests of Scottish soldiers, and concluded that the average was what nature had really intended. Every one of us was therefore a kind of mistake. It is a strange thought, and yet it still sits in the chair at the doctor's, at school and at the office. | গল্পটা বলছি কারণ বাকি প্রায় সবখানে আমরা এর শিক্ষা ভুলে গেছি। গড় মানুষের ভাবনার জন্ম ১৮৪০-এর দশকে, যখন Belgian জ্যোতির্বিদ Adolphe Quetelet তারা মাপার এক পদ্ধতি মানুষের ওপর প্রয়োগ করেন। জ্যোতির্বিদরা একটা গ্রহ দশবার মেপে গড় নিতেন, কারণ প্রতিটা মাপেই ভুল থাকে। Quetelet একই কাজ করেন Scottish সৈনিকদের বুকের মাপ নিয়ে, আর সিদ্ধান্তে আসেন, গড়টাই প্রকৃতি আসলে চেয়েছিল। তাহলে আমরা প্রত্যেকে একরকমের ভুল। ভাবনাটা অদ্ভুত, অথচ আজও বসে আছে ডাক্তারের ঘরে, স্কুলে আর অফিসে।
I do not want to do away with averages. A minister who has to decide how many teachers a country needs cannot know every child, and whoever builds a bridge is right to ask how many cars will cross it on a normal day. The average speaks truthfully about a crowd. It begins to lie when it is asked about a person. If ten people sit in a bus and a billionaire gets in, they have all become millionaires on average, and nobody can afford a better lunch. | গড় উঠিয়ে দিতে চাই না। দেশে কত শিক্ষক লাগবে তা যে মন্ত্রীকে ঠিক করতে হয়, তিনি প্রতিটা শিশুকে চিনতে পারেন না, আর যে সেতু বানায় সে ঠিকই জিজ্ঞেস করে সাধারণ দিনে কত গাড়ি পার হবে। ভিড় নিয়ে গড় সত্যি বলে। মিথ্যা বলতে শুরু করে যখন একজন মানুষ নিয়ে জিজ্ঞেস করা হয়। Bus-এ দশজন বসে আছে, এক বিলিয়নপতি উঠলে গড়ে সবাই মিলিয়নপতি, অথচ কারও আরও ভালো দুপুরের খাবার কেনার সামর্থ্য হয়নি।
What would it mean to learn from the cockpit? Not that everyone should have a school or a medicine of his own, which no society could pay for. It would mean building in a few things that can be adjusted: a little more time for the pupil who reads slowly but thinks well, a dose that depends on the weight of the patient, a working day that may begin at seven or at ten. Some teachers and doctors have worked in this way for years, usually without asking anybody and often without being thanked. They know from experience that the pupil on the chart and the patient in the textbook never walk through the door. We are told that this is expensive and impossible. I seem to have heard that before. | Cockpit থেকে শেখার মানে কী? এই নয় যে সবার নিজের স্কুল বা নিজের ওষুধ থাকবে, কোনো সমাজ তার খরচ দিতে পারে না। মানে হলো কিছু জিনিস নাড়ানোর মতো করে রাখা: যে ছাত্র ধীরে পড়ে কিন্তু ভালো ভাবে তার জন্য একটু বেশি সময়, রোগীর ওজন অনুযায়ী ওষুধের মাত্রা, এমন কাজের দিন যা সাতটায় বা দশটায় শুরু হতে পারে। কিছু শিক্ষক আর ডাক্তার বহু বছর এভাবেই কাজ করছেন, সাধারণত কাউকে না জিজ্ঞেস করে, প্রায়ই ধন্যবাদ না পেয়ে। অভিজ্ঞতা থেকে তাঁরা জানেন, ছকের ছাত্র আর বইয়ের রোগী কখনো দরজা দিয়ে ঢোকে না। আমাদের বলা হয় এটা খরচের ব্যাপার, আর অসম্ভব। কথাটা যেন আগেও কোথাও শুনেছি।
`,
  [
    mcq(`
27 What did the air force think at first? / The pilots had become larger. / The instructors were careless. / The planes were badly built. / Too many people wanted to fly. | A | somebody suggested that the average might have grown | That is why so many men were measured. | এজন্যই এত মানুষকে মাপা হয়।
28 What surprised the colleagues of Gilbert Daniels? / He asked so many questions. / Not a single man was average in every way. / The pilots had unusual hands. / Three measurements were enough. | B | His colleagues expected that most would pass. The answer was none. | They had expected most of the men to be average. | তাঁরা ভেবেছিলেন বেশির ভাগই গড়।
29 The writer praises the air force because it / chose better pilots. / paid its suppliers well. / changed the equipment and not the people. / built cheaper aircraft. | C | The air force, to its great credit, did not ask for better pilots. | "To its great credit" is praise. | "To its great credit" মানে প্রশংসা।
30 The writer mentions the bus in order to show that / rich people seldom travel by bus. / an average can say nothing about the individual. / lunch has become too expensive. / most people would like to be rich. | B | It begins to lie when it is asked about a person. | The average changes, but nobody in the bus has more money. | গড় বদলায়, কিন্তু bus-এর কারও টাকা বাড়েনি।
`),
    ynng(`
31 The makers of the aircraft were right about the cost of the changes. | NO | The makers protested that this would be expensive and impossible, and then found that it was neither. | Neither expensive nor impossible. | না খরচের, না অসম্ভব।
32 Quetelet was a better astronomer than student of human beings. | NOT GIVEN | the Belgian astronomer Adolphe Quetelet applied to human beings a method that he knew from the stars | The writer does not say how good he was as an astronomer. | জ্যোতির্বিদ হিসেবে কেমন ছিলেন, লেখক তা বলেন না।
33 Averages are useful in some kinds of planning. | YES | whoever builds a bridge is right to ask how many cars will cross it on a normal day | "Is right to ask" shows that the writer agrees. | "Is right to ask" থেকে বোঝা যায় লেখক একমত।
34 Every child should have a school programme of its own. | NO | Not that everyone should have a school or a medicine of his own, which no society could pay for. | The writer wants a few things that can be adjusted, no more. | লেখক চান শুধু কয়েকটা জিনিস নাড়ানো যাক।
35 People who say that change is impossible may be wrong again. | YES | We are told that this is expensive and impossible. I seem to have heard that before. | The makers of the aircraft said the same, and they were wrong. | বিমান নির্মাতারাও একই কথা বলেছিল, আর তারা ভুল ছিল।
`),
    wordBank(
      "From the stars to the soldiers",
      `
Astronomers used the average in order to remove {36} from their measurements. Quetelet believed that it also showed what nature had {37}. Seen in this way, real people are only {38} versions of an ideal. For the writer, the average tells the truth about {39}, but things that people use should be {40}, so that they fit each of them.
`,
      `
mistakes
planned
faulty
adjustable
forgotten
large groups
perfect
single persons
`,
      `
36 | A | since each single measurement contained an error | An error is a mistake. | Error মানে ভুল।
37 | B | concluded that the average was what nature had really intended | Intended means planned. | Intended মানে যা করার কথা ছিল।
38 | C | Every one of us was therefore a kind of mistake. | A mistake is a faulty version. | ভুল মানে ত্রুটিপূর্ণ রূপ।
39 | F | The average speaks truthfully about a crowd. | A crowd is a large group. | Crowd মানে বড় দল।
40 | D | building in a few things that can be adjusted | "Can be adjusted" becomes "adjustable". | "Can be adjusted" হয়েছে "adjustable"।
`,
    ),
  ],
);

export const reading3: ReadingSection[] = [tin, queues, average];

export const general3: ReadingSection[] = [
  reading(
    1,
    "Around the town",
    `
[[Evening and weekend courses]] All courses take place at the Bridge Centre, Mill Lane. | সব course হয় Bridge Centre-এ, Mill Lane।
A: Bread for beginners. One Saturday, from nine to three. You will make four kinds of bread and take them home with you. Flour and everything else is provided, but please bring an apron. Not suitable for people who are allergic to nuts. £45. | নতুনদের রুটি। এক শনিবার, নয়টা থেকে তিনটা। চার রকমের রুটি বানাবেন আর বাড়ি নিয়ে যাবেন। ময়দাসহ সব দেওয়া হবে, শুধু apron আনবেন। বাদামে allergy থাকলে উপযুক্ত নয়। £45।
B: Spanish for travellers. Ten Tuesdays, from seven to half past eight. No grammar tables and no homework: you will learn to order a meal, ask the way and make friends. The teacher comes from Chile. £80, or £60 for students. | ভ্রমণকারীদের Spanish। দশটা মঙ্গলবার, সাতটা থেকে সাড়ে আটটা। Grammar-এর ছক নেই, হোমওয়ার্ক নেই: খাবার order করা, পথ জিজ্ঞেস করা, বন্ধু বানানো শিখবেন। শিক্ষক Chile-র। £80, ছাত্রদের £60।
C: Repair your own bicycle. Two Sunday mornings. Bring your bicycle with you, whatever its condition. By the end you will be able to change a tyre, adjust the brakes and clean the chain. Children over twelve are welcome together with a parent. £30. | নিজের সাইকেল নিজে সারান। দুই রবিবার সকাল। সাইকেল যেমনই হোক, সাথে আনুন। শেষে tyre বদলানো, brake ঠিক করা আর chain পরিষ্কার করতে পারবেন। বারো বছরের বেশি বাচ্চারা বাবা বা মায়ের সাথে আসতে পারে। £30।
D: First aid. One whole day, on a Saturday or a Monday. What to do when somebody stops breathing, is bleeding or has been burnt. You receive a certificate which many employers ask for. £55, free for anyone who works with children. | প্রাথমিক চিকিৎসা। পুরো একদিন, শনিবার বা সোমবার। কেউ শ্বাস বন্ধ করলে, রক্ত ঝরলে বা পুড়ে গেলে কী করবেন। একটা সনদ পাবেন, যা অনেক চাকরিদাতা চান। £55, বাচ্চাদের নিয়ে কাজ করলে বিনা পয়সায়।
E: Drawing in the open air. Six Wednesday afternoons, if it does not rain. We meet at the harbour, in the park or at the market. Paper and pencils can be bought from the teacher. You do not need any experience, only warm clothes and a folding chair. £70. | খোলা আকাশের নিচে আঁকা। ছয়টা বুধবার বিকেল, বৃষ্টি না হলে। দেখা হবে বন্দরে, park-এ বা বাজারে। কাগজ-পেন্সিল শিক্ষকের কাছে কেনা যায়। অভিজ্ঞতা লাগে না, শুধু গরম কাপড় আর ভাঁজ করা চেয়ার। £70।
F: Speaking in public. Three Thursday evenings in a group of eight at the most. Each of you gives two short talks, which are filmed, so that you can watch yourself at home. Past participles are not our subject, courage is. £95. | জনসমক্ষে কথা বলা। তিনটা বৃহস্পতিবার সন্ধ্যা, দলে সর্বোচ্চ আটজন। প্রত্যেকে দুটো ছোট talk দেবেন, film করা হবে, যাতে বাড়িতে নিজেকে দেখতে পারেন। আমাদের বিষয় past participle নয়, সাহস। £95।
[[Your rubbish: what changes in April]] From 1 April, every house in the town will have three bins instead of two. The new green one is for food waste only. Everything that comes from your kitchen can go into it, including bones and tea bags, but no plastic bags, please, not even those that are called compostable. | ১ এপ্রিল থেকে শহরের প্রতিটা বাসায় দুটোর বদলে তিনটা bin থাকবে। নতুন সবুজটা শুধু খাবারের বর্জ্যের জন্য। রান্নাঘরের সবকিছু এতে যাবে, হাড় আর tea bag-ও, কিন্তু plastic ব্যাগ নয়, যেগুলোকে compostable বলে সেগুলোও না।
The green bin will be emptied every week. The black one, for general rubbish, will be emptied every second week instead of weekly, and the blue one, for paper, glass and metal, once a month as before. You will find the dates for your street on the calendar that comes with the new bin. Put your bins out after seven in the evening on the day before, but not earlier, because they block the pavement for people with wheelchairs and prams. | সবুজ bin প্রতি সপ্তাহে খালি করা হবে। কালোটা, সাধারণ ময়লার, প্রতি সপ্তাহের বদলে এক সপ্তাহ পরপর, আর নীলটা, কাগজ, কাচ ও ধাতুর, আগের মতোই মাসে একবার। নতুন bin-এর সাথে আসা calendar-এ আপনার রাস্তার তারিখ পাবেন। আগের দিন সন্ধ্যা সাতটার পর bin বাইরে রাখুন, তার আগে নয়, কারণ wheelchair আর pram-এর পথ আটকায়।
Families with five or more members can ask for a larger black bin without paying more. If you live in a flat, your landlord will tell you where the shared bins are. Old furniture is still collected from your door, but you have to ring us first, and there is a charge of £15 for each visit. Anything that still works can be taken to the Second Chance shop in Dock Street, where it will be sold for charity. | পাঁচ বা তার বেশি সদস্যের পরিবার বাড়তি টাকা ছাড়াই বড় কালো bin চাইতে পারে। Flat-এ থাকলে বাড়িওয়ালা বলবেন ভাগাভাগির bin কোথায়। পুরোনো আসবাব এখনও দরজা থেকে নেওয়া হয়, তবে আগে ফোন করতে হবে, আর প্রতিবার £15 লাগে। যা এখনও কাজ করে তা Dock Street-এর Second Chance দোকানে দেওয়া যায়, সেখানে দান-সাহায্যের জন্য বিক্রি হবে।
`,
    [
      whichText(
        ["Look at the six courses, A to F. For which course are the following statements true?", "ছয়টা course দেখুন, A থেকে F। নিচের কথাগুলো কোন course-এর বেলায় সত্যি?"],
        "F",
        `
1 You can see afterwards how you did. | F | Each of you gives two short talks, which are filmed, so that you can watch yourself at home. | The talks are filmed. | Talk-গুলো film করা হয়।
2 It may help you to get a job. | D | You receive a certificate which many employers ask for. | Employers ask for the certificate. | চাকরিদাতারা সনদ চান।
3 It depends on the weather. | E | Six Wednesday afternoons, if it does not rain. | Only if it does not rain. | শুধু বৃষ্টি না হলে।
4 You take something to eat home. | A | You will make four kinds of bread and take them home with you. | You take the bread home. | রুটি বাড়ি নিয়ে যাবেন।
5 You have to bring something that may be broken. | C | Bring your bicycle with you, whatever its condition. | Whatever its condition: even a broken one. | যেমনই হোক মানে ভাঙা হলেও।
6 Students pay less. | B | £80, or £60 for students | The price for students is lower. | ছাত্রদের দাম কম।
7 The number of people is small. | F | in a group of eight at the most | Eight at the most is a small group. | সর্বোচ্চ আটজন মানে ছোট দল।
`,
      ),
      tfng(`
8 Bones may be thrown into the green bin. | TRUE | Everything that comes from your kitchen can go into it, including bones and tea bags | Including bones. | হাড়ও।
9 Some kinds of plastic bags are allowed in the green bin. | FALSE | no plastic bags, please, not even those that are called compostable | Not even compostable ones. | Compostable-গুলোও না।
10 The black bin will be emptied less often than before. | TRUE | will be emptied every second week instead of weekly | Every second week is less often than every week. | এক সপ্তাহ পরপর মানে আগের চেয়ে কম।
11 The blue bin is larger than the black one. | NOT GIVEN | the blue one, for paper, glass and metal, once a month as before | The size of the blue bin is not mentioned. | নীল bin-এর মাপের কথা নেই।
12 Bins may be put out on the afternoon before they are emptied. | FALSE | Put your bins out after seven in the evening on the day before, but not earlier | Not before seven in the evening. | সন্ধ্যা সাতটার আগে নয়।
13 Large families have to pay for a bigger bin. | FALSE | can ask for a larger black bin without paying more | Without paying more means free. | বাড়তি টাকা ছাড়া।
14 The town makes a profit when it collects old furniture. | NOT GIVEN | there is a charge of £15 for each visit | We know the charge, but not what the visit costs the town. | কত নেয় জানা আছে, কিন্তু শহরের খরচ কত তা লেখা নেই।
`),
    ],
  ),
  reading(
    2,
    "Work",
    `
[[Your first week at Halden Hotels]] Welcome to the team. On your first morning, please come to the staff entrance in Park Street at half past eight, not to the main door. Ask for Mr Brandt, who will give you your name badge and a key to your locker. Bring your passport and the details of your bank account with you, as we cannot pay you without them. | দলে স্বাগতম। প্রথম সকালে সাড়ে আটটায় Park Street-এর কর্মী প্রবেশপথে আসুন, মূল দরজায় নয়। Mr Brandt-কে খুঁজুন, তিনি নামের badge আর locker-এর চাবি দেবেন। Passport আর bank account-এর তথ্য আনুন, ওগুলো ছাড়া বেতন দিতে পারি না।
We provide two uniforms, which are washed for you in the hotel. Shoes you have to buy yourself. They should be black and closed, with soles that do not slip, and if you work in the kitchen, the company will pay back half of the price when you show the receipt. Jewellery should be left at home, apart from a wedding ring. | আমরা দুটো uniform দিই, hotel-এই ধোয়া হয়। জুতা নিজেকে কিনতে হবে। কালো, বন্ধ, আর পিছলায় না এমন তলা হওয়া চাই, আর রান্নাঘরে কাজ করলে রসিদ দেখালে company অর্ধেক দাম ফেরত দেবে। গয়না বাড়িতে রাখুন, বিয়ের আংটি ছাড়া।
During the first three days you will follow an experienced colleague and watch. Please ask as many questions as you like. On the fourth day you will begin to do the work yourself, while your colleague watches you. At the end of the week you will have a short talk with your supervisor about what went well and what you would still like to learn. | প্রথম তিন দিন অভিজ্ঞ একজন সহকর্মীর সাথে থাকবেন আর দেখবেন। যত খুশি প্রশ্ন করুন। চতুর্থ দিন নিজে কাজ শুরু করবেন, সহকর্মী দেখবেন। সপ্তাহ শেষে supervisor-এর সাথে ছোট একটা আলাপ: কী ভালো হলো, আর কী শিখতে চান।
Meals are free on the days when you work. The staff restaurant is in the basement and is open from eleven to three and from five to nine. If you cannot come to work, telephone the reception as early as you can, and at least two hours before you should begin. Please do not send a text message, because nobody may read it in time. | কাজের দিনে খাবার বিনা পয়সায়। কর্মীদের restaurant মাটির নিচের তলায়, এগারোটা থেকে তিনটা আর পাঁচটা থেকে নয়টা খোলা। কাজে আসতে না পারলে যত আগে পারেন reception-এ ফোন করুন, শুরুর কমপক্ষে দুই ঘণ্টা আগে। Text message পাঠাবেন না, কারণ সময়মতো কেউ না-ও পড়তে পারে।
[[Lifting and carrying safely]] Every year one in four accidents at work happens when somebody lifts something, and most of them could be avoided. Before you begin, ask yourself whether the load has to be moved by hand at all. Use a trolley whenever you can. If the load is heavier than twenty-five kilos, or if you cannot see over it, get a second person to help. | প্রতি বছর কাজের চারটা দুর্ঘটনার একটা হয় কিছু তোলার সময়, আর বেশির ভাগই এড়ানো যেত। শুরুর আগে ভাবুন জিনিসটা আদৌ হাতে সরানো লাগবে কি না। পারলে trolley ব্যবহার করুন। ওজন পঁচিশ কিলোর বেশি হলে, বা ওপর দিয়ে দেখা না গেলে, আরেকজনকে ডাকুন।
Look at the way that you are going to take. Open the doors first, and move anything that you could fall over. Stand close to the load with your feet apart, one of them slightly in front. Bend your knees and not your back, and hold the load with your whole hand and not only with your fingers. | যে পথে যাবেন সেটা দেখুন। আগে দরজা খুলুন, আর হোঁচট লাগতে পারে এমন কিছু সরান। পা ফাঁক করে জিনিসটার কাছে দাঁড়ান, এক পা একটু সামনে। পিঠ নয়, হাঁটু ভাঁজ করুন, আর শুধু আঙুল নয়, পুরো হাত দিয়ে ধরুন।
Lift slowly, and let your legs do the work. Keep the heaviest side next to your body. If you have to turn, move your feet; never twist while you are carrying something. Put the load down before you push it into its final place. On the stairs, keep one hand free for the rail. | ধীরে তুলুন, কাজটা পা-কে করতে দিন। সবচেয়ে ভারী পাশটা শরীরের কাছে রাখুন। ঘুরতে হলে পা সরান; কিছু বয়ে নেওয়ার সময় কখনো শরীর মোচড়াবেন না। ঠিক জায়গায় ঠেলার আগে নামিয়ে রাখুন। সিঁড়িতে এক হাত রেলিংয়ের জন্য খালি রাখুন।
If you feel a sudden pain, stop at once and tell your supervisor, even if it goes away again. Every accident has to be written down in the red book beside the first-aid box, and so does every case in which something nearly happened. In this way we can change what is dangerous before somebody is hurt. | হঠাৎ ব্যথা লাগলে সাথে সাথে থামুন আর supervisor-কে বলুন, ব্যথা চলে গেলেও। প্রতিটা দুর্ঘটনা first-aid box-এর পাশের লাল বইয়ে লিখতে হবে, আর যেখানে প্রায় কিছু একটা হতে যাচ্ছিল সেটাও। এভাবে কেউ আহত হওয়ার আগেই বিপজ্জনক জিনিসটা বদলাতে পারি।
`,
    [
      sentences(
        "wordFromPassage",
        `
New staff do not use the main door but an entrance in Park {15}.
They cannot be paid without their passport and the number of a {16} account.
The hotel washes the {17} of its workers.
People who work in the {18} get some money back for their shoes.
From the {19} day on, new staff do the job themselves.
Anyone who is ill should {20} the reception.
`,
        `
15 | Street | the staff entrance in Park Street at half past eight | Part of a name, so a capital letter. | নামের অংশ, তাই বড় হাতের অক্ষর।
16 | bank | the details of your bank account | The details include the number. | Details-এর মধ্যে নম্বরও আছে।
17 | uniforms;uniform | We provide two uniforms, which are washed for you in the hotel. | The shoes are not provided. | জুতা দেওয়া হয় না।
18 | kitchen | if you work in the kitchen, the company will pay back half of the price | Half of the price, with a receipt. | অর্ধেক দাম, রসিদ দেখালে।
19 | fourth | On the fourth day you will begin to do the work yourself | For three days they only watch. | তিন দিন শুধু দেখেন।
20 | telephone | telephone the reception as early as you can | No text message, please. | Text message নয়।
`,
      ),
      notes(
        "wordFromPassage",
        "How to lift something",
        `
First think: could you use a {21} instead?
Ask somebody to help if the load is very heavy or too high to look over
Open the {22} on your way
Bend the {23}, and keep the back straight
Hold the load with the whole hand, not with the {24}
Carry the {25} side close to you
Turn with your {26}
Write accidents into the red {27}
`,
        `
21 | trolley | Use a trolley whenever you can. | A trolley is a small cart with wheels. | Trolley মানে চাকাওয়ালা ছোট গাড়ি।
22 | doors | Open the doors first | Plural: doors. | বহুবচন: doors।
23 | knees | Bend your knees and not your back | The k in knees is silent. | Knees-এর k উচ্চারণ হয় না।
24 | fingers | with your whole hand and not only with your fingers | Fingers alone are too weak. | শুধু আঙুলে জোর কম।
25 | heaviest | Keep the heaviest side next to your body. | "Next to your body" becomes "close to you". | "Next to your body" হয়েছে "close to you"।
26 | feet | If you have to turn, move your feet | Never twist the body. | শরীর মোচড়াবেন না।
27 | book | Every accident has to be written down in the red book | It lies beside the first-aid box. | এটা থাকে first-aid box-এর পাশে।
`,
      ),
    ],
  ),
  moved(queues, 3, 14),
];
