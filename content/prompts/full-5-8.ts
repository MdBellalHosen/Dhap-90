import { card, letter, task1, task2, topic } from "./format";

/* Writing and Speaking for Full Tests 5 to 8. All of it is new, and the numbers in the charts are invented. */

export const FULL_TASK_1 = [
  task1("energy-home", "mixed", "environment", ["Energy at home", "বাসার শক্তি"],
    ["The charts below show how households in one country used energy in 2024, and how the price of electricity changed between 2012 and 2024.", "নিচের chart-এ দেখা যায় 2024 সালে এক দেশের পরিবারগুলো শক্তি কীসে ব্যবহার করেছে, আর 2012 থেকে 2024 পর্যন্ত বিদ্যুতের দাম কীভাবে বদলেছে।"],
    [
      { kind: "pie", title: "Use of energy at home, 2024", labels: ["Heating", "Hot water", "Kitchen", "Lighting", "Other machines"], pies: [{ name: "2024", values: [54, 18, 12, 4, 12] }] },
      { kind: "line", title: "Price of electricity", unit: "cents per unit", x: ["2012", "2015", "2018", "2021", "2024"], series: [{ name: "Price", values: [14, 15, 18, 22, 31] }] },
    ],
    ["More than half of the energy was used for heating, and lighting needed very little. The price of electricity more than doubled, and rose fastest after 2021.", "অর্ধেকের বেশি শক্তি গেছে ঘর গরম করতে, আলোতে খুব কম। বিদ্যুতের দাম দ্বিগুণের বেশি হয়েছে, সবচেয়ে দ্রুত বেড়েছে 2021-এর পরে।"],
    [[8, `The pie chart breaks down household energy use in one country in 2024, while the line graph traces the price of electricity there from 2012 onwards.

Overall, keeping the home warm accounted for more energy than all other purposes combined. Over the same twelve years, electricity became more than twice as expensive, with most of the increase coming at the end of the period.

Heating alone was responsible for 54% of the energy that families consumed in 2024, three times as much as hot water, which came second at 18%. The kitchen and other machines each made up 12%, whereas lighting was almost negligible at just 4%.

As for the cost, a unit of electricity was priced at 14 cents in 2012 and had crept up by only a single cent three years later. From then on the rise gathered pace, taking the price to 18 cents in 2018 and 22 cents in 2021. The sharpest jump followed: by 2024 households were paying 31 cents per unit, 9 cents more than three years earlier and more than double the original figure.`,
      "Each chart gets its own paragraph, and the overview covers both. Exact verbs (crept up, gathered pace) replace \"increased\" again and again, and no reason is invented.",
      "প্রতিটা chart-এর আলাদা paragraph, আর overview-তে দুটোই আছে। বারবার \"increased\" নয়, নিখুঁত verb (crept up, gathered pace)। কোনো কারণ বানিয়ে বলা হয়নি।"]]),
  task1("island-maps", "map", "world", ["An island before and after", "একটা দ্বীপ, আগে আর পরে"],
    ["The maps below show the island of Selby in 1990 and today.", "নিচের map দুটোতে Selby দ্বীপ 1990 সালে আর এখন কেমন তা দেখা যায়।"],
    [{ kind: "map", title: "The island of Selby", plans: [
      { name: "1990", items: [
        { label: "Forest", tone: "green", at: [6, 6, 40, 24] }, { label: "Lighthouse", tone: "building", at: [78, 5, 14, 11] }, { label: "Village", tone: "building", at: [56, 26, 24, 13] }, { label: "Path", tone: "road", at: [8, 42, 80, 5] }, { label: "Fields", tone: "open", at: [8, 50, 38, 14] }, { label: "Beach", tone: "open", at: [54, 52, 38, 10] }] },
      { name: "Today", items: [
        { label: "Forest", tone: "green", at: [6, 6, 22, 24] }, { label: "Wind turbines", tone: "building", at: [31, 6, 17, 24] }, { label: "Café", tone: "building", at: [78, 5, 14, 11] }, { label: "Village", tone: "building", at: [52, 24, 36, 15] }, { label: "Road", tone: "road", at: [8, 41, 84, 7] }, { label: "Camp site", tone: "open", at: [8, 50, 38, 14] }, { label: "Beach", tone: "open", at: [54, 52, 24, 10] }, { label: "Ferry port", tone: "building", at: [80, 51, 14, 12] }] }] }],
    ["Selby has become easier to reach and is now used for tourism and energy: there is a ferry port, a camp site and a group of wind turbines. The village has grown, the forest has become smaller, and the lighthouse is a café.", "Selby-তে যাওয়া সহজ হয়েছে, আর এখন ব্যবহার হয় পর্যটন ও শক্তির জন্য: ferry port, camp site আর wind turbine আছে। গ্রাম বড় হয়েছে, বন ছোট হয়েছে, lighthouse এখন café।"],
    [[8, `The maps illustrate how the island of Selby has developed since 1990.

Overall, what used to be a quiet farming island has been opened up to visitors and to the production of energy. Although the basic layout is still recognisable, hardly any part of the island has been left entirely untouched.

The most striking changes concern access. In 1990 there was nothing but a path running from west to east across the middle of the island. This has since been turned into a proper road, and it now leads towards a ferry port that has been constructed in the south-east, on what was formerly the eastern end of the beach.

Tourism has reshaped the south and the north-east. The fields in the south-west have given way to a camp site, while the lighthouse in the north-eastern corner has been converted into a café. The village, which lies just below it, has expanded in both directions.

In the north-west, roughly half of the forest has been cleared to make room for wind turbines. Only the western part of the woodland survives.`,
      "Changes are grouped by purpose, not listed one by one. The verbs carry the meaning: converted into, given way to, cleared to make room for.",
      "পরিবর্তনগুলো একটা একটা করে নয়, উদ্দেশ্য ধরে ভাগ করা। অর্থ বহন করছে verb: converted into, given way to, cleared to make room for।"]]),
  task1("bottle-cycle", "process", "environment", ["The life of a glass bottle", "কাচের বোতলের জীবন"],
    ["The diagram below shows how glass bottles are collected and used again.", "নিচের ছবিতে দেখা যায় কাচের বোতল কীভাবে সংগ্রহ করে আবার ব্যবহার করা হয়।"],
    [{ kind: "process", title: "Glass bottles", cycle: true, steps: ["Empty bottles are put into collection points", "Lorries take them to a cleaning plant", "Bottles are washed with very hot water", "Glass is sorted by colour", "Broken pieces are melted in an oven", "Liquid glass is pressed into new bottles", "Bottles are filled and closed", "Shops sell them to customers"] }],
    ["The process is a circle with eight steps: bottles are collected, cleaned and sorted, made into new ones and sold, and can then return to the beginning.", "আট ধাপের একটা চক্র: বোতল সংগ্রহ, পরিষ্কার, ভাগ করা, নতুন বোতল বানানো আর বিক্রি, তারপর আবার শুরুতে ফেরা।"],
    [[8, `The diagram illustrates how used glass bottles are recovered and turned into new ones.

Overall, this is a continuous cycle of eight stages, in which the glass passes from customers to a recycling plant and back to the shops. Since the last stage leads directly to the first, the same material can in principle be used any number of times.

The cycle begins when empty bottles are left at collection points, from where lorries transport them to a cleaning plant. There they are washed in extremely hot water before being sorted according to their colour.

The second half of the process is concerned with production. Broken glass is heated in an oven until it melts, and the resulting liquid is pressed into the shape of new bottles. Once these have been filled and sealed, they are delivered to shops and sold. When customers have finished with them, the bottles are returned to the collection points, and the whole procedure starts again.`,
      "The steps are linked in different ways (from where, before being sorted, once these have been filled), and the passive is used because nobody needs to know who does it.",
      "ধাপগুলো নানাভাবে জোড়া (from where, before being sorted, once these have been filled), আর কে করছে তা জরুরি নয় বলে passive।"]]),
  task1("remote-work", "table", "work", ["Working from home", "বাসা থেকে কাজ"],
    ["The table below shows the percentage of employees in five kinds of jobs who worked from home at least one day a week in three years.", "নিচের table-এ দেখা যায় পাঁচ ধরনের কাজে শতকরা কত কর্মী তিনটা বছরে সপ্তাহে অন্তত একদিন বাসা থেকে কাজ করেছেন।"],
    [{ kind: "table", title: "Employees who worked from home at least once a week (%)", head: ["", "2015", "2020", "2025"], rows: [["Computing", "22", "81", "74"], ["Banking", "9", "68", "41"], ["Education", "12", "59", "15"], ["Health", "3", "14", "11"], ["Shops and hotels", "1", "4", "2"]] }],
    ["Working from home rose sharply in every kind of job in 2020. By 2025 it was still usual in computing and common in banking, but in education it had almost returned to its old level. In health and in shops it was always rare.", "2020 সালে সব কাজেই বাসা থেকে কাজ অনেক বাড়ে। 2025-এও computing-এ তা স্বাভাবিক, banking-এ প্রচলিত, কিন্তু শিক্ষায় প্রায় আগের জায়গায় ফিরেছে। স্বাস্থ্য আর দোকানে সবসময়ই কম।"],
    [[8, `The table compares the proportion of employees in five sectors who worked from home on at least one day a week in 2015, 2020 and 2025.

Overall, remote work soared in all office-based sectors in 2020 but developed very differently afterwards. It remained the norm in computing, lost some ground in banking and largely disappeared from education, while in sectors that depend on direct contact it never played a significant role.

In 2015 computing was already ahead, with 22% of its staff working remotely, compared with 12% in education and 9% in banking. Five years later these figures had climbed to 81%, 59% and 68% respectively. What is remarkable is the extent to which they then diverged. Computing slipped by only 7 percentage points, and banking settled at 41%, still more than four times its original level. In education, by contrast, the share plunged to 15%, barely higher than a decade earlier.

Health care saw a modest rise from 3% to 14%, most of which was retained in 2025. Among those employed in shops and hotels, home working peaked at just 4%.`,
      "Groups the jobs by what happened to them, not row by row. \"Respectively\" and \"percentage points\" are used correctly, which is rare below 7.",
      "এক এক সারি ধরে নয়, কী ঘটেছে তা ধরে ভাগ করা। \"Respectively\" আর \"percentage points\" ঠিকভাবে ব্যবহার হয়েছে, যা 7-এর নিচে কমই দেখা যায়।"]]),
];

const AGREE = "To what extent do you agree or disagree?";
const BOTH = "Discuss both these views and give your own opinion.";

export const FULL_TASK_2 = [
  task2("experts-decide", "opinion", "society", ["Who should decide?", "কে সিদ্ধান্ত নেবে?"],
    [`Important decisions about science and health should be made by experts, not by politicians.\n${AGREE}`, "বিজ্ঞান আর স্বাস্থ্য নিয়ে গুরুত্বপূর্ণ সিদ্ধান্ত রাজনীতিবিদদের নয়, বিশেষজ্ঞদের নেওয়া উচিত। আপনি কতটা একমত বা দ্বিমত?"],
    [[8, `When a bridge has to be built, nobody asks for a vote on the thickness of the steel. It is tempting to conclude that questions of science and health should be left to specialists in the same way. I would argue, however, that experts ought to inform such decisions rather than make them.

The case for expert rule rests on competence. Few ministers can read a clinical trial, and those who ignore the people who can have often done real harm. Politicians also tend to think in periods of four or five years, whereas the consequences of a polluted river or an untested drug may last for generations. If the question is purely technical, such as which vaccine works, the answer should clearly come from researchers.

Yet hardly any important decision is purely technical. Scientists can tell us how many lives a lower speed limit would save, but not how much inconvenience a life is worth. They can estimate the risks of closing schools during an epidemic, but weighing these against the education of a whole generation is a matter of values, and in that field a professor has no more authority than a bus driver. Moreover, experts who decide badly cannot be voted out of office. People accept sacrifices more readily when they are imposed by somebody who has to answer for them.

What is needed, therefore, is a clear division of labour. Advice should be independent and, above all, published, so that a government which departs from it has to explain why in public.

In conclusion, I agree that experts should have far more influence than they often do, but the final word must belong to those whom the public can remove.`,
      "The position is exact: inform, not make. Each paragraph answers a possible objection, and the examples are short and do real work.",
      "অবস্থানটা নিখুঁত: জানাবে, সিদ্ধান্ত নেবে না। প্রতি paragraph একটা সম্ভাব্য আপত্তির জবাব দেয়, আর উদাহরণ ছোট কিন্তু কাজের।"]]),
  task2("old-buildings", "discussion", "transport", ["Old buildings or new homes", "পুরোনো building নাকি নতুন বাড়ি"],
    [`Some people think that old buildings in city centres should be protected at any cost. Others believe that they should be replaced by modern homes.\n${BOTH}`, "কেউ কেউ মনে করেন শহরের কেন্দ্রের পুরোনো building যেকোনো মূল্যে রক্ষা করা উচিত। অন্যরা মনে করেন তার জায়গায় আধুনিক বাড়ি হওয়া উচিত। দুটো মত আলোচনা করে নিজের মত দিন।"],
    [[8, `Cities with a housing shortage face an awkward choice, since the land on which new homes are most needed is often occupied by the buildings that people love most. Both sides of this argument have merit, although I believe that the conflict is smaller than it appears.

Those who would protect old buildings point out that demolition is final. A street that took three centuries to grow can be flattened in a week, and no amount of regret will bring it back. Such places also give a city its character and, in many cases, its income: visitors do not cross continents to admire car parks. There is an environmental argument as well, because tearing down a solid house and pouring new concrete causes more emissions than decades of heating the old one.

Supporters of modern housing reply that a city is not a museum. Behind many beautiful fronts there are damp walls, steep stairs and no lift, and it is usually the poor who have to live with them. While a handful of residents enjoy their historic view, young families are driven to distant suburbs by rents they cannot pay. Seen from that angle, strict protection serves those who already own something.

In my view the phrase "at any cost" is the real problem. A small number of outstanding buildings deserve absolute protection. Most of the others can be altered without being destroyed: floors can be added, offices turned into flats, and gaps filled with new construction. Several old harbours and factories have been given a second life in precisely this way.

To sum up, heritage and homes are both worth fighting for, and with some imagination a city can usually have a good deal of each.`,
      "Both views get a full, fair paragraph before the writer's own. The opinion is visible from the introduction. Pairs of short and long sentences keep it lively.",
      "নিজের মতের আগে দুটো মতই পুরো, ন্যায্য paragraph পেয়েছে। Introduction থেকেই মত বোঝা যায়। ছোট-বড় sentence-এর জোড়ায় লেখাটা প্রাণবন্ত।"]]),
  task2("volunteer-compulsory", "advantages", "education", ["Unpaid work for every student", "সব শিক্ষার্থীর জন্য বেতনহীন কাজ"],
    ["In some countries, all secondary school students have to do unpaid work in their community.\nDo the advantages of this outweigh the disadvantages?", "কিছু দেশে secondary school-এর সব শিক্ষার্থীকে নিজের এলাকায় বিনা বেতনে কাজ করতে হয়। এর সুবিধা কি অসুবিধার চেয়ে বেশি?"],
    [[8, `Requiring teenagers to spend some of their time helping in hospitals, parks or care homes is now normal in a number of countries. Although the idea has obvious weaknesses, I am convinced that, if it is organised sensibly, the benefits are considerably greater.

The main objection is one of principle. Help that is given under orders is not generosity, and some psychologists warn that young people who are forced to volunteer may be less willing to do so later. There are practical drawbacks too. A reluctant sixteen-year-old can be more of a burden than a relief to busy nurses, and students who already support their families after school would lose hours that they cannot spare.

These points deserve attention, but they describe badly run schemes rather than the idea itself. Much of what we value in education begins as an obligation; few children would choose to learn multiplication, yet nobody complains about it at thirty. Above all, the experience takes young people out of a world in which they only ever meet others of their own age and class. An afternoon a week with lonely pensioners teaches patience in a way that no textbook can. Some discover a profession, and others learn, just as usefully, what they do not want to do.

The community gains as well, not so much through the work itself as through contact. Older residents who have got to know a few teenagers by name are less inclined to fear them.

For these reasons, I consider the advantages to be far more substantial, provided that students may choose their own task and that the number of hours remains modest.`,
      "The disadvantages come first and are taken seriously, then weighed. \"Provided that\" adds a condition, which makes the opinion more exact, not weaker.",
      "অসুবিধা আগে আসে, গুরুত্ব পায়, তারপর ওজন করা হয়। \"Provided that\" একটা শর্ত যোগ করে, তাতে মত দুর্বল নয়, আরও নিখুঁত হয়।"]]),
  task2("screens-alone", "two_questions", "technology", ["Alone in company", "সবার মাঝে একা"],
    ["People today have more ways to communicate than ever before, but many say that they feel lonely.\nWhy is this the case? What can be done about it?", "আজ মানুষের যোগাযোগের উপায় আগের যেকোনো সময়ের চেয়ে বেশি, তবু অনেকে বলেন তাঁরা একা বোধ করেন। এর কারণ কী? কী করা যায়?"],
    [[8, `It seems paradoxical that loneliness should be spreading at a time when anybody can be reached within seconds. This essay will suggest that the quantity of contact has hidden a decline in its quality, and that the remedy lies less in our phones than in our streets.

One cause is that messages are a poor substitute for company. They let us inform each other, but they remove what makes a conversation nourishing: the pause, the tone, the decision to stay for another cup of tea. What is worse, they allow us to feel that we have kept in touch when we have merely pressed a button. Social media adds comparison to this, since we measure our ordinary evenings against the best moments of four hundred acquaintances.

Technology is not the only culprit, however. People move more often for work, live alone more frequently and have lost many of the places where they used to meet without an appointment. When the village shop, the club or the local library closes, nothing on a screen takes its place.

It follows that the most promising measures are local. Councils could protect such places as deliberately as they protect roads, and planners could insist on benches, squares and shared gardens in new housing. Employers could do their part by not sending messages after working hours, so that evenings belong to families and friends again. As individuals, we might begin with something modest: to call instead of writing, and to visit instead of calling.

In short, people feel lonely because they are connected without being together. Giving them somewhere to go, and the time to go there, would achieve more than any new application.`,
      "Both questions are answered, each with its own paragraphs, and the solutions follow from the causes. Precise, calm vocabulary without showing off.",
      "দুটো প্রশ্নেরই উত্তর আছে, আলাদা paragraph-এ, আর সমাধান এসেছে কারণ থেকে। শব্দ নিখুঁত, শান্ত, দেখানোর চেষ্টা নেই।"]]),
];

export const FULL_LETTERS = [
  letter("course-refund", "formal", "education", ["A course that was cancelled", "বাতিল হওয়া course"],
    ["You paid for a weekend course, but it was cancelled on the morning it was supposed to begin.\nWrite a letter to the organisers. In your letter", "আপনি সপ্তাহান্তের একটা course-এর টাকা দিয়েছিলেন, কিন্তু শুরুর দিন সকালে সেটা বাতিল হয়। আয়োজকদের কাছে চিঠি লিখুন।"],
    ["explain which course you had booked and what happened", "describe the problems this caused you", "say what you would like them to do"], "Dear Sir or Madam,"),
  letter("colleague-cover", "semi_formal", "work", ["Asking a colleague for help", "সহকর্মীর কাছে সাহায্য চাওয়া"],
    ["You have to be away from work for a week and would like a colleague to do an important task for you.\nWrite a letter to your colleague. In your letter", "আপনাকে এক সপ্তাহ কাজের বাইরে থাকতে হবে, আর চান একজন সহকর্মী আপনার একটা জরুরি কাজ করে দিক। তাঁকে চিঠি লিখুন।"],
    ["explain why you will be away", "describe the task and how to do it", "offer to do something in return"], "Dear Ms Rahman,"),
  letter("old-friend-news", "personal", "people", ["News for an old friend", "পুরোনো বন্ধুকে খবর"],
    ["You have moved to a smaller town after many years in a big city.\nWrite a letter to a friend who still lives there. In your letter", "বড় শহরে বহু বছর থাকার পর আপনি একটা ছোট শহরে চলে গেছেন। যে বন্ধু এখনও সেখানে থাকে তাকে চিঠি লিখুন।"],
    ["describe your new town", "say what you miss and what you do not miss", "invite your friend to visit you"], "Dear Nabil,"),
  letter("road-safety", "formal", "transport", ["A dangerous crossing", "বিপজ্জনক রাস্তা পারাপার"],
    ["Cars drive too fast past a school near your home.\nWrite a letter to the local council. In your letter", "আপনার বাসার কাছে একটা স্কুলের পাশ দিয়ে গাড়ি খুব জোরে চলে। স্থানীয় council-কে চিঠি লিখুন।"],
    ["describe the place and the situation", "explain why it is dangerous", "suggest what the council could do"], "Dear Sir or Madam,"),
];

export const FULL_TOPICS = [
  topic("maps", "transport", ["Maps and finding the way", "মানচিত্র আর পথ চেনা"], `
Let's talk about finding the way. Are you good at finding your way in a new place? | পথ চেনা নিয়ে কথা বলি। নতুন জায়গায় পথ চিনতে কি আপনি ভালো?
Do you ever use a paper map? | কাগজের মানচিত্র কি কখনো ব্যবহার করেন?
Have you ever been lost? | কখনো কি পথ হারিয়েছেন?
Do you prefer to ask people or to look at your phone? | মানুষকে জিজ্ঞেস করতে ভালো লাগে, নাকি phone দেখতে?`),
  topic("patience", "people", ["Patience", "ধৈর্য"], `
Let's talk about patience. Are you a patient person? | ধৈর্য নিয়ে কথা বলি। আপনি কি ধৈর্যশীল?
What makes you lose your patience? | কীসে ধৈর্য হারান?
Were you more patient as a child? | ছোটবেলায় কি বেশি ধৈর্য ছিল?
Is there a job that you would not have the patience for? | এমন কোনো কাজ আছে যার ধৈর্য আপনার হবে না?`),
  topic("stories", "culture", ["Stories", "গল্প"], `
Now let's talk about stories. Who told you stories when you were small? | এবার গল্প নিয়ে কথা বলি। ছোটবেলায় কে গল্প শোনাতেন?
What kind of stories do you like now? | এখন কেমন গল্প ভালো লাগে?
Are you good at telling stories or jokes? | গল্প বা কৌতুক বলতে কি আপনি পারেন?
Do you remember stories better when you hear them or when you read them? | শুনলে গল্প বেশি মনে থাকে, নাকি পড়লে?`),
  topic("bags", "home", ["Bags", "ব্যাগ"], `
Let's talk about bags. What do you always carry in your bag? | ব্যাগ নিয়ে কথা বলি। ব্যাগে সবসময় কী রাখেন?
Do you have more than one bag? | একটার বেশি ব্যাগ আছে?
What is important to you when you buy a bag? | ব্যাগ কেনার সময় আপনার কাছে কী জরুরি?
Have you ever left a bag somewhere? | কখনো কি কোথাও ব্যাগ ফেলে এসেছেন?`),
  topic("mornings", "home", ["Mornings", "সকাল"], `
Let's talk about mornings. What is the first thing you do when you get up? | সকাল নিয়ে কথা বলি। উঠে প্রথমে কী করেন?
Is your morning different at weekends? | ছুটির দিনে কি সকালটা অন্য রকম?
Do you like to talk to people early in the morning? | ভোরে মানুষের সাথে কথা বলতে ভালো লাগে?
What would your perfect morning be like? | আপনার আদর্শ সকাল কেমন হতো?`),
  topic("museums-visit", "culture", ["Museums", "জাদুঘর"], `
Now I would like to ask about museums. When did you last visit a museum? | এবার জাদুঘর নিয়ে জিজ্ঞেস করি। শেষ কবে জাদুঘরে গেছেন?
Did you go to museums with your school? | স্কুল থেকে কি জাদুঘরে যেতেন?
What kind of museum would you like to have in your town? | নিজের শহরে কেমন জাদুঘর চান?
Do you read the texts on the wall, or just look at the things? | দেয়ালের লেখা পড়েন, নাকি শুধু জিনিস দেখেন?`),
  topic("noise-quiet", "environment", ["Noise and quiet", "শব্দ আর নীরবতা"], `
Let's talk about noise. Is it noisy where you live? | শব্দ নিয়ে কথা বলি। যেখানে থাকেন সেখানে কি শব্দ বেশি?
Can you work when there is noise around you? | চারপাশে শব্দ থাকলে কি কাজ করতে পারেন?
Which sounds do you like? | কোন শব্দ ভালো লাগে?
Where do you go when you want to be quiet? | চুপচাপ থাকতে চাইলে কোথায় যান?`),
  topic("gifts-giving", "people", ["Giving presents", "উপহার দেওয়া"], `
Let's talk about presents. When do you usually give presents? | উপহার নিয়ে কথা বলি। সাধারণত কখন উপহার দেন?
Is it difficult for you to choose a present? | উপহার বাছা কি আপনার জন্য কঠিন?
Do you prefer to give money or a thing? | টাকা দিতে ভালো লাগে, নাকি জিনিস?
What is the best present you have ever received? | জীবনে পাওয়া সেরা উপহার কোনটা?`),
  topic("handmade", "culture", ["Making things by hand", "হাতে কিছু বানানো"], `
Let's talk about making things. Did you make things with your hands as a child? | কিছু বানানো নিয়ে কথা বলি। ছোটবেলায় কি হাতে কিছু বানাতেন?
Can you repair things at home? | বাসায় জিনিস সারাতে পারেন?
Is there something that you would like to learn to make? | এমন কিছু কি আছে যা বানাতে শিখতে চান?
Do you like things that are made by hand? | হাতে বানানো জিনিস কি ভালো লাগে?`),
  topic("trees-plants", "environment", ["Trees and plants", "গাছপালা"], `
Now let's talk about trees and plants. Are there many trees near your home? | এবার গাছপালা নিয়ে কথা বলি। বাসার কাছে কি অনেক গাছ আছে?
Do you have any plants at home? | বাসায় কি কোনো গাছ আছে?
Did you ever climb a tree as a child? | ছোটবেলায় কি কখনো গাছে চড়েছেন?
Is there a tree or a flower that is special in your country? | আপনার দেশে বিশেষ কোনো গাছ বা ফুল আছে?`),
  topic("small-shops", "business", ["Small shops", "ছোট দোকান"], `
Let's talk about small shops. Is there a small shop that you go to often? | ছোট দোকান নিয়ে কথা বলি। এমন কোনো ছোট দোকান আছে যেখানে প্রায়ই যান?
Do you talk to the people who work there? | সেখানকার মানুষের সাথে কি কথা বলেন?
What can you buy more easily in a big shop? | বড় দোকানে কী কেনা বেশি সহজ?
Would you like to have a shop of your own? | নিজের একটা দোকান থাকুক, তা কি চান?`),
  topic("learning-new", "education", ["Learning something new", "নতুন কিছু শেখা"], `
Let's talk about learning. What did you learn last month? | শেখা নিয়ে কথা বলি। গত মাসে কী শিখেছেন?
Do you learn better from a person or from a video? | মানুষের কাছে ভালো শেখেন, নাকি video থেকে?
What was difficult for you to learn as a child? | ছোটবেলায় কী শেখা কঠিন ছিল?
Do you think that you will still learn new things when you are old? | বয়স হলেও কি নতুন জিনিস শিখবেন বলে মনে হয়?`),
];

export const FULL_CARDS = [
  card("mind-change", "people", ["A time you changed your mind", "যেবার মত বদলেছিলেন"],
    ["Describe a time when you changed your mind about something important.", "গুরুত্বপূর্ণ কোনো বিষয়ে মত বদলানোর একটা ঘটনা বলুন।"],
    ["what you had thought before", "what made you think again", "what you did as a result", "and explain how you feel about it now"], `
Why do some people find it hard to change their minds? | কিছু মানুষের পক্ষে মত বদলানো কঠিন কেন?
Is changing your mind a sign of weakness in a leader? | নেতার মত বদলানো কি দুর্বলতার লক্ষণ?
How do the media influence what people believe? | গণমাধ্যম মানুষের বিশ্বাসে কীভাবে প্রভাব ফেলে?
Should schools teach students how to argue? | স্কুলে কি যুক্তি দিয়ে তর্ক করা শেখানো উচিত?
Are young people more open to new ideas than older people? | তরুণরা কি বয়স্কদের চেয়ে নতুন ভাবনার প্রতি বেশি খোলা?`,
    [[8, `I'd like to tell you about the time I changed my mind about living in the capital. For years I'd been absolutely certain that anyone with any ambition had to be in Dhaka. I used to feel a bit sorry for friends who'd stayed in our home town, to be honest.

What made me think again was something quite small. Two years ago my father had an operation, and I went home for three weeks to help out. I took my laptop with me, and by the second week I noticed that I was getting more done by lunchtime than I usually managed in a whole day. There was no traffic, nobody was honking, and I was sleeping properly for the first time in ages.

I didn't decide on the spot. I made a rather boring list of pros and cons, and the longer I looked at it, the harder it was to find anything on the Dhaka side apart from habit. So I asked my manager if I could work from home four days a week, fully expecting him to say no, and he agreed straight away.

Looking back, I'm slightly embarrassed about how sure I'd been. It's taught me to be suspicious of opinions that I've never actually tested. I still go to the city once a month, and I enjoy it far more now that I don't have to stay.`,
      "Natural fillers of time (to be honest, looking back), exact time words, and a clear turning point. The last point is a reflection, not one short sentence.",
      "স্বাভাবিক কথার ভঙ্গি (to be honest, looking back), সময়ের নিখুঁত শব্দ, আর পরিষ্কার একটা মোড়। শেষ point-টা এক লাইনে শেষ নয়, ভাবনাসহ।"]]),
  card("quiet-place", "transport", ["A quiet place", "একটা শান্ত জায়গা"],
    ["Describe a quiet place that you like to go to.", "যে শান্ত জায়গায় যেতে ভালো লাগে তার কথা বলুন।"],
    ["where it is", "how you found it", "what you do there", "and explain why it is important to you"], `
Is it getting harder to find quiet places in cities? | শহরে শান্ত জায়গা পাওয়া কি কঠিন হয়ে যাচ্ছে?
Who should be responsible for parks? | Park-এর দায়িত্ব কার হওয়া উচিত?
Why are some people uncomfortable with silence? | কিছু মানুষ নীরবতায় অস্বস্তি বোধ করে কেন?
Do offices need quiet rooms? | অফিসে কি নীরব ঘর দরকার?
How does the place where we live affect our health? | যেখানে থাকি তা স্বাস্থ্যে কীভাবে প্রভাব ফেলে?`),
  card("work-with-others", "work", ["Something you did with a group", "দলে মিলে করা একটা কাজ"],
    ["Describe something difficult that you did together with other people.", "অন্যদের সাথে মিলে করা একটা কঠিন কাজের কথা বলুন।"],
    ["what you wanted to do", "who was in the group", "what problems you had", "and explain what you learned from it"], `
What makes a good team? | ভালো দল কীসে হয়?
Should every team have a leader? | প্রতিটা দলের কি একজন নেতা থাকা উচিত?
Is it better to work with friends or with strangers? | বন্ধুদের সাথে কাজ করা ভালো, নাকি অচেনা মানুষের সাথে?
How can teams work well when people are in different countries? | মানুষ আলাদা দেশে থাকলে দল কীভাবে ভালো কাজ করতে পারে?
Do schools value competition more than cooperation? | স্কুল কি সহযোগিতার চেয়ে প্রতিযোগিতাকে বেশি দাম দেয়?`,
    [[8, `The thing that comes to mind is a library that some neighbours and I set up in an old shipping container. It sounds simple when I say it like that, but it took the best part of a year.

There were seven of us to begin with: a retired teacher, two students, a carpenter, a couple who run a tea stall, and me. We wanted somewhere for the children in our area to read after school, because most of them share one room with the whole family.

To be fair, almost everything went wrong. We'd assumed that getting books would be the hard part, and in fact we were given far too many, half of them in terrible condition. The real headache was permission. We were sent from one office to another for months. And then, just as we were about to open, the roof started leaking. We also argued a lot, mostly about rules. I wanted a strict system with cards, whereas the teacher thought that children who have to fill in a form simply won't come.

She was right, as it turned out. What I learned is that in a group the most useful person isn't the one with the best ideas but the one who keeps turning up. Our carpenter hardly ever said a word in meetings, and without him there wouldn't be a single shelf in the place. About thirty children use it now, and, believe it or not, we've only lost four books.`,
      "Problems are told as a story, with contrast (whereas, as it turned out, just as we were about to). Idioms are few and fit: the best part of a year, a headache.",
      "সমস্যাগুলো গল্পের মতো বলা, বৈপরীত্যসহ (whereas, as it turned out, just as we were about to)। Idiom অল্প আর মানানসই: the best part of a year, a headache।"]]),
  card("old-object", "culture", ["An old thing in your family", "পরিবারের একটা পুরোনো জিনিস"],
    ["Describe an old object that your family has kept for a long time.", "আপনার পরিবার বহুদিন ধরে রেখে দিয়েছে এমন একটা পুরোনো জিনিসের কথা বলুন।"],
    ["what it is and what it looks like", "where it came from", "where it is kept now", "and explain why your family has never thrown it away"], `
Why do people keep things that they never use? | মানুষ কখনো ব্যবহার না করা জিনিস রেখে দেয় কেন?
Are people today less attached to objects than their grandparents were? | আজকের মানুষ কি দাদা-দাদির চেয়ে জিনিসের প্রতি কম টান বোধ করে?
Should valuable old objects be in museums or in private homes? | দামি পুরোনো জিনিস কি জাদুঘরে থাকা উচিত, নাকি মানুষের বাড়িতে?
How will people in a hundred years remember our time? | একশো বছর পরের মানুষ আমাদের সময়কে কীভাবে মনে রাখবে?
Does owning fewer things make people happier? | কম জিনিস থাকলে কি মানুষ বেশি সুখী হয়?`),
];
