import type { Idea, IdeaTopic } from "@/features/labs/types";

import { t } from "../helpers";

/*
 * Arguments for the usual Task 2 topics. Each line is an idea:
 *   the point | because | for example        English first, then Bangla in the same order
 */

const ideas = (lines: string): Idea[] =>
  lines
    .trim()
    .split("\n")
    .map((line) => {
      const parts = line.split(" | ").map((part) => part.trim());
      if (parts.length !== 6) throw new Error(`An idea needs six parts: ${line}`);
      const [point, because, example, pointBn, becauseBn, exampleBn] = parts as [string, string, string, string, string, string];
      return { point: t(point, pointBn), because: t(because, becauseBn), example: t(example, exampleBn) };
    });

const words = (lines: string): [string, string][] =>
  lines.split(";").map((line) => line.split("=").map((part) => part.trim()) as [string, string]);

export const IDEAS: IdeaTopic[] = [
  {
    topic: "education",
    question: "Should children choose their own subjects at school?",
    yes: ideas(`
They work harder | people put more effort into something that they have chosen themselves | a pupil who loves drawing will practise at home without being told | তারা বেশি পরিশ্রম করে | নিজে বেছে নেওয়া জিনিসে মানুষ বেশি খাটে | যে ছবি আঁকতে ভালোবাসে সে বলা ছাড়াই বাসায় practice করে
They learn to decide | making small choices early prepares them for larger ones | choosing between music and computing at twelve is a safe first step | সিদ্ধান্ত নিতে শেখে | ছোট সিদ্ধান্ত বড় সিদ্ধান্তের প্রস্তুতি | বারো বছরে music আর computing-এর মধ্যে বাছা একটা নিরাপদ প্রথম ধাপ`),
    no: ideas(`
They do not know yet what they will need | interests change quickly at that age | many adults regret having given up mathematics too early | পরে কী লাগবে তা এখনও জানে না | ওই বয়সে আগ্রহ দ্রুত বদলায় | অনেকেই আগেভাগে অঙ্ক ছেড়ে পরে আফসোস করেন
Basic subjects would suffer | without reading, writing and numbers, other subjects are out of reach | a future doctor cannot do without chemistry | মূল বিষয়গুলো পিছিয়ে পড়বে | পড়া, লেখা আর অঙ্ক ছাড়া অন্য বিষয় ধরা যায় না | ভবিষ্যতের ডাক্তারের chemistry ছাড়া চলে না`),
    words: words("compulsory = বাধ্যতামূলক; to drop a subject = বিষয় ছেড়ে দেওয়া; curriculum = পাঠ্যক্রম; to gain knowledge = জ্ঞান অর্জন; academic results = পড়াশোনার ফল; practical skills = হাতেকলমে দক্ষতা"),
  },
  {
    topic: "work",
    question: "Is a high salary more important than enjoying your job?",
    yes: ideas(`
Money gives security | bills, rent and school fees come every month | a parent with a well-paid job can plan for the family | টাকা নিরাপত্তা দেয় | প্রতি মাসেই বিল, ভাড়া আর স্কুলের বেতন আসে | ভালো বেতনের বাবা-মা পরিবারের পরিকল্পনা করতে পারেন
It buys free time later | people who save early can stop working sooner | some engineers work abroad for ten years and then start a small business at home | পরে অবসর কেনা যায় | আগে জমালে আগে থামা যায় | কিছু engineer দশ বছর বিদেশে কাজ করে দেশে ছোট ব্যবসা শুরু করেন`),
    no: ideas(`
Unhappy workers do poor work | boredom leads to mistakes and long absences | staff who dislike their job often leave within a year | অসুখী কর্মী ভালো কাজ করে না | একঘেয়েমি থেকে ভুল আর অনুপস্থিতি হয় | কাজ অপছন্দ হলে অনেকে এক বছরেই ছাড়েন
Work takes up most of the day | nobody can switch off eight unhappy hours in the evening | stress from the office often ends up at the dinner table | দিনের বেশির ভাগই কাজে যায় | আট ঘণ্টার অশান্তি সন্ধ্যায় বন্ধ করা যায় না | Office-এর চাপ অনেক সময় খাবার টেবিলে এসে পৌঁছায়`),
    words: words("job satisfaction = কাজে তৃপ্তি; to earn a living = জীবিকা অর্জন; a well-paid job = ভালো বেতনের কাজ; work-life balance = কাজ ও জীবনের ভারসাম্য; to be promoted = পদোন্নতি পাওয়া; financial security = আর্থিক নিরাপত্তা"),
  },
  {
    topic: "food",
    question: "Should governments tax unhealthy food?",
    yes: ideas(`
Higher prices change what people buy | most shoppers compare prices before anything else | after a tax on sweet drinks, shops in several countries sold fewer of them | বেশি দামে কেনার অভ্যাস বদলায় | বেশির ভাগ ক্রেতা আগে দাম দেখেন | মিষ্টি পানীয়ে কর বসানোর পর কয়েকটা দেশে বিক্রি কমেছে
The money can pay for health care | diseases caused by diet cost the state a great deal | the income could build sports grounds or support school meals | টাকাটা চিকিৎসায় লাগানো যায় | খাবার থেকে হওয়া রোগে রাষ্ট্রের অনেক খরচ | এই আয়ে মাঠ বা স্কুলের খাবার হতে পারে`),
    no: ideas(`
It hits poor families hardest | they spend a larger part of their income on food | a cheap snack may be all that a worker can afford at noon | গরিব পরিবারে চাপ বেশি পড়ে | তাদের আয়ের বড় অংশ খাবারে যায় | দুপুরে একজন শ্রমিকের হয়তো সস্তা নাশতারই সামর্থ্য আছে
People need knowledge more than punishment | a tax does not teach anyone to cook | cooking lessons at school have a longer effect | শাস্তির চেয়ে জ্ঞান বেশি দরকার | কর কাউকে রান্না শেখায় না | স্কুলে রান্না শেখালে ফল দীর্ঘদিন থাকে`),
    words: words("a balanced diet = সুষম খাবার; processed food = প্রক্রিয়াজাত খাবার; obesity = স্থূলতা; to raise awareness = সচেতনতা বাড়ানো; public health = জনস্বাস্থ্য; to cut down on sugar = চিনি কমানো"),
  },
  {
    topic: "transport",
    question: "Should private cars be banned from city centres?",
    yes: ideas(`
The air becomes cleaner | traffic is one of the main sources of dirt in the air of cities | children in a street without cars can play outside again | বাতাস পরিষ্কার হয় | শহরের দূষণের বড় উৎস যানবাহন | গাড়ি ছাড়া রাস্তায় শিশুরা আবার বাইরে খেলতে পারে
Space is given back to people | a parked car needs as much room as a small room | old car parks can become markets or gardens | মানুষ জায়গা ফিরে পায় | একটা গাড়ি রাখতে ছোট একটা ঘরের সমান জায়গা লাগে | পুরোনো parking বাজার বা বাগান হতে পারে`),
    no: ideas(`
Some people depend on a car | not everyone can walk to a bus stop | an elderly patient may need to be driven to the hospital door | কিছু মানুষের গাড়ি ছাড়া চলে না | সবাই bus stop পর্যন্ত হাঁটতে পারেন না | বয়স্ক রোগীকে হাসপাতালের দরজা পর্যন্ত নিতে হতে পারে
Shops may lose customers | people from outside will drive to a shopping centre with parking | small traders often have no savings to survive a bad year | দোকান ক্রেতা হারাতে পারে | বাইরের মানুষ parking আছে এমন shopping centre-এ যাবেন | ছোট ব্যবসায়ীর খারাপ বছর সামলানোর সঞ্চয় থাকে না`),
    words: words("traffic congestion = যানজট; public transport = গণপরিবহন; exhaust fumes = গাড়ির ধোঁয়া; a pedestrian area = হাঁটার এলাকা; to commute = কাজে যাতায়াত করা; infrastructure = অবকাঠামো"),
  },
  {
    topic: "environment",
    question: "Can ordinary people do much to protect the environment?",
    yes: ideas(`
Small actions add up | millions of homes together use enormous amounts of energy | if every family switched off one lamp, a whole power station could rest | ছোট কাজ জমে বড় হয় | লাখ লাখ বাসা মিলে বিপুল শক্তি খরচ করে | প্রতি পরিবার একটা বাতি নেভালে আস্ত একটা বিদ্যুৎকেন্দ্র বিশ্রাম পেত
Companies follow their customers | firms sell whatever people want to buy | many shops stopped giving free plastic bags when customers brought their own | Company ক্রেতার পেছনে চলে | মানুষ যা কেনে, তা-ই বিক্রি হয় | ক্রেতারা নিজের ব্যাগ আনায় অনেক দোকান ফ্রি plastic ব্যাগ বন্ধ করেছে`),
    no: ideas(`
The largest causes lie elsewhere | factories and power stations produce far more than any home | recycling a bottle does little if the factory beside it burns coal | বড় কারণগুলো অন্য জায়গায় | কারখানা আর বিদ্যুৎকেন্দ্র বাসার চেয়ে অনেক বেশি দূষণ করে | পাশের কারখানা কয়লা পোড়ালে একটা বোতল recycle করে লাভ সামান্য
Greener choices cost more | people with low incomes cannot afford them | an electric car is out of reach for most families | পরিবেশবান্ধব জিনিসের দাম বেশি | কম আয়ের মানুষের সামর্থ্যে কুলায় না | বেশির ভাগ পরিবারের কাছে electric গাড়ি নাগালের বাইরে`),
    words: words("climate change = জলবায়ু পরিবর্তন; renewable energy = নবায়নযোগ্য শক্তি; to reduce waste = বর্জ্য কমানো; carbon emissions = carbon নিঃসরণ; to recycle = আবার ব্যবহারযোগ্য করা; to take responsibility = দায়িত্ব নেওয়া"),
  },
  {
    topic: "technology",
    question: "Has social media done more harm than good?",
    yes: ideas(`
False news spreads easily | nobody checks a post before thousands have read it | invented cures often appear during an illness | মিথ্যা খবর সহজে ছড়ায় | হাজার মানুষ পড়ার আগে কেউ যাচাই করে না | কোনো রোগের সময় বানানো চিকিৎসা প্রায়ই ছড়ায়
People compare themselves with others | users see only the best moments of other lives | teenagers may feel that everyone else is happier | মানুষ নিজেকে অন্যের সাথে তুলনা করে | অন্যের জীবনের শুধু সেরা মুহূর্তগুলো দেখা যায় | কিশোররা ভাবতে পারে সবাই তাদের চেয়ে সুখী`),
    no: ideas(`
It keeps families together | distance no longer means silence | a worker in Dubai can see his daughter every evening | পরিবারকে কাছে রাখে | দূরত্ব মানে আর চুপ থাকা নয় | Dubai-এর একজন কর্মী প্রতি সন্ধ্যায় মেয়েকে দেখতে পান
It gives a voice to small businesses | advertising used to be only for rich companies | a woman who sews at home can find customers in another city | ছোট ব্যবসা নিজের কথা বলতে পারে | আগে বিজ্ঞাপন শুধু বড় company দিতে পারত | ঘরে সেলাই করেন এমন একজন অন্য শহরেও ক্রেতা পান`),
    words: words("misinformation = ভুল তথ্য; to go viral = দ্রুত ছড়িয়ে পড়া; privacy = ব্যক্তিগত গোপনীয়তা; to stay in touch = যোগাযোগ রাখা; addictive = আসক্তিকর; user = ব্যবহারকারী"),
  },
  {
    topic: "society",
    question: "Are longer prison sentences the best way to reduce crime?",
    yes: ideas(`
Dangerous people are kept away from others | nobody can rob a shop from inside a prison | the public feels safer when violent offenders are not on the street | বিপজ্জনক মানুষ দূরে থাকে | জেলের ভেতর থেকে দোকান লুট করা যায় না | হিংস্র অপরাধী রাস্তায় না থাকলে মানুষ নিরাপদ বোধ করে
The fear of punishment can stop people | many think about the risk before they act | drivers slow down where speeding is punished severely | শাস্তির ভয়ে মানুষ থামতে পারে | অনেকে কাজের আগে ঝুঁকি ভাবে | কড়া শাস্তি থাকলে driver গতি কমায়`),
    no: ideas(`
Prison can make things worse | prisoners spend years among other criminals | a young thief may come out with new contacts and no job | জেলে অবস্থা আরও খারাপ হতে পারে | বন্দিরা বছরের পর বছর অন্য অপরাধীর সাথে থাকে | কমবয়সী চোর নতুন চেনাজানা নিয়ে, কিন্তু কাজ ছাড়াই বের হতে পারে
It does not touch the causes | poverty and a lack of education lead many people to crime | job training costs less than keeping somebody in prison for years | মূল কারণে হাত পড়ে না | দারিদ্র্য আর শিক্ষার অভাবে অনেকে অপরাধে যায় | বছরের পর বছর জেলে রাখার চেয়ে কাজ শেখানো সস্তা`),
    words: words("to commit a crime = অপরাধ করা; an offender = অপরাধী; a deterrent = যা ভয় দেখিয়ে ঠেকায়; rehabilitation = সংশোধন; the victim = ভুক্তভোগী; community service = সমাজের জন্য কাজ"),
  },
  {
    topic: "business",
    question: "Is advertising good for society?",
    yes: ideas(`
It informs customers | people cannot buy what they have never heard of | farmers learn about better seeds from simple posters | ক্রেতা জানতে পারেন | না জানলে কেনা যায় না | সাধারণ poster থেকে কৃষক ভালো বীজের কথা জানেন
It pays for things we use free | newspapers, websites and sport depend on this income | a football match on television is free because companies pay for it | ফ্রি জিনিসের খরচ দেয় | পত্রিকা, website আর খেলা এই আয়ে চলে | TV-তে football ফ্রি, কারণ company টাকা দেয়`),
    no: ideas(`
It creates wishes that nobody had before | the same message is repeated until it seems true | children ask for toys that they forget after a week | এমন চাহিদা বানায় যা আগে ছিল না | একই কথা বারবার শুনে সত্যি মনে হয় | শিশুরা এমন খেলনা চায় যা এক সপ্তাহেই ভুলে যায়
It can mislead | products are shown as better than they are | food looks fresh in a picture and dry on the plate | ভুল ধারণা দিতে পারে | জিনিসকে আসলের চেয়ে ভালো দেখানো হয় | ছবিতে তাজা খাবার প্লেটে শুকনো`),
    words: words("consumer = ভোক্তা; to promote a product = পণ্যের প্রচার; misleading = বিভ্রান্তিকর; brand loyalty = এক brand-এ টান; a target audience = যাদের জন্য বানানো; to make a profit = লাভ করা"),
  },
  {
    topic: "science",
    question: "Should scientific research be paid for by governments?",
    yes: ideas(`
Some research brings no quick profit | companies look for results that they can sell soon | rare diseases are studied mostly with public money | কিছু গবেষণায় তাড়াতাড়ি লাভ হয় না | Company চায় তাড়াতাড়ি বেচা যায় এমন ফল | বিরল রোগের গবেষণা বেশির ভাগ জনগণের টাকায় চলে
The results belong to everyone | private firms may keep their discoveries secret | the weather data of a state service can be used by any farmer | ফল সবার হয় | Company আবিষ্কার গোপন রাখতে পারে | সরকারি আবহাওয়ার তথ্য যেকোনো কৃষক ব্যবহার করতে পারেন`),
    no: ideas(`
Companies work faster | they lose money when a project takes too long | phones improve every year because rivals compete | Company দ্রুত কাজ করে | দেরি হলে তাদের লোকসান | প্রতিযোগিতার কারণে phone প্রতি বছর ভালো হয়
The state has more urgent duties | money spent on a telescope cannot build a clinic | many villages still have no clean water | রাষ্ট্রের আরও জরুরি কাজ আছে | Telescope-এ দেওয়া টাকায় clinic হয় না | অনেক গ্রামে এখনও পরিষ্কার পানি নেই`),
    words: words("to carry out research = গবেষণা করা; a breakthrough = বড় সাফল্য; funding = অর্থায়ন; evidence = প্রমাণ; to benefit society = সমাজের উপকার করা; long-term = দীর্ঘমেয়াদি"),
  },
  {
    topic: "culture",
    question: "Is it important to protect old buildings?",
    yes: ideas(`
They show where a town comes from | history in a book is hard to imagine | pupils remember a visit to a palace for years | শহর কোথা থেকে এসেছে তা দেখায় | বইয়ের ইতিহাস কল্পনা করা কঠিন | প্রাসাদ দেখতে যাওয়ার কথা শিক্ষার্থীরা বছরের পর বছর মনে রাখে
They attract visitors | tourists do not travel to see another office block | the old quarter of a city often earns more than the new one | দর্শনার্থী আনে | আরেকটা office building দেখতে কেউ আসে না | পুরোনো এলাকা প্রায়ই নতুনটার চেয়ে বেশি আয় করে`),
    no: ideas(`
Repairs cost a great deal | old materials and skills are rare | the same sum could house many families | মেরামতে অনেক খরচ | পুরোনো উপকরণ আর কারিগর দুর্লভ | একই টাকায় অনেক পরিবারের ঘর হয়
Cities have to change | narrow streets and dark rooms do not suit modern life | a hospital cannot always be fitted into a building from 1850 | শহরকে বদলাতে হয় | সরু গলি আর অন্ধকার ঘর আধুনিক জীবনে মানায় না | 1850 সালের building-এ সবসময় হাসপাতাল বসানো যায় না`),
    words: words("heritage = ঐতিহ্য; to preserve = সংরক্ষণ করা; to demolish = ভেঙে ফেলা; a landmark = পরিচিত স্থাপনা; to restore = আগের অবস্থায় ফেরানো; national identity = জাতীয় পরিচয়"),
  },
  {
    topic: "world",
    question: "Does tourism help the people who live in a place?",
    yes: ideas(`
It creates jobs | visitors need beds, food and guides | a village beside a beach can feed its families all year | কাজ তৈরি করে | দর্শনার্থীর থাকা, খাওয়া আর guide লাগে | সৈকতের পাশের গ্রাম সারা বছর চলতে পারে
It keeps traditions alive | old skills are worth money again | weavers find buyers for patterns that were nearly forgotten | ঐতিহ্য বাঁচিয়ে রাখে | পুরোনো দক্ষতার আবার দাম হয় | তাঁতিরা প্রায় ভুলে যাওয়া নকশার ক্রেতা পান`),
    no: ideas(`
Prices rise for local people | owners prefer to rent to tourists | young couples have to leave the centre of famous cities | স্থানীয়দের জন্য দাম বাড়ে | মালিক পর্যটককে ভাড়া দিতে চান | বিখ্যাত শহরের কেন্দ্র থেকে তরুণ দম্পতিদের সরে যেতে হয়
Nature is damaged | thousands of feet walk over the same path | rubbish is left on beaches where turtles lay their eggs | প্রকৃতির ক্ষতি হয় | একই পথে হাজার মানুষের পা পড়ে | কচ্ছপ ডিম পাড়ে এমন সৈকতে ময়লা পড়ে থাকে`),
    words: words("a source of income = আয়ের উৎস; local residents = স্থানীয় বাসিন্দা; mass tourism = বিপুল পর্যটন; to attract visitors = দর্শনার্থী টানা; cultural exchange = সংস্কৃতির আদানপ্রদান; overcrowded = অতিরিক্ত ভিড়"),
  },
  {
    topic: "people",
    question: "Should grandparents live with their children and grandchildren?",
    yes: ideas(`
Everyone has someone to rely on | grandparents look after children, and later they are looked after themselves | parents can work without paying for a nursery | সবার পাশে কেউ থাকে | দাদা-দাদি শিশু দেখেন, পরে তাঁদেরও দেখা হয় | Nursery-র খরচ ছাড়াই বাবা-মা কাজ করতে পারেন
Children learn from their stories | older people remember how life used to be | family recipes and songs are passed on at the kitchen table | শিশুরা গল্প থেকে শেখে | বয়স্করা আগের জীবন মনে রাখেন | রান্নাঘরের টেবিলেই পারিবারিক রান্না আর গান এক প্রজন্ম থেকে আরেক প্রজন্মে যায়`),
    no: ideas(`
There is little privacy | three generations want different things from one living room | teenagers often have nowhere quiet to study | নিজের জায়গা কমে যায় | এক বসার ঘরে তিন প্রজন্মের তিন রকম চাওয়া | কিশোরদের প্রায়ই পড়ার মতো শান্ত জায়গা থাকে না
Ideas about raising children differ | what was normal in the past may not fit today | parents and grandparents may argue about sweets and screens | সন্তান পালন নিয়ে মত আলাদা | আগে যা স্বাভাবিক ছিল আজ তা না-ও মানাতে পারে | মিষ্টি আর screen নিয়ে বাবা-মা আর দাদা-দাদির তর্ক হতে পারে`),
    words: words("an extended family = বড় পরিবার; a generation gap = প্রজন্মের ব্যবধান; to bring up children = সন্তান পালন করা; elderly relatives = বয়স্ক আত্মীয়; to rely on = ভরসা করা; privacy = নিজের জায়গা"),
  },
];
