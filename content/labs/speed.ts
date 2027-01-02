import type { SpeedText } from "@/features/labs/types";

import { t } from "../helpers";

/* Texts to read against the clock, easiest first. The first answer is the right one. */

const q = (question: string, ...options: [string, string, string]) => ({ question, options });

export const SPEED_TEXTS: SpeedText[] = [
  {
    id: "speed-1",
    level: "A2",
    title: t("The man who planted a street", "যে মানুষটা একটা রাস্তা সবুজ করলেন"),
    paragraphs: [
      "Ten years ago there was not one tree in Hill Street. The houses were grey, the cars were loud, and nobody sat outside. Then an old man called Arthur Penn moved into number twelve. He had worked in a garden all his life, and he did not like the empty street.",
      "One morning he put a small apple tree in a broken bucket and placed it beside his door. His neighbours laughed, but a girl from number nine asked if she could water it. Arthur gave her a tree of her own. Soon other children wanted one too.",
      "By the end of the second summer there were thirty buckets in the street. People began to talk to each other while they watered their trees. They put a bench outside number twenty, and on warm evenings somebody always brought tea.",
      "Arthur died last winter, when he was ninety-one. In spring the neighbours asked the city to take away six parking places, and they planted real trees in the ground. The first one is an apple tree. It stands in front of number twelve, and the girl from number nine, who is now eighteen, still waters it.",
    ],
    questions: [
      q("What was Arthur's job before he came to Hill Street?", "He worked in a garden.", "He was a teacher.", "He sold apples."),
      q("Who first helped him?", "a girl", "his son", "the city"),
      q("What changed between the neighbours?", "They started to talk to each other.", "They sold their cars.", "They moved away."),
      q("What did the neighbours do after Arthur died?", "They planted trees in the ground.", "They took the buckets away.", "They named the street after him."),
    ],
  },
  {
    id: "speed-2",
    level: "A2",
    title: t("Why we forget names", "নাম কেন ভুলে যাই"),
    paragraphs: [
      "You meet somebody at a party. He tells you his name, you shake his hand, and ten seconds later the name has gone. This happens to almost everybody, and it does not mean that your memory is bad.",
      "The main reason is simple: you were not listening. When we meet a new person, we are busy with other thoughts. How do I look? What shall I say next? The name arrives, but there is nobody at home to take it in.",
      "The second reason is that a name tells us very little. If you hear that a man is a baker, you think of bread, early mornings and a white hat. All these pictures help you to remember. The name Baker gives you no pictures at all. In one well-known experiment people looked at photographs of faces. Those who were told \"he is a baker\" remembered it far more often than those who were told \"his name is Baker\", although the word was the same.",
      "So what can you do? Say the name aloud at once: \"Nice to meet you, Daniel.\" Then make a picture, even a silly one. Daniel in a cage with a lion is hard to forget. And if the name has gone anyway, just ask again. Most people are not angry. They have probably forgotten yours.",
    ],
    questions: [
      q("What is the main reason why we forget names?", "We are not paying attention.", "We are too old.", "Names are too long."),
      q("Why is a job easier to remember than a name?", "It brings pictures to mind.", "It is a shorter word.", "People say it twice."),
      q("In the experiment, what was the same for both groups?", "the word they heard", "the time of day", "the people who spoke"),
      q("What does the writer suggest?", "Say the name aloud and make a picture.", "Write every name down.", "Never ask a second time."),
    ],
  },
  {
    id: "speed-3",
    level: "B1",
    title: t("The box that changed trade", "যে বাক্স বাণিজ্য বদলে দিল"),
    paragraphs: [
      "Before the 1950s, loading a ship was slow and dangerous work. Every sack, barrel and wooden case was carried on board by hand, and a large ship could spend more days in port than at sea. Goods were often broken, and a good deal simply disappeared on the way.",
      "An American called Malcom McLean owned a company with many lorries. He had once waited most of a day to have his cotton unloaded, and he kept thinking about the wasted hours. Why not lift the whole load at once, he wondered, without touching what was inside? In April 1956 an old tanker left Newark for Houston with fifty-eight metal boxes on its deck. Loading loose goods had cost almost six dollars a ton. With the boxes, it cost about sixteen cents.",
      "The idea did not win at once. Ports had to buy new cranes, and the men who had carried goods for generations saw that their jobs were at risk. Worst of all, each company used boxes of a different size. Only when a common size was agreed in the 1960s could one box travel by ship, train and lorry without being opened.",
      "Today most of the things in your home have probably spent some weeks in such a box. Because moving goods became so cheap, factories could be built far from their customers. Few people could name McLean, but it is hard to think of anybody who has changed our shopping more.",
    ],
    questions: [
      q("What was the problem with the old way of loading?", "It took too long and goods were lost.", "Ships were too small.", "There were no lorries."),
      q("Where did McLean get his idea?", "from his own experience of waiting", "from a newspaper", "from a ship's captain"),
      q("What made it possible for one box to use ships, trains and lorries?", "one agreed size", "cheaper metal", "faster engines"),
      q("What was one result of cheap transport?", "Factories could be far from buyers.", "More people worked in ports.", "Goods became heavier."),
    ],
  },
  {
    id: "speed-4",
    level: "B1",
    title: t("A library without books", "বই ছাড়া library"),
    paragraphs: [
      "When the new library in the small town of Marlow End opened its doors, several visitors turned round and walked out again. There were comfortable chairs, a cafe and a row of sewing machines, but hardly a book in sight. \"I thought I had come to the wrong building,\" one of them told the local paper.",
      "The books had not been thrown away. They were kept in a store nearby and could be ordered in a few minutes. The librarian, Helen Marsh, had noticed that most people took out the same few hundred titles, while thousands of others were never touched. Meanwhile she was asked for things she could not offer: a quiet room for an online interview, a printer, somebody to explain a letter from the tax office.",
      "So she asked the town what it needed, and built the library round the answers. On Mondays a nurse gives free advice. On Wednesdays retired engineers repair toasters and radios. Teenagers, who had almost stopped coming, now fill the building after school because there is a studio where they can record music.",
      "Not everybody is convinced. Some readers miss the pleasure of finding a book by chance, and Marsh admits that they have a point: she has since brought back six long shelves. But visits have doubled in two years, and so, to her surprise, has the number of books that are borrowed.",
    ],
    questions: [
      q("Why did some visitors leave at once?", "They saw almost no books.", "It was too noisy.", "The building was closed."),
      q("Why did Helen Marsh change the library?", "People needed other kinds of help.", "The books were old.", "The town wanted to save money."),
      q("What brought teenagers back?", "a place to record music", "free food", "new computers"),
      q("What happened to the number of books borrowed?", "It doubled.", "It fell by half.", "It stayed the same."),
    ],
  },
  {
    id: "speed-5",
    level: "B2",
    title: t("The trouble with averages", "গড়ের সমস্যা"),
    paragraphs: [
      "In the late 1940s the United States Air Force had a problem that nobody could explain. Its pilots were losing control of their planes, and no fault could be found in the engines or in the training. Eventually somebody looked at the cockpit. It had been designed in 1926 around the average pilot, and the obvious conclusion was that pilots had grown.",
      "More than four thousand men were measured to find the new average. One young researcher, Gilbert Daniels, was doubtful. He had studied hands at university and had learned how rarely a real person matches the typical one. He chose ten measurements, such as height, chest and sleeve length, and counted how many pilots came close to the average on all ten. Most of his colleagues expected a large number. The answer was zero.",
      "Even on just three measurements, fewer than one pilot in twenty-five was average. A man with long arms might have short legs; a broad chest might go with narrow hips. A cockpit made for the average man had in fact been made for nobody.",
      "The solution was to stop looking for a better average and to build seats, pedals and straps that could be moved. Engineers complained about the cost, and then produced them quickly and cheaply. The lesson reaches well beyond aircraft. Schools, offices and medicines are still designed for a typical person, and it is worth asking, each time, whether such a person exists.",
    ],
    questions: [
      q("What had the cockpit been designed for?", "an average pilot", "the tallest pilots", "a new kind of plane"),
      q("What did Daniels discover?", "No pilot was average in every way.", "Pilots had become taller.", "The engines were faulty."),
      q("How was the problem solved?", "by making parts that could be adjusted", "by choosing pilots of one size", "by finding a more exact average"),
      q("What does the writer suggest at the end?", "Design for a typical person may suit nobody.", "Averages are always useful.", "Planes are safer than schools."),
    ],
  },
  {
    id: "speed-6",
    level: "C1",
    title: t("In praise of doubt", "সন্দেহের পক্ষে"),
    paragraphs: [
      "We tend to admire people who know their own mind. Politicians who hesitate are called weak, and a doctor who admits to being unsure may find that her patient has gone elsewhere. Yet the evidence suggests that confidence and accuracy are only loosely related, and that the relationship is weakest precisely where it matters most.",
      "Over some twenty years the psychologist Philip Tetlock collected tens of thousands of predictions from experts on politics and economics. On the whole they did little better than simple rules, and the most famous among them did rather worse. What distinguished the better forecasters was not what they thought but how they thought. They drew on many sources, spoke in probabilities rather than certainties, and changed their minds when the facts changed. The poorer ones had one big idea and made the world fit it.",
      "It would be a mistake, however, to conclude that doubt is a virtue in itself. A surgeon who reconsiders every cut is no help to anyone, and those who profit from harmful products have long understood that spreading uncertainty is an excellent way of delaying action. The useful kind of doubt is specific. It asks what would have to be true for me to be wrong, and then goes to look.",
      "Perhaps the real difficulty is social. To say \"I was mistaken\" costs something, and we make it cost more by sneering at those who say it. If we want better decisions, we might begin by rewarding the people who revise them.",
    ],
    questions: [
      q("What does the writer say about confidence?", "It is a poor guide to being right.", "It is always a weakness.", "It matters only in medicine."),
      q("What marked the better forecasters?", "They changed their minds with the facts.", "They had one strong theory.", "They were the best known."),
      q("Why does the writer mention harmful products?", "to show that doubt can be misused", "to show that doctors are careless", "to give an example of a good forecast"),
      q("What does the writer recommend?", "rewarding people who correct themselves", "trusting famous experts", "avoiding all predictions"),
    ],
  },
  {
    id: "speed-7",
    level: "A2-B1",
    title: t("The night bus", "রাতের বাস"),
    paragraphs: [
      "Every night at ten minutes to twelve, bus number nine leaves the hospital and drives to the edge of the city. Most of the passengers know each other. There are nurses who have just finished work, two cleaners, a baker who is about to start, and a student who cannot sleep.",
      "The driver is called Noor. He has driven this bus for eleven years, and he knows where everybody gets off. If a nurse falls asleep, he calls her name before her stop. If the baker is late, he waits one minute, but never two.",
      "Last winter the city wanted to end the service. Only twenty people used it, and twenty people do not pay for a bus. The passengers wrote a letter. They did not complain. They simply described one night: who was on the bus, where each person was going, and what would happen if there was no bus to take them there. The hospital would have no clean floors, and the north of the city would have no fresh bread.",
      "The letter was printed in a newspaper, and three weeks later the city changed its mind. Bus number nine still leaves at ten to twelve. Somebody has put a small sign beside the driver's window. It says: This bus carries the morning.",
    ],
    questions: [
      q("Who uses the night bus?", "people who work at night, and a student", "tourists", "children going to school"),
      q("Why did the city want to stop the bus?", "It had too few passengers.", "The driver was ill.", "The bus was too old."),
      q("What was in the letter?", "a description of one night", "a list of complaints", "an offer of money"),
      q("What does the sign mean?", "These people make the next day possible.", "The bus is always early.", "The bus runs only in the morning."),
    ],
  },
  {
    id: "speed-8",
    level: "B1",
    title: t("Salt", "লবণ"),
    paragraphs: [
      "Today a packet of salt costs almost nothing, and doctors tell us to eat less of it. For most of history the opposite was true. Salt was expensive, and everybody needed it, not only for taste but because it was the best way to keep food from going bad. Without salt there was no meat in winter and no fish far from the sea.",
      "Whoever controlled salt therefore controlled a great deal. Cities such as Venice grew rich on it. Roads were built to carry it, and some of them can still be walked. Chinese rulers paid for armies with a tax on salt, and in France a similar tax was so unfair that it became one of the causes of the revolution.",
      "In India under British rule it was against the law to make salt, or even to pick it up from the beach. In 1930 Gandhi walked nearly four hundred kilometres to the coast, bent down and took a handful of mud and salt. It was a small movement of the hand, and it broke the law. Within weeks millions of people were doing the same, and about sixty thousand were put in prison.",
      "What ended the long rule of salt was not politics but cold. When ships and houses received refrigerators, food could be kept fresh without it. The treasure of kings became something that we give away in small paper packets.",
    ],
    questions: [
      q("Why was salt so important in the past?", "It kept food from going bad.", "It was used as medicine.", "It was hard to find in the sea."),
      q("What did salt help to pay for in China?", "armies", "roads", "schools"),
      q("What did Gandhi do on the coast?", "He broke the law by taking salt.", "He asked the British to sell salt.", "He built a salt factory."),
      q("Why did salt lose its value?", "People could keep food cold.", "People stopped eating it.", "Taxes became lower."),
    ],
  },
  {
    id: "speed-9",
    level: "B1-B2",
    title: t("The language of whistles", "শিসের ভাষা"),
    paragraphs: [
      "On La Gomera, one of the smaller Canary Islands, deep valleys cut the land into pieces. Two farmers may be able to see each other across a valley, and yet need an hour to walk from one to the other. Long ago the islanders found a way to save their legs. They whistled.",
      "Silbo Gomero is not a set of signals, like the whistle of a shepherd to his dog. It is Spanish, with each sound of speech replaced by a whistle that is higher or lower, broken or continuous. A skilled whistler can say anything that can be said in words, and can be understood as far as five kilometres away.",
      "When scientists studied the brains of whistlers, they found that the whistles were handled in the same areas as spoken language. For people who did not know Silbo, those areas stayed quiet. To them it was only noise, or music.",
      "In the second half of the last century the language almost died. Roads were built, then came the telephone, and young people left for work elsewhere. In 1999 the local government made Silbo a school subject, and every child on the island now learns it between the ages of six and fourteen. Whether children will use it when they grow up is another matter. Some say that a language taught only in class is already half a museum. Others answer, whistling, that they have heard this before.",
    ],
    questions: [
      q("Why did the islanders begin to whistle?", "Valleys made walking slow.", "They had no spoken language.", "They kept dogs."),
      q("What is Silbo?", "Spanish turned into whistles", "a few simple signals", "a kind of music"),
      q("What did the study of the brain show?", "Whistlers treat it as language.", "Everybody understands it.", "It damages hearing."),
      q("How has the language been kept alive?", "It is taught at school.", "It is used on the telephone.", "Tourists pay for it."),
    ],
  },
  {
    id: "speed-10",
    level: "B2",
    title: t("What the queue teaches", "সারি যা শেখায়"),
    paragraphs: [
      "Passengers at an airport in Texas once complained bitterly about the time they had to wait for their bags. The managers hired more staff, and the wait fell to eight minutes, which is good by any standard. The complaints went on. So the managers looked more closely and noticed that people spent one minute walking to the belt and seven minutes standing beside it. Their solution was to move the arrival gates further away. Passengers now walked six times as far, and the bags were there almost as soon as they arrived. The complaints stopped.",
      "The story, which is often told among people who study queues, makes an uncomfortable point. What we hate is not waiting but waiting with nothing to do. An occupied minute feels shorter than an empty one. This is why there are mirrors beside lifts, and why a telephone line that says \"you are number four\" annoys us less than music.",
      "Fairness matters even more than time. In experiments people prefer a long single line, in which nobody can overtake, to several short ones that move faster on average, because in the second case they watch a stranger who came later being served first.",
      "Not everybody is charmed by such tricks. If the clever arrangement of a waiting room keeps patients quiet, one doctor has written, it may also keep the hospital from employing another nurse.",
    ],
    questions: [
      q("How did the airport end the complaints?", "It made people walk further.", "It brought the bags faster.", "It hired more staff."),
      q("What makes waiting feel long?", "having nothing to do", "music", "walking"),
      q("Why do people like a single line?", "Nobody is served before them unfairly.", "It is always faster.", "It is shorter."),
      q("What worries the doctor?", "Tricks may hide a real lack of staff.", "Patients make too much noise.", "Waiting rooms are too small."),
    ],
  },
  {
    id: "speed-11",
    level: "B2",
    title: t("The mould on the plate", "থালার ছত্রাক"),
    paragraphs: [
      "The discovery of penicillin is usually told as a tale of luck. Alexander Fleming goes on holiday in 1928, leaves a dish of bacteria uncovered, and returns to find that a mould has killed them. He looks, understands, and medicine is changed for ever.",
      "The truth is less tidy. Fleming did notice the clear ring around the mould, and that deserves credit, since others had seen such rings and thrown the dishes away. But he could not turn the mould into a medicine. It was unstable, it was available only in tiny amounts, and his article about it was read by almost nobody. By the early 1930s he had largely given up.",
      "Ten years later a team in Oxford took up the problem. Howard Florey led it, and Ernst Chain, a refugee from Berlin, worked out how to purify the substance. A third man, Norman Heatley, found a way of producing it with milk churns, bedpans and a bathtub, as proper equipment could not be bought in wartime. Their first patient, a policeman dying of an infected scratch, improved astonishingly for five days. Then the supply ran out, and he died.",
      "Fleming, Florey and Chain shared the Nobel Prize in 1945. Heatley was not mentioned. A lucky accident makes a better story than ten years of work with bedpans, but it was the bedpans that saved lives.",
    ],
    questions: [
      q("What did Fleming fail to do?", "turn the mould into a medicine", "notice the ring", "write about his discovery"),
      q("Why did the team use bathtubs and bedpans?", "Real equipment was not available.", "They were cleaner.", "Fleming had told them to."),
      q("What happened to the first patient?", "He got better, and then died when the medicine ran out.", "He was cured.", "He refused the medicine."),
      q("What is the writer's main point?", "Hard work mattered more than luck.", "Fleming did not deserve any credit.", "Accidents are the best way to make discoveries."),
    ],
  },
  {
    id: "speed-12",
    level: "C1",
    title: t("The price of a view", "দৃশ্যের দাম"),
    paragraphs: [
      "There is a viewpoint above a small Austrian town where, until recently, one could stand and see what was said to be the most photographed lake in the world. In 2023 the mayor put up a wooden fence, not because the view had changed but because, on some days, ten visitors arrived for every inhabitant. After a storm of comment online the fence came down again within days. Nobody, it seemed, could decide to whom a view belongs.",
      "Economists have a phrase for the problem. A view is a common good: my looking does not use it up, and it would be absurd to sell tickets to a mountain. Yet the street that leads to it, the bench, the patience of the person whose bedroom window faces the bench, are all limited, and all of them are consumed.",
      "Several remedies have been tried. Venice charges day visitors a small fee on its busiest dates. Bhutan charges a large one every day. Critics of the first point out that five euros deters no one, and critics of the second that beauty should not be reserved for the rich. What both sides tend to overlook is that those who profit from visitors are seldom those who are kept awake by them.",
      "It may be that the question is wrongly put. We ask how many people a place can hold, as though it were a bottle. We might ask instead what the people who live there would like it to be for.",
    ],
    questions: [
      q("Why was the fence built?", "There were too many visitors.", "The view had become dangerous.", "Photographers asked for it."),
      q("What does the writer say about the street and the bench?", "They can be used up, unlike the view.", "They should be sold.", "They belong to the visitors."),
      q("What do both groups of critics fail to notice?", "The people who gain are not the people who suffer.", "Fees are never paid.", "Venice and Bhutan are different."),
      q("What does the writer suggest at the end?", "asking the inhabitants what they want", "counting visitors more exactly", "closing famous places"),
    ],
  },
];
