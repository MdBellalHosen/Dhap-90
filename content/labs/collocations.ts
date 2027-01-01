import type { CollocationTopic } from "@/features/labs/types";

import { t } from "../helpers";

/* [the word to choose] and its partner | Bangla | wrong choices | example */

function topic(id: string, title: CollocationTopic["title"], lines: string): CollocationTopic {
  return {
    id,
    title,
    items: lines
      .trim()
      .split("\n")
      .map((line) => {
        const [text, bn, wrong, example] = line.split("|").map((part) => part.trim()) as [string, string, string, string];
        const gap = /\[(.+)\]/.exec(text)?.[1];
        if (!gap || !example) throw new Error(`Write it as [make] a decision | bn | do, take | example: ${line}`);
        return { text: text.replace(/[[\]]/g, ""), bn, gap, wrong: wrong.split(",").map((word) => word.trim()), example };
      }),
  };
}

export const COLLOCATIONS: CollocationTopic[] = [
  topic("everyday", t("Everyday life", "দৈনন্দিন জীবন"), `
[make] a decision|সিদ্ধান্ত নেওয়া|do, give|You have to make a decision today.
[do] the housework|ঘরের কাজ করা|make, have|We do the housework together.
[have] a shower|গোসল করা|make, do|I have a shower before breakfast.
[take] a break|বিরতি নেওয়া|make, do|Let's take a break for ten minutes.
[make] a mistake|ভুল করা|do, have|Everybody makes mistakes.
[pay] attention|মনোযোগ দেওয়া|give to, make|Please pay attention to the signs.
[keep] a promise|কথা রাখা|hold, do|He always keeps his promises.
[catch] a cold|ঠান্ডা লাগা|take, make|I caught a cold last week.
[spend] time|সময় কাটানো|pass by, use up|I spend a lot of time outside.
[tell] the truth|সত্যি বলা|say, speak|She told the truth about the money.
[break] a habit|অভ্যাস ছাড়া|cut, stop up|It is hard to break a habit.
[run] late|দেরি হয়ে যাওয়া|go, make|The bus is running late.`),
  topic("education", t("Education", "পড়াশোনা"), `
[take] an exam|পরীক্ষা দেওয়া|give, make|I take my last exam on Monday.
[pass] an exam|পরীক্ষায় পাস করা|win, succeed|She passed the exam easily.
[do] homework|বাড়ির কাজ করা|make, write|He does his homework after dinner.
[attend] a lecture|lecture-এ যাওয়া|join to, follow up|Hundreds of students attend the lectures.
[gain] knowledge|জ্ঞান অর্জন করা|win, earn|Travel helps you to gain knowledge.
[take] notes|নোট নেওয়া|make up, do|Take notes while you listen.
[meet] a deadline|সময়মতো শেষ করা|reach, catch|We worked all night to meet the deadline.
[higher] education|উচ্চশিক্ষা|upper, taller|Higher education is free in some countries.
[learn] by heart|মুখস্থ করা|study, know|Do not learn your answers by heart.
a [steep] learning curve|শুরুতে দ্রুত অনেক কিছু শেখার চাপ|high, sharp|New teachers face a steep learning curve.
[drop] out of school|স্কুল ছেড়ে দেওয়া|fall, leave|Some children drop out of school to work.
[broaden] your horizons|চিন্তার জগৎ বড় করা|widen out, grow|Studying abroad can broaden your horizons.`),
  topic("work", t("Work", "কাজ"), `
[apply] for a job|চাকরির আবেদন করা|ask, request|She applied for a job at the bank.
[earn] a living|জীবিকা চালানো|win, gain|He earns a living as a driver.
[work] overtime|বাড়তি সময় কাজ করা|make, do|Nurses often work overtime.
a [heavy] workload|কাজের ভারী চাপ|strong, big|Teachers have a heavy workload.
[job] satisfaction|কাজে তৃপ্তি|work, labour|For many people job satisfaction matters more than pay.
[take] responsibility|দায়িত্ব নেওয়া|make, do|Managers must take responsibility for mistakes.
[run] a business|ব্যবসা চালানো|drive, make|My aunt runs a small business.
[reach] an agreement|একমত হওয়া|arrive, touch|The two sides reached an agreement.
a [tight] budget|সীমিত বাজেট|narrow, thin|The project has a tight budget.
[boost] productivity|কর্মক্ষমতা বাড়ানো|lift, push|A good night's sleep boosts productivity.
[career] prospects|পেশায় এগোনোর সম্ভাবনা|work, job's|The course improves your career prospects.
[strike] a balance|ভারসাম্য আনা|hit, make up|It is hard to strike a balance between work and family.`),
  topic("health", t("Food and health", "খাবার ও স্বাস্থ্য"), `
a [balanced] diet|সুষম খাবার|equal, level|A balanced diet includes vegetables and fish.
[regular] exercise|নিয়মিত ব্যায়াম|usual, normal|Regular exercise keeps your heart strong.
[junk] food|অস্বাস্থ্যকর খাবার|bad, rubbish|Children eat too much junk food.
[lose] weight|ওজন কমা|drop, miss|He lost weight when he stopped drinking cola.
[raise] awareness|সচেতনতা বাড়ানো|lift, grow|The campaign raised awareness of the disease.
[mental] health|মানসিক স্বাস্থ্য|mind, brain|Mental health is as important as physical health.
[life] expectancy|গড় আয়ু|living, age|Life expectancy has risen in most countries.
a [sedentary] lifestyle|বসে থাকার জীবন|sitting, lazy|Office workers often have a sedentary lifestyle.
[suffer] from stress|মানসিক চাপে ভোগা|pain, have|Many students suffer from stress.
[take] medicine|ওষুধ খাওয়া|eat, drink|Take this medicine twice a day.
[medical] treatment|চিকিৎসা|doctor, health|Some villages have no access to medical treatment.
[put] on weight|ওজন বাড়া|get, take|I put on weight during the winter.`),
  topic("city", t("Transport and cities", "যানবাহন ও শহর"), `
[heavy] traffic|প্রচুর যানজট|strong, big|We were late because of heavy traffic.
[public] transport|গণপরিবহন|common, open|Good public transport reduces pollution.
the [rush] hour|ব্যস্ত সময়|busy, quick|I never drive in the rush hour.
[traffic] congestion|যানজট|car, road's|Traffic congestion costs the city millions.
[commute] to work|রোজ কাজে যাতায়াত করা|travel over, move|Thousands of people commute to work by train.
[residential] area|আবাসিক এলাকা|living, home|Factories are not allowed in a residential area.
the cost of [living]|জীবনযাত্রার খরচ|life, live|The cost of living is high in the capital.
[affordable] housing|সাধ্যের মধ্যে বাসা|payable, low|Young families need affordable housing.
[urban] sprawl|শহরের এলোমেলো বিস্তার|city, town|Urban sprawl has swallowed many farms.
[green] spaces|খোলা সবুজ জায়গা|nature, garden|Cities need more green spaces.
[within] walking distance|হেঁটে যাওয়ার মতো দূরত্বে|inside, under|The school is within walking distance.
[road] safety|সড়ক নিরাপত্তা|street's, way|Children learn about road safety at school.`),
  topic("environment", t("Environment", "পরিবেশ"), `
[climate] change|জলবায়ু পরিবর্তন|weather, air|Climate change affects farmers first.
[global] warming|বৈশ্বিক উষ্ণতা|world, earth|Global warming is melting the ice.
[renewable] energy|নবায়নযোগ্য শক্তি|returning, repeated|Wind is a form of renewable energy.
[fossil] fuels|জীবাশ্ম জ্বালানি|old, ancient|Coal and oil are fossil fuels.
[cut] down trees|গাছ কাটা|break, take|They cut down trees to build a road.
[endangered] species|বিপন্ন প্রজাতি|danger, risky|The tiger is an endangered species.
[reduce] emissions|দূষণকারী গ্যাস কমানো|lower down, little|Electric buses reduce emissions.
[natural] resources|প্রাকৃতিক সম্পদ|nature, wild|The country is rich in natural resources.
[cause] damage|ক্ষতি করা|make, do up|Floods cause damage every year.
[take] action|পদক্ষেপ নেওয়া|make, do|Governments must take action now.
[carbon] footprint|কাজকর্মে কতটা কার্বন ছাড়া হয়|gas, coal|Flying increases your carbon footprint.
[raise] sea levels|সমুদ্রের পানি বাড়ানো|rise, grow|Melting ice raises sea levels.`),
  topic("technology", t("Technology and media", "প্রযুক্তি ও গণমাধ্যম"), `
[social] media|সামাজিক যোগাযোগমাধ্যম|society, public|He gets his news from social media.
[surf] the internet|internet-এ ঘোরা|swim, walk|She surfs the internet for hours.
[state-of-the-art] equipment|সর্বাধুনিক যন্ত্রপাতি|new-time, high-level|The lab has state-of-the-art equipment.
[gain] access|প্রবেশাধিকার পাওয়া|win, earn|Hackers gained access to the files.
a [technological] breakthrough|প্রযুক্তির বড় সাফল্য|machine, computer|The battery was a technological breakthrough.
[keep] in touch|যোগাযোগ রাখা|hold, stay on|I keep in touch with my cousins by video.
[spread] fake news|ভুয়া খবর ছড়ানো|throw, open|People spread fake news without checking it.
[go] viral|দ্রুত ছড়িয়ে পড়া|run, be made|The video went viral in one night.
[invade] privacy|ব্যক্তিগত গোপনীয়তায় হাত দেওয়া|enter, attack|Some apps invade your privacy.
[become] obsolete|অচল হয়ে যাওয়া|get old, do|Many devices become obsolete in two years.
[artificial] intelligence|কৃত্রিম বুদ্ধিমত্তা|false, machine|Artificial intelligence can read X-rays.
[data] protection|তথ্যের সুরক্ষা|number, fact|New laws deal with data protection.`),
  topic("society", t("Society and law", "সমাজ ও আইন"), `
[commit] a crime|অপরাধ করা|make, do|He committed the crime when he was sixteen.
[break] the law|আইন ভাঙা|cut, destroy|You break the law if you drive without a licence.
[pass] a law|আইন পাস করা|give, go|Parliament passed a law against plastic bags.
[serve] a sentence|সাজা খাটা|stay, work|She served a sentence of two years.
[community] service|সমাজসেবামূলক সাজা বা কাজ|society, people|Young offenders do community service.
[gender] equality|নারী-পুরুষের সমতা|sex's, woman|Gender equality begins at home.
[bridge] the gap|ব্যবধান কমানো|close up on, fill out|The programme bridges the gap between rich and poor.
[social] inequality|সামাজিক অসমতা|public, society|Free education can reduce social inequality.
[play] a role|ভূমিকা রাখা|make, do|Parents play a role in preventing crime.
the [crime] rate|অপরাধের হার|criminal, police|The crime rate fell by a tenth.
[impose] a fine|জরিমানা করা|put up, make|The city imposes a fine for litter.
[voluntary] work|স্বেচ্ছাসেবা|free, willing|She does voluntary work at a hospital.`),
  topic("economy", t("Economy and business", "অর্থনীতি ও ব্যবসা"), `
[economic] growth|অর্থনৈতিক প্রবৃদ্ধি|money, business|Economic growth was slow last year.
[create] jobs|কর্মসংস্থান তৈরি করা|do, build out|The new factory created four hundred jobs.
[launch] a product|পণ্য বাজারে আনা|begin, throw|They launched the product in May.
[meet] demand|চাহিদা মেটানো|reach, see|Farmers cannot meet the demand for rice.
a [sharp] increase|হঠাৎ বড় বৃদ্ধি|hard, pointed|There was a sharp increase in prices.
[reach] a peak|সর্বোচ্চে পৌঁছানো|arrive, get on|Sales reached a peak in July.
[remain] stable|স্থির থাকা|be stayed, hold|The number of visitors remained stable.
[make] a profit|লাভ করা|do, win|The shop made a profit in its first year.
[go] bankrupt|দেউলিয়া হওয়া|fall, become to|The airline went bankrupt.
a [global] market|বিশ্ববাজার|earth, world|They sell their tea on a global market.
[raise] taxes|কর বাড়ানো|rise, grow|The government raised taxes on cigarettes.
[account] for|মোট অংশের কতটা তা হওয়া|count, make|Exports account for half of the income.`),
  topic("science", t("Science and research", "বিজ্ঞান ও গবেষণা"), `
[conduct] research|গবেষণা করা|make, drive|The university conducts research on sleep.
[carry] out an experiment|পরীক্ষা চালানো|take, bring|They carried out an experiment with mice.
[collect] data|তথ্য সংগ্রহ করা|pick up on, earn|Students collected data for a month.
[draw] a conclusion|সিদ্ধান্তে পৌঁছানো|paint, write|It is too early to draw a conclusion.
[strong] evidence|জোরালো প্রমাণ|heavy, hard|There is strong evidence that smoking kills.
a [wide] range|নানা রকম|big, fat|The study covers a wide range of ages.
[raise] a question|প্রশ্ন তোলা|lift, rise|The results raise an important question.
[shed] light on|পরিষ্কার করে বোঝানো|throw off, open|The letters shed light on her life.
[play] a part|ভূমিকা রাখা|make, do|Luck played a part in the discovery.
[test] a theory|তত্ত্ব যাচাই করা|try on, taste|They tested the theory on real patients.
[come] to light|প্রকাশ পাওয়া|go, arrive|New facts came to light last year.
[widely] accepted|সবার কাছে গৃহীত|largely by, broad|The idea is now widely accepted.`),
  topic("culture", t("Culture and the arts", "সংস্কৃতি ও শিল্প"), `
[cultural] heritage|সাংস্কৃতিক ঐতিহ্য|culture, old|The mosque is part of our cultural heritage.
a [work] of art|শিল্পকর্ম|job, piece in|This carpet is a work of art.
[preserve] traditions|ঐতিহ্য ধরে রাখা|stay, guard on|Festivals help to preserve traditions.
a [tourist] attraction|পর্যটকদের আকর্ষণ|tour, visitor's|The old palace is a tourist attraction.
[historical] significance|ঐতিহাসিক গুরুত্ব|history, past|The bridge has historical significance.
[pass] down stories|প্রজন্ম থেকে প্রজন্মে গল্প বলা|give, send|Grandparents pass down stories to children.
[wide] appeal|অনেকের কাছে আকর্ষণ|large, fat|Her novels have wide appeal.
[attract] visitors|দর্শক টানা|pull, call|The museum attracts visitors from all over the world.
[express] emotions|আবেগ প্রকাশ করা|say out, tell|Music helps us to express emotions.
[live] music|সরাসরি গান|alive, living|The cafe has live music on Fridays.
[make] an impression|ছাপ ফেলা|do, give up|The dancers made an impression on everybody.
a [sense] of identity|আত্মপরিচয়ের বোধ|feel, mind|Language gives people a sense of identity.`),
  topic("essay", t("Words for essays", "Essay-র শব্দ"), `
[play] an important role|গুরুত্বপূর্ণ ভূমিকা রাখা|make, do|Schools play an important role in society.
[have] an impact on|প্রভাব ফেলা|do, give up|Adverts have an impact on children.
[tackle] a problem|সমস্যা মোকাবিলা করা|catch, hit|Cities must tackle the problem of waste.
a [viable] solution|বাস্তবসম্মত সমাধান|living, possibly|Solar power is a viable solution.
[widespread] belief|প্রচলিত ধারণা|far, wide|There is a widespread belief that money brings happiness.
[to] some extent|কিছু পরিমাণে|in, at|I agree with this view to some extent.
[bear] in mind|মনে রাখা|carry, have|Bear in mind that prices change.
[outweigh] the disadvantages|অসুবিধার চেয়ে বেশি হওয়া|overcome, win|The benefits outweigh the disadvantages.
a [key] factor|মূল কারণ|lock, door|Cost is a key factor.
[take] into account|বিবেচনায় নেওয়া|make, bring|We should take age into account.
a [growing] number of|ক্রমে বাড়তে থাকা সংখ্যক|rising up, bigger|A growing number of people work from home.
[pose] a threat|হুমকি হওয়া|make, stand|Plastic poses a threat to sea birds.`),
];
