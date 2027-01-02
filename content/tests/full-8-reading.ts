import type { ReadingSection } from "@/features/tests/types";

import { endings, features, information, mcq, notes, reading, sentences, tfng, ynng } from "./write";

/* Full Test 8, Reading (Academic). */

const rickshaw = reading(
  1,
  "Three wheels through the city",
  `
Nobody can say with certainty who built the first rickshaw. In Japan, where the story begins, three men applied to the government of Tokyo in 1870 for permission to offer a new kind of transport: a light chair on two wheels, pulled by a runner. They called it jinrikisha, which means a vehicle with human power. An American missionary is often named as the true inventor, since he is said to have designed one for his sick wife, but there is no proof of this. What is certain is the speed with which the idea caught on. Within two years there were some forty thousand of them in Tokyo, and the old palanquins, which four men had carried on their shoulders, disappeared from the streets. | প্রথম rickshaw কে বানান তা কেউ নিশ্চিত করে বলতে পারে না। গল্পের শুরু জাপানে, যেখানে ১৮৭০ সালে তিনজন মানুষ Tokyo-র সরকারের কাছে নতুন এক রকম যানবাহনের অনুমতি চান: দুই চাকার ওপর হালকা একটা চেয়ার, যা একজন দৌড়ে টানে। নাম দেন jinrikisha, মানে মানুষের শক্তির গাড়ি। প্রায়ই এক মার্কিন মিশনারিকে আসল আবিষ্কারক বলা হয়, কারণ শোনা যায় অসুস্থ স্ত্রীর জন্য তিনি একটা নকশা করেছিলেন, কিন্তু এর প্রমাণ নেই। যা নিশ্চিত তা হলো কত দ্রুত ভাবনাটা ছড়ায়। দুই বছরে Tokyo-তে প্রায় চল্লিশ হাজার হয়ে যায়, আর পুরোনো পালকি, যা চারজন কাঁধে বইত, রাস্তা থেকে উধাও।
From Japan it travelled along the trade routes of Asia, to Shanghai, Singapore and Calcutta. For the passenger it was cheap and comfortable. For the man between the shafts it was one of the hardest ways of earning a living that have ever been devised. Pullers ran up to thirty kilometres a day, often barefoot, and few of them lived to be old. Most did not own their vehicle but hired it by the day, and had to earn the rent before they earned their rice. In Calcutta a few hundred men still do this work today, ringing a small bell that hangs from one finger. | জাপান থেকে Asia-র বাণিজ্যপথ ধরে তা যায় Shanghai, Singapore আর Calcutta-য়। যাত্রীর জন্য সস্তা আর আরামের। দুই হাতলের মাঝের মানুষটার জন্য এ ছিল জীবিকার সবচেয়ে কঠিন উপায়গুলোর একটা। চালকরা দিনে ত্রিশ কিলোমিটার পর্যন্ত দৌড়াতেন, প্রায়ই খালি পায়ে, আর কমজনই বুড়ো হতে পারতেন। বেশির ভাগের নিজের গাড়ি ছিল না, দিন হিসেবে ভাড়া নিতেন, আর নিজের ভাতের আগে ভাড়ার টাকা তুলতে হতো। Calcutta-য় আজও কয়েকশো মানুষ এ কাজ করেন, এক আঙুলে ঝোলানো ছোট ঘণ্টা বাজিয়ে।
The next step seems obvious to us now, but it took half a century. In the nineteen twenties workshops in Singapore began to join the rickshaw to a bicycle, and the runner became a rider. The passenger might sit beside him, in front of him, as in Vietnam, or behind him. To Dhaka the cycle rickshaw came at the end of the nineteen thirties, brought, it is said, by European jute merchants from Calcutta. In 1941 there were only thirty-seven in the whole city. Six years later there were a hundred and eighty-one. Today nobody knows the number. The city stopped giving out licences in the nineteen eighties, when there were fewer than ninety thousand, and estimates now range from six hundred thousand to more than a million. | পরের ধাপটা এখন আমাদের কাছে সহজ মনে হয়, কিন্তু লেগেছে আধা শতক। উনিশশো বিশের দশকে Singapore-এর কারখানাগুলো rickshaw-কে সাইকেলের সাথে জুড়তে শুরু করে, আর যিনি দৌড়াতেন তিনি চালক হয়ে যান। যাত্রী বসতে পারে পাশে, সামনে, যেমন Vietnam-এ, কিংবা পেছনে। ঢাকায় সাইকেল rickshaw আসে উনিশশো ত্রিশের দশকের শেষে, শোনা যায় Calcutta থেকে ইউরোপীয় পাট ব্যবসায়ীরা আনেন। ১৯৪১ সালে পুরো শহরে ছিল মাত্র সাঁইত্রিশটা। ছয় বছর পরে একশো একাশি। আজ সংখ্যাটা কেউ জানে না। উনিশশো আশির দশকে, যখন নব্বই হাজারেরও কম ছিল, শহর licence দেওয়া বন্ধ করে, আর এখন অনুমান ছয় লাখ থেকে দশ লাখের বেশি।
What makes the rickshaws of Dhaka unlike any others is that they are painted. From the nineteen fifties on, owners discovered that a beautiful vehicle attracted more customers and that drivers preferred to hire one. Every part of it was decorated, but the finest work was kept for the metal plate at the back, between the wheels, which everybody who is stuck in the traffic has to look at. Film stars were the favourite subject until the authorities objected to pictures of people in the nineteen seventies. The painters replied with animals: a lion driving a car, a fox giving a concert. Villages with palm trees followed, and the Taj Mahal, and the war of independence. Masters such as R. K. Das learned the trade from nobody and taught it to their sons. In 2023 UNESCO added the art to its list of the cultural heritage of humanity. | ঢাকার rickshaw-কে যা আর সবার থেকে আলাদা করে তা হলো এর ছবি। উনিশশো পঞ্চাশের দশক থেকে মালিকরা টের পান, সুন্দর গাড়ি বেশি যাত্রী টানে আর চালকরাও তেমনটাই ভাড়া নিতে চান। প্রতিটা অংশ সাজানো হতো, কিন্তু সেরা কাজটা থাকত পেছনের ধাতব পাতের জন্য, দুই চাকার মাঝে, যানজটে আটকে থাকা সবাইকে যা দেখতেই হয়। প্রিয় বিষয় ছিল film-এর তারকা, যতদিন না উনিশশো সত্তরের দশকে কর্তৃপক্ষ মানুষের ছবিতে আপত্তি তোলে। শিল্পীরা জবাব দেন প্রাণী দিয়ে: সিংহ গাড়ি চালাচ্ছে, শেয়াল গান গাইছে। তারপর আসে তালগাছের গ্রাম, তাজমহল, মুক্তিযুদ্ধ। আর. কে. দাশের মতো ওস্তাদরা কারও কাছে না শিখেই শিখেছেন, আর শিখিয়েছেন ছেলেদের। ২০২৩ সালে UNESCO এই শিল্পকে মানবজাতির সাংস্কৃতিক ঐতিহ্যের তালিকায় যোগ করে।
The honour came late. A plate painted by hand costs several times as much as a printed one, and there are perhaps a dozen painters left who can live from their work, mostly because tourists and collectors buy it. At the same time the vehicle itself is changing. Hundreds of thousands have been fitted with an electric motor and a battery. The drivers are grateful, for their knees and lungs are spared and they can work into old age. The police are less so: the brakes were made for the speed of a man, not of a machine. | সম্মানটা এলো দেরিতে। হাতে আঁকা একটা পাতের দাম ছাপা পাতের কয়েক গুণ, আর এ কাজে জীবিকা চলে এমন শিল্পী আছেন হয়তো ডজনখানেক, তাও বেশির ভাগ পর্যটক আর সংগ্রাহকরা কেনেন বলে। একই সাথে গাড়িটাও বদলাচ্ছে। কয়েক লাখে বসেছে বৈদ্যুতিক মোটর আর battery। চালকরা কৃতজ্ঞ, কারণ হাঁটু আর ফুসফুস বাঁচে, বয়স হলেও কাজ করা যায়। পুলিশ অতটা নয়: brake বানানো হয়েছিল মানুষের গতির জন্য, যন্ত্রের নয়।
Planners have called the rickshaw a relic of poverty for as long as it has existed, and it has been banned from one main road after another. Its defenders point to other figures. It needs no fuel, takes up less room than a car and carries more passengers in Dhaka than the buses do. Women in particular value it, because it goes from door to door. And it feeds, directly or indirectly, several million people, from the man who mends the tyres to the boy who sells him tea. In the meantime the cities of Europe and America, which have never had them, are discovering that a light vehicle with three wheels is an excellent way of moving tourists, children and parcels through narrow streets. | পরিকল্পনাবিদরা rickshaw-কে শুরু থেকেই দারিদ্র্যের চিহ্ন বলে আসছেন, আর একটার পর একটা প্রধান সড়ক থেকে তা নিষিদ্ধ হয়েছে। সমর্থকরা দেখান অন্য হিসাব। জ্বালানি লাগে না, গাড়ির চেয়ে কম জায়গা নেয়, আর ঢাকায় bus-এর চেয়ে বেশি যাত্রী বয়। বিশেষ করে নারীরা একে দাম দেন, কারণ দরজা থেকে দরজায় যায়। আর সরাসরি বা পরোক্ষভাবে কয়েক মিলিয়ন মানুষের মুখে ভাত তোলে, যিনি চাকা সারান তাঁর থেকে যে ছেলেটা তাঁকে চা বেচে তার পর্যন্ত। এদিকে Europe আর America-র যেসব শহরে এটা কখনো ছিল না, তারা আবিষ্কার করছে যে তিন চাকার হালকা একটা গাড়ি সরু রাস্তায় পর্যটক, শিশু আর পার্সেল নেওয়ার চমৎকার উপায়।
`,
  [
    tfng(`
1 It has been proved that an American invented the rickshaw. | FALSE | but there is no proof of this | He is often named, but without proof. | প্রায়ই নাম আসে, কিন্তু প্রমাণ নেই।
2 In Tokyo, rickshaws replaced an older kind of transport. | TRUE | the old palanquins, which four men had carried on their shoulders, disappeared from the streets | The palanquins disappeared. | পালকি উধাও হয়ে যায়।
3 Most pullers were the owners of their rickshaws. | FALSE | Most did not own their vehicle but hired it by the day | They had to pay a rent. | ভাড়া দিতে হতো।
4 In the cycle rickshaws of Vietnam, the passenger sits behind the rider. | FALSE | in front of him, as in Vietnam | In front of him, not behind. | সামনে, পেছনে নয়।
5 The exact number of rickshaws in Dhaka is unknown. | TRUE | Today nobody knows the number. | There are only estimates. | শুধু অনুমান আছে।
6 R. K. Das studied painting at a school of art. | FALSE | Masters such as R. K. Das learned the trade from nobody | He taught himself. | নিজে নিজে শিখেছেন।
7 Rickshaw painters earn more than rickshaw drivers. | NOT GIVEN | there are perhaps a dozen painters left who can live from their work | Their incomes are not compared. | দুজনের আয়ের তুলনা নেই।
`),
    notes(
      "wordFromPassage",
      "The rickshaws of Dhaka",
      `
# The paintings
The best picture is on a {8} at the back
At first many pictures showed stars of the {9}
Later {10} behaved like people in the paintings
# New problems
{11} pictures are much cheaper than those made by hand
Rickshaws with a motor are dangerous, because their {12} are too weak
# Arguments for the rickshaw
It does not use any {13}
`,
      `
8 | plate | the finest work was kept for the metal plate at the back | It is between the wheels. | দুই চাকার মাঝে থাকে।
9 | film | Film stars were the favourite subject | Stars of the film, singular here. | Stars of the film, এখানে একবচন।
10 | animals | The painters replied with animals: a lion driving a car, a fox giving a concert. | A lion cannot drive a car. | সিংহ গাড়ি চালাতে পারে না।
11 | printed | A plate painted by hand costs several times as much as a printed one | The opposite of painted by hand is printed. | হাতে আঁকার উল্টো হলো printed।
12 | brakes | the brakes were made for the speed of a man, not of a machine | Brake (to stop) is not break (to destroy). | Brake মানে থামানো, break মানে ভাঙা।
13 | fuel | It needs no fuel | Petrol and gas are kinds of fuel. | Petrol আর gas হলো fuel।
`,
    ),
  ],
);

const night = reading(
  2,
  "The end of the night",
  `
A: In September 2001 two columns of blue light were sent up into the sky of New York in memory of those who had died in the attacks on the city. They are switched on again every year, and every year, on certain nights, they fill with thousands of white points that turn in circles like snow. The points are birds. They were on their way south and cannot find their way out of the light. Since 2010 volunteers have counted them from the roof. When there are more than a thousand, the lamps are turned off for twenty minutes, and the birds fly on. | ২০০১-এর সেপ্টেম্বরের হামলায় নিহতদের স্মরণে New York-এর আকাশে নীল আলোর দুটো স্তম্ভ তোলা হয়। প্রতি বছর আবার জ্বালানো হয়, আর প্রতি বছর কিছু রাতে তা হাজার হাজার সাদা বিন্দুতে ভরে যায়, যা বরফের মতো ঘুরতে থাকে। বিন্দুগুলো পাখি। দক্ষিণে যাচ্ছিল, আলো থেকে বেরোনোর পথ পায় না। ২০১০ থেকে স্বেচ্ছাসেবকরা ছাদ থেকে গোনেন। এক হাজারের বেশি হলে বিশ মিনিটের জন্য বাতি নেভানো হয়, পাখিরা উড়ে চলে যায়।
B: Most birds that migrate do so at night, when the air is calm and cool and the hawks are asleep. They steer by the stars, among other things. This was shown in the nineteen sixties by Stephen Emlen, who put young birds into a planetarium. When he turned the artificial sky around, they turned with it. A city whose glow hides the stars is therefore like a fog for them. It draws them down from their height, and there the glass begins. In the United States alone, several hundred million birds are believed to die every year by flying into buildings. | বেশির ভাগ পরিযায়ী পাখি রাতে ওড়ে, যখন বাতাস শান্ত আর ঠান্ডা, আর বাজপাখি ঘুমায়। অন্য কিছুর সাথে তারা দেখেও দিক ঠিক করে। উনিশশো ষাটের দশকে এটা দেখান Stephen Emlen, যিনি ছোট পাখিদের একটা planetarium-এ রাখেন। কৃত্রিম আকাশ ঘুরিয়ে দিলে ওরাও সাথে ঘোরে। তাই যে শহরের আভা তারা ঢেকে দেয়, তা ওদের কাছে কুয়াশার মতো। ওপর থেকে নিচে টেনে আনে, আর সেখানেই শুরু কাচ। শুধু যুক্তরাষ্ট্রেই প্রতি বছর কয়েকশো মিলিয়ন পাখি building-এ ধাক্কা খেয়ে মরে বলে ধারণা।
C: Birds are only the most visible victims. Young sea turtles hatch on dark beaches and crawl towards the brightest line they can see, which for millions of years was the surface of the sea. Now it is often a road with hotels. Moths circle the lamps until they fall down exhausted, and while they do so they do not visit any flowers. Eva Knop, an ecologist in Switzerland, placed street lamps in meadows that had never been lit and compared them with dark ones. In the light, insects visited the plants 62 per cent less often, and the plants produced fewer fruits. The bees that came during the day could not make up for the loss. | পাখি শুধু সবচেয়ে চোখে পড়া শিকার। সামুদ্রিক কচ্ছপের বাচ্চা অন্ধকার সৈকতে ডিম ফুটে বেরোয় আর সবচেয়ে উজ্জ্বল রেখার দিকে হামাগুড়ি দেয়, লাখ লাখ বছর যা ছিল সাগরের উপরিতল। এখন প্রায়ই তা hotel-ওয়ালা রাস্তা। পতঙ্গরা বাতি ঘিরে ঘুরতে ঘুরতে ক্লান্ত হয়ে পড়ে যায়, আর ততক্ষণ কোনো ফুলে যায় না। Switzerland-এর বাস্তুবিদ Eva Knop কখনো আলো পড়েনি এমন তৃণভূমিতে রাস্তার বাতি বসিয়ে অন্ধকারগুলোর সাথে মেলান। আলোতে পোকারা গাছে গেছে ৬২ শতাংশ কম, আর গাছে ফল হয়েছে কম। দিনে আসা মৌমাছিরা ঘাটতি মেটাতে পারেনি।
D: The change has come faster than most of us realise. Satellites measure an increase of about two per cent a year, but they do not see everything, since modern lamps give off a bluish light to which their instruments are blind. Christopher Kyba in Potsdam therefore asked people all over the world to look up and to say which of several star maps resembled their own sky. More than fifty thousand of them answered. From their replies he concluded that the night sky is growing brighter by almost ten per cent a year. A child who can see 250 stars at birth will see only a hundred of them at the age of eighteen. Six Europeans out of ten can no longer see the Milky Way from the place where they live. | বদলটা এসেছে আমরা যা বুঝি তার চেয়ে দ্রুত। উপগ্রহ বছরে দুই শতাংশের মতো বৃদ্ধি মাপে, কিন্তু সব দেখে না, কারণ আধুনিক বাতির নীলচে আলোতে তাদের যন্ত্র অন্ধ। তাই Potsdam-এর Christopher Kyba সারা পৃথিবীর মানুষকে বলেন ওপরে তাকিয়ে জানাতে, কয়েকটা তারার মানচিত্রের কোনটা নিজেদের আকাশের সাথে মেলে। পঞ্চাশ হাজারের বেশি মানুষ উত্তর দেন। উত্তর থেকে তিনি সিদ্ধান্তে আসেন, রাতের আকাশ বছরে প্রায় দশ শতাংশ করে উজ্জ্বল হচ্ছে। যে শিশু জন্মের সময় ২৫০টা তারা দেখতে পারে, আঠারো বছরে সে দেখবে মাত্র একশোটা। দশজন ইউরোপীয়র ছয়জন নিজের বাসার জায়গা থেকে আর ছায়াপথ দেখতে পান না।
E: It was hoped that the new lamps would help, for a light-emitting diode uses a fraction of the electricity of an old bulb. What happened was what economists might have foretold. As light became cheaper, people bought more of it, and car parks, bridges and garden walls that had always been dark were lit as well. Annette Krop-Benesch, a biologist who advises towns, does not blame the technology. The same lamps, she points out, can be dimmed, given a warmer colour and switched on only when somebody passes. We have been given a piano, and we hit it with our fist. | আশা ছিল নতুন বাতি সাহায্য করবে, কারণ LED পুরোনো বাল্বের ভগ্নাংশ বিদ্যুৎ নেয়। যা হলো তা অর্থনীতিবিদরা হয়তো আগেই বলতে পারতেন। আলো সস্তা হতেই মানুষ আরও বেশি কিনল, আর যেসব car park, সেতু, বাগানের দেয়াল সবসময় অন্ধকার ছিল সেগুলোও আলোকিত হলো। শহরগুলোকে পরামর্শ দেন জীববিজ্ঞানী Annette Krop-Benesch, তিনি প্রযুক্তিকে দোষ দেন না। বলেন, একই বাতি কমানো যায়, উষ্ণ রং দেওয়া যায়, শুধু কেউ পাশ দিয়ে গেলে জ্বালানো যায়। আমাদের একটা piano দেওয়া হয়েছে, আর আমরা তাতে ঘুষি মারছি।
F: Unlike plastic in the sea or carbon in the air, light leaves nothing behind. It can be removed with one movement of a finger. The town of Fulda in Germany has shielded its lamps so that they shine only downwards, and it has saved money by doing so. Many people fear that darker streets would be more dangerous, but a study of sixty-two councils in England and Wales, which had dimmed their lamps or switched them off after midnight to save money, found no increase in accidents or crime. What is needed is not darkness everywhere but light where it is useful, when it is useful and no brighter than necessary. For most of human history nobody would have thought that this had to be explained. | সাগরের plastic বা বাতাসের carbon-এর মতো নয়, আলো পেছনে কিছু রেখে যায় না। আঙুলের এক নড়াচড়ায় সরানো যায়। জার্মানির Fulda শহর বাতিতে ঢাকনা দিয়েছে যাতে আলো শুধু নিচে পড়ে, আর তাতে টাকাও বাঁচিয়েছে। অনেকের ভয়, অন্ধকার রাস্তা বেশি বিপজ্জনক হবে, কিন্তু England আর Wales-এর বাষট্টিটা council নিয়ে গবেষণায়, যারা টাকা বাঁচাতে মাঝরাতের পর বাতি কমিয়েছে বা নিভিয়েছে, দুর্ঘটনা বা অপরাধ বাড়তে দেখা যায়নি। দরকার সব জায়গায় অন্ধকার নয়, বরং যেখানে কাজে লাগে সেখানে, যখন কাজে লাগে তখন, আর দরকারের চেয়ে বেশি উজ্জ্বল নয় এমন আলো। মানুষের ইতিহাসের বেশির ভাগ সময় কেউ ভাবেনি যে এটা বুঝিয়ে বলতে হবে।
`,
  [
    information(
      "F",
      `
14 evidence that less light does not make streets unsafe | F | found no increase in accidents or crime | The study looked at sixty-two councils. | গবেষণাটা বাষট্টিটা council নিয়ে।
15 a method of measuring that used the eyes of ordinary people | D | asked people all over the world to look up and to say which of several star maps resembled their own sky | More than fifty thousand people took part. | পঞ্চাশ হাজারের বেশি মানুষ অংশ নেন।
16 a solution that is used for a short time on certain nights | A | the lamps are turned off for twenty minutes, and the birds fly on | Only when there are more than a thousand birds. | শুধু এক হাজারের বেশি পাখি হলে।
17 how a cheaper product led to more consumption | E | As light became cheaper, people bought more of it | The product is light. | পণ্যটা হলো আলো।
18 young animals that go in the wrong direction | C | Young sea turtles hatch on dark beaches and crawl towards the brightest line they can see | They find a road instead of the sea. | সাগরের বদলে রাস্তা পায়।
`,
    ),
    features(
      ["Match each statement with the correct researcher.", "কোন কথাটা কোন গবেষকের?"],
      `
Stephen Emlen
Eva Knop
Christopher Kyba
Annette Krop-Benesch
`,
      `
19 He or she believes that modern lamps could be used in a better way. | D | can be dimmed, given a warmer colour and switched on only when somebody passes | She does not blame the technology. | তিনি প্রযুক্তিকে দোষ দেন না।
20 He or she compared places with and without artificial light. | B | placed street lamps in meadows that had never been lit and compared them with dark ones | Lit meadows and dark meadows. | আলোকিত আর অন্ধকার তৃণভূমি।
21 He or she used an artificial sky in an experiment. | A | who put young birds into a planetarium | In a planetarium one can turn the stars. | Planetarium-এ তারা ঘোরানো যায়।
22 He or she found that the problem grows faster than machines had shown. | C | he concluded that the night sky is growing brighter by almost ten per cent a year | The satellites measured only two per cent. | উপগ্রহ মেপেছিল মাত্র দুই শতাংশ।
`,
    ),
    sentences(
      "wordFromPassage",
      `
Birds prefer to travel at night because the air is cool and {23}.
Plants in lit meadows had fewer {24}.
Satellites cannot see light that is {25}.
In Fulda the light of the lamps falls only {26}.
`,
      `
23 | calm | when the air is calm and cool and the hawks are asleep | Calm means without much wind. | Calm মানে বাতাস কম।
24 | fruits;fruit | the plants produced fewer fruits | Insects visited the plants less often. | পোকারা গাছে কম গেছে।
25 | bluish | modern lamps give off a bluish light to which their instruments are blind | Bluish means a little blue. | Bluish মানে নীলচে।
26 | downwards | has shielded its lamps so that they shine only downwards | Down-wards, towards the ground. | Downwards মানে নিচের দিকে।
`,
    ),
  ],
);

const happiness = reading(
  3,
  "How happy are you, from nought to ten?",
  `
Once a year, newspapers all over the world report which country is the happiest. The winner is usually Finland, and every year the Finns are surprised. The ranking rests on a single question. People are asked to imagine a ladder with steps from nought at the bottom to ten at the top. The top is the best possible life for them, and the bottom the worst. On which step do they stand at the moment? About a thousand people in each country give a number, and the average of three years decides who is allowed to celebrate. | বছরে একবার সারা পৃথিবীর খবরের কাগজ জানায় কোন দেশ সবচেয়ে সুখী। সাধারণত জেতে Finland, আর প্রতি বছর Finland-এর মানুষ অবাক হয়। তালিকাটা দাঁড়িয়ে আছে একটামাত্র প্রশ্নের ওপর। মানুষকে একটা মই কল্পনা করতে বলা হয়, নিচে শূন্য থেকে ওপরে দশ পর্যন্ত ধাপ। ওপরেরটা তাদের জন্য সম্ভাব্য সেরা জীবন, নিচেরটা সবচেয়ে খারাপ। এই মুহূর্তে তারা কোন ধাপে? প্রতি দেশে প্রায় এক হাজার মানুষ একটা সংখ্যা দেন, আর তিন বছরের গড় ঠিক করে কে উৎসব করবে।
I do not want to make fun of this. For two hundred years governments have measured what is easy to measure, above all the goods and services that a country produces, and have then behaved as if that were the purpose of the country. A car accident raises the national product, because the car has to be repaired and the driver treated. An afternoon that a father spends with his daughter does not. Anybody who tries to correct this picture deserves our thanks. My doubts concern what happens afterwards, when a useful question has been turned into a league table. | আমি এ নিয়ে ঠাট্টা করতে চাই না। দুইশো বছর ধরে সরকারগুলো মেপেছে যা মাপা সহজ, সবার ওপরে দেশে তৈরি পণ্য আর সেবা, তারপর এমন আচরণ করেছে যেন সেটাই দেশের উদ্দেশ্য। গাড়ি দুর্ঘটনায় জাতীয় উৎপাদন বাড়ে, কারণ গাড়ি সারাতে হয়, চালকের চিকিৎসা লাগে। বাবা মেয়ের সাথে একটা বিকেল কাটালে বাড়ে না। এই ছবি শুধরানোর চেষ্টা যিনিই করেন তিনি আমাদের ধন্যবাদ পান। আমার সন্দেহ এর পরে যা হয় তা নিয়ে, যখন কাজের একটা প্রশ্নকে league table বানানো হয়।
The first doubt is about the word. Ask a Dane, a Japanese and a Brazilian whether they are happy, and they will understand three different things. In Japan it is thought unwise to claim too much happiness, since luck that is talked about may run away, and when Japanese people are asked for the ideal level, they name a lower number than Europeans do. Are they less happy, or more modest? The ladder cannot tell us. To be fair, its inventors knew this, and for that very reason their question avoids the word altogether. It is the newspapers that put it back. | প্রথম সন্দেহ শব্দটা নিয়ে। একজন Danish, একজন জাপানি আর একজন Brazilian-কে জিজ্ঞেস করুন তাঁরা সুখী কি না, তিনজন তিন জিনিস বুঝবেন। জাপানে বেশি সুখ দাবি করা বোকামি ধরা হয়, কারণ যে সৌভাগ্যের কথা বলা হয় তা পালাতে পারে, আর আদর্শ মাত্রা জিজ্ঞেস করলে জাপানিরা ইউরোপীয়দের চেয়ে কম সংখ্যা বলেন। তাঁরা কি কম সুখী, নাকি বেশি বিনয়ী? মইটা বলতে পারে না। সত্যি বলতে এর উদ্ভাবকরা এটা জানতেন, আর ঠিক সে কারণেই তাঁদের প্রশ্নে শব্দটা একেবারেই নেই। কাগজগুলোই সেটা ফিরিয়ে আনে।
The second doubt is about the moment. In a well-known experiment, people were asked to copy a sheet of paper before they answered questions about their lives. Some of them found a small coin on the copying machine, which the researchers had put there. Those who had found it reported that they were more satisfied with their lives as a whole. Later attempts to repeat such experiments have not always succeeded, and large surveys smooth out accidents of this kind. But the result reminds us that we do not carry a number inside us which only has to be read off, like the temperature of a patient. We make it up when somebody asks. | দ্বিতীয় সন্দেহ মুহূর্তটা নিয়ে। বিখ্যাত এক পরীক্ষায় জীবন নিয়ে প্রশ্নের উত্তর দেওয়ার আগে মানুষকে একটা কাগজ photocopy করতে বলা হয়। কেউ কেউ যন্ত্রের ওপর ছোট একটা মুদ্রা পান, গবেষকরাই যা রেখেছিলেন। যাঁরা পেয়েছিলেন তাঁরা জানান, পুরো জীবন নিয়েই তাঁরা বেশি সন্তুষ্ট। পরে এমন পরীক্ষা আবার করতে গিয়ে সবসময় মেলেনি, আর বড় জরিপে এ রকম আকস্মিকতা মিলিয়ে যায়। কিন্তু ফলটা মনে করায়, আমাদের ভেতরে এমন কোনো সংখ্যা নেই যা শুধু পড়ে নিলেই হয়, রোগীর তাপমাত্রার মতো। কেউ জিজ্ঞেস করলে আমরা সেটা বানাই।
The third doubt seems to me the most serious. As soon as a number is important, somebody will try to improve the number instead of the thing. Schools that are judged by examination results teach for the examination. Hospitals that are judged by waiting times let patients wait in the ambulance, where the clock has not yet started. Several governments have now declared happiness to be an aim of their policy, and one of them has appointed a minister for it. I should not like to live in a country where a smiling official reminds me, shortly before the survey, how well I am doing. | তৃতীয় সন্দেহটা আমার কাছে সবচেয়ে গুরুতর। একটা সংখ্যা গুরুত্বপূর্ণ হলেই কেউ না কেউ জিনিসটার বদলে সংখ্যাটা ভালো করার চেষ্টা করবে। পরীক্ষার ফল দিয়ে বিচার হলে স্কুল পরীক্ষার জন্যই পড়ায়। অপেক্ষার সময় দিয়ে বিচার হলে হাসপাতাল রোগীকে ambulance-এ অপেক্ষা করায়, যেখানে ঘড়ি তখনও চলতে শুরু করেনি। কয়েকটা সরকার এখন সুখকে নীতির লক্ষ্য ঘোষণা করেছে, একটা তো এর জন্য মন্ত্রীও নিয়োগ দিয়েছে। এমন দেশে থাকতে চাই না যেখানে জরিপের একটু আগে হাসিমুখের এক কর্মকর্তা মনে করিয়ে দেন আমি কত ভালো আছি।
Should we stop asking, then? By no means. The surveys have taught us things that we should not have learned in any other way. They show that money matters a great deal to those who have little and less and less to those who have much. They show that unemployment hurts far more than the loss of the wages can explain, and that people grow used to a larger house within a year but never to a longer way to work. Above all they show that the countries at the top have one thing in common. It is not the climate, as any visitor to Helsinki in November will confirm. It is that people there believe that a stranger who found their purse would bring it back. | তাহলে কি জিজ্ঞেস করা বন্ধ করব? মোটেই না। জরিপগুলো এমন কিছু শিখিয়েছে যা আর কোনোভাবে শিখতাম না। দেখায়, যাদের কম আছে তাদের কাছে টাকা অনেক জরুরি, আর যাদের বেশি আছে তাদের কাছে ক্রমে কম। দেখায়, বেকারত্ব কষ্ট দেয় হারানো মজুরির হিসাবের চেয়ে অনেক বেশি, আর মানুষ বড় বাড়িতে এক বছরেই অভ্যস্ত হয়ে যায়, কিন্তু কাজে যাওয়ার লম্বা পথে কখনোই না। সবচেয়ে বড় কথা, ওপরের দেশগুলোর একটা মিল আছে। সেটা আবহাওয়া নয়, নভেম্বরে Helsinki-তে যাওয়া যে কেউ তা বলবে। মিলটা হলো, সেখানকার মানুষ বিশ্বাস করে, অচেনা কেউ তাদের মানিব্যাগ পেলে ফেরত দেবে।
That is a finding on which one can act. A government cannot make anybody happy, and it should beware of trying. But it can see to it that courts are fair, that officials do not take bribes and that nobody is ruined by an illness. Trust grows on such ground, slowly, and it can be measured without ladders. Experimenters have left purses in the streets of many cities, with money and an address inside, and waited. In Helsinki, eleven out of twelve came back. I find this number more cheering than any ranking, and nobody had to be asked how he felt. | এই ফল নিয়ে কাজ করা যায়। সরকার কাউকে সুখী করতে পারে না, সে চেষ্টা থেকে সাবধান থাকাই ভালো। কিন্তু দেখতে পারে আদালত যেন ন্যায্য হয়, কর্মকর্তারা যেন ঘুষ না নেন, আর অসুখে যেন কেউ সর্বস্বান্ত না হয়। এমন জমিতে বিশ্বাস জন্মায়, ধীরে ধীরে, আর তা মই ছাড়াই মাপা যায়। পরীক্ষকরা অনেক শহরের রাস্তায় টাকা আর ঠিকানাসহ মানিব্যাগ ফেলে রেখে অপেক্ষা করেছেন। Helsinki-তে বারোটার এগারোটা ফিরে আসে। যেকোনো তালিকার চেয়ে এই সংখ্যাটা আমাকে বেশি আনন্দ দেয়, আর কাউকে জিজ্ঞেস করতে হয়নি তার কেমন লাগছে।
`,
  [
    mcq(`
27 What does the writer criticise about the way in which governments have measured success? / They have counted things that do not show how well people live. / They have not worked carefully enough. / They have compared themselves with other countries. / They have forgotten to count accidents. | A | have then behaved as if that were the purpose of the country | An accident counts, an afternoon with a child does not. | দুর্ঘটনা গোনা হয়, সন্তানের সাথে বিকেল হয় না।
28 What does the example of Japan show? / Japanese people are less happy than Europeans. / Happy people are usually lucky. / The same number may mean different things in different countries. / The question should use the word "happiness". | C | Are they less happy, or more modest? | A low number may come from modesty. | কম সংখ্যা বিনয় থেকেও আসতে পারে।
29 Why does the writer describe the experiment with the coin? / to prove that money makes people happy / to warn that our answers depend on small things / to show that researchers are not honest / to explain how a survey should be organised | B | We make it up when somebody asks. | A coin changed the answer about a whole life. | একটা মুদ্রা পুরো জীবন নিয়ে উত্তর বদলে দেয়।
30 What is the writer afraid of? / Waiting times in hospitals may become longer. / There may soon be too many surveys. / Examinations may become too difficult. / Governments may care more about the result than about people's lives. | D | somebody will try to improve the number instead of the thing | The number becomes more important than the thing. | জিনিসটার চেয়ে সংখ্যা বেশি গুরুত্ব পায়।
`),
    ynng(`
31 The people who invented the question with the ladder ignored the problem of the word "happy". | NO | its inventors knew this, and for that very reason their question avoids the word altogether | They knew the problem and avoided the word. | সমস্যাটা জানতেন, তাই শব্দটা এড়িয়ে যান।
32 Every country should have a minister for happiness. | NO | I should not like to live in a country where a smiling official reminds me | The writer does not like the idea. | ভাবনাটা লেখকের পছন্দ নয়।
33 Surveys about happiness have produced useful knowledge. | YES | The surveys have taught us things that we should not have learned in any other way. | He does not want to stop them. | তিনি বন্ধ করতে চান না।
34 People in Helsinki earn more than people in other capitals. | NOT GIVEN | It is not the climate, as any visitor to Helsinki in November will confirm. | Nothing is said about earnings. | আয়ের কথা কিছু বলা নেই।
35 It is possible to find out how much people trust each other without asking them. | YES | it can be measured without ladders | One can leave purses in the street and wait. | রাস্তায় মানিব্যাগ ফেলে রেখে অপেক্ষা করা যায়।
`),
    endings(
      `
is something that people do not get used to.
is less important than the weather.
has a weaker effect on those who are already rich.
was brought back by nearly everybody.
makes people sadder than the missing money would suggest.
can be given to people by a good government.
grows where the law treats everybody fairly.
`,
      `
36 More money | C | less and less to those who have much | It matters most to those who have little. | যাদের কম আছে তাদের কাছেই বেশি জরুরি।
37 A long journey to work | A | but never to a longer way to work | They grow used to a larger house, but not to this. | বড় বাড়িতে অভ্যস্ত হয়, এতে নয়।
38 Losing one's job | E | unemployment hurts far more than the loss of the wages can explain | The wages are the missing money. | হারানো মজুরিই সেই টাকা।
39 Trust | G | Trust grows on such ground, slowly | Such ground: fair courts and honest officials. | এমন জমি মানে ন্যায্য আদালত আর সৎ কর্মকর্তা।
40 A lost purse in Helsinki | D | In Helsinki, eleven out of twelve came back. | Eleven out of twelve is nearly everybody. | বারোটার এগারোটা মানে প্রায় সবাই।
`,
    ),
  ],
);

export const reading8: ReadingSection[] = [rickshaw, night, happiness];
