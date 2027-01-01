import type { BanglaSentence, BanglaSet } from "@/features/labs/types";

import { t } from "../helpers";

/* Bangla | step ;; step | right answers, the best one first. A step is English / Bangla. */

const set = (id: string, level: string, title: BanglaSet["title"], lines: string): BanglaSet => ({
  id,
  level,
  title,
  items: lines
    .trim()
    .split("\n")
    .map((line): BanglaSentence => {
      const [bn, steps, answers] = line.split(" | ").map((part) => part.trim());
      if (!bn || !steps || !answers) throw new Error(`Write it as Bangla | steps | answers: ${line}`);
      return {
        bn,
        steps: steps.split(" ;; ").map((step) => {
          const [en, text] = step.split(" / ");
          if (!en || !text) throw new Error(`A step needs English and Bangla: ${step}`);
          return t(en.trim(), text.trim());
        }),
        accepted: answers.split(";").map((answer) => answer.trim()),
      };
    }),
});

export const BANGLA: BanglaSet[] = [
  set("first", "A1-A2", t("First sentences", "প্রথম sentence"), `
আমি প্রতিদিন সকালে হাঁটি। | Who? I. Does what? Walk. / কে? I। কী করি? walk। ;; Every day means the present simple. / প্রতিদিন, তাই present simple। ;; The time goes to the end. / সময়টা শেষে যায়। | I walk every morning.;I go for a walk every morning.;Every morning I walk.;I walk in the morning every day.
আমার ভাই একজন শিক্ষক। | Bangla has no verb here. English needs is. / বাংলায় verb নেই, English-এ is লাগবে। ;; One teacher: a teacher. / একজন শিক্ষক: a teacher। | My brother is a teacher.
আমাদের বাসায় তিনটা ঘর আছে। | To say that something is somewhere, begin with There. / কোথাও কিছু আছে বলতে শুরুতে There। ;; Three rooms, so are. / তিনটা, তাই are। | There are three rooms in our house.;Our house has three rooms.;There are three rooms in our home.;Our home has three rooms.;There are three rooms in our flat.;Our flat has three rooms.
সে কাল ঢাকায় গিয়েছিল। | Kal is in the past here, because of the verb. / এখানে কাল মানে গতকাল, verb দেখে বোঝা যায়। ;; Went, and to before the place. / went, আর জায়গার আগে to। | She went to Dhaka yesterday.;He went to Dhaka yesterday.
তুমি কি চা খাবে? | In English you drink tea. / English-এ চা drink করে। ;; An offer: Would you like, or Do you want. / আপ্যায়ন: Would you like, বা Do you want। | Would you like some tea?;Would you like tea?;Do you want some tea?;Do you want tea?;Will you have some tea?;Would you like a cup of tea?
আমার ক্ষুধা লেগেছে। | English says I am hungry, not that hunger has come. / English-এ "ক্ষুধা লেগেছে" নয়, বলে I am hungry। | I am hungry.
বৃষ্টি হচ্ছে। | The weather needs It. / আবহাওয়ায় It লাগে। ;; It is happening now: is plus -ing. / এখন হচ্ছে: is + -ing। | It is raining.;It's raining now.
এই বইটা খুব মজার। | This book, then is. / This book, তারপর is। ;; A book that you enjoy is interesting, or a lot of fun. / পড়তে ভালো লাগলে interesting। | This book is very interesting.;This is a very interesting book.;This book is very funny.;This book is very enjoyable.`),
  set("longer", "A2-B1", t("Two ideas in one sentence", "এক sentence-এ দুই কথা"), `
বৃষ্টি হচ্ছিল, তাই আমরা বাসায় ছিলাম। | Two facts in the past: was raining, stayed. / অতীতের দুটো কথা: was raining, stayed। ;; Join them with so. / so দিয়ে জোড়া দিন। | It was raining, so we stayed at home.;It was raining so we stayed home.;We stayed at home because it was raining.;It was raining, so we were at home.
যদিও সে অসুস্থ ছিল, সে কাজে গিয়েছিল। | Although already holds the meaning of but. Do not use both. / Although-এর ভেতরেই "কিন্তু" আছে, but আর লাগবে না। | Although he was ill, he went to work.;Although she was ill, she went to work.;Although he was sick, he went to work.;Although she was sick, she went to work.;He was ill, but he went to work.
আমি পাঁচ বছর ধরে এখানে থাকি। | It began in the past and is still true: have lived. / অতীতে শুরু, এখনও চলছে: have lived। ;; Five years is a length of time: for. / পাঁচ বছর সময়ের দৈর্ঘ্য: for। | I have lived here for five years.;I have been living here for five years.
যে মেয়েটা গান গাইছে সে আমার বোন। | Start with the girl. / শুরু করুন The girl দিয়ে। ;; For people, who. / মানুষের জন্য who। ;; Do not add she before is. / is-এর আগে she বসাবেন না। | The girl who is singing is my sister.;The girl singing is my sister.;The girl that is singing is my sister.
টাকা থাকলে আমি একটা বাড়ি কিনতাম। | Not real now: If I had. / বাস্তব নয়: If I had। ;; The other half: would buy. / অন্য অংশে would buy। | If I had money, I would buy a house.;I would buy a house if I had money.;If I had the money, I would buy a house.;If I had enough money, I would buy a house.
এই ছবিটা আমার দাদা তুলেছিলেন। | A photo is taken, so take. / ছবি তোলা মানে take a photo। ;; You can begin with the photo: was taken by. / ছবি দিয়ে শুরু করলে: was taken by। | This photo was taken by my grandfather.;My grandfather took this photo.;This picture was taken by my grandfather.;My grandfather took this picture.
ঢাকা চট্টগ্রামের চেয়ে বড়। | Compare two: bigger than. / দুটোর তুলনা: bigger than। | Dhaka is bigger than Chittagong.;Dhaka is larger than Chittagong.;Dhaka is bigger than Chattogram.;Dhaka is larger than Chattogram.
আমি যখন পৌঁছালাম, ততক্ষণে ট্রেন ছেড়ে দিয়েছে। | Two past times. The train left first: had left. / অতীতের দুটো সময়। Train আগে ছেড়েছে: had left। ;; The later one: arrived. / পরেরটা: arrived। | When I arrived, the train had already left.;The train had already left when I arrived.;When I arrived, the train had left.;By the time I arrived, the train had left.;By the time I arrived, the train had already left.`),
  set("essay", "B1-B2", t("Sentences for an essay", "Essay-র sentence"), `
অনেকে মনে করেন যে গাড়ি পরিবেশের ক্ষতি করে। | Many people think that, then a whole sentence. / Many people think that, তারপর পুরো একটা sentence। ;; Cars is plural: harm, not harms. / Cars বহুবচন: harm, harms নয়। | Many people think that cars harm the environment.;Many people believe that cars harm the environment.;Many people think that cars damage the environment.;Many people believe that cars damage the environment.;Many people think cars are harmful to the environment.;Many people think that cars are bad for the environment.
সরকারের উচিত গ্রামে আরও হাসপাতাল বানানো। | Uchit is should, then the plain verb. / উচিত মানে should, তারপর শুধু মূল verb। ;; More hospitals in villages. / আরও হাসপাতাল, গ্রামে। | The government should build more hospitals in villages.;The government should build more hospitals in rural areas.;The government should build more village hospitals.
এর প্রধান কারণ হলো শিক্ষার অভাব। | The main reason for this is. / The main reason for this is। ;; Obhab is a lack of. / অভাব মানে a lack of। | The main reason for this is a lack of education.;The main reason for this is the lack of education.;The main cause of this is a lack of education.;The main cause of this is the lack of education.
একদিকে এতে সময় বাঁচে, অন্যদিকে খরচ বাড়ে। | On the one hand, on the other hand. / On the one hand, on the other hand। ;; It saves time, it costs more. / saves time, costs more। | On the one hand, it saves time. On the other hand, it costs more.;On the one hand it saves time, but on the other hand it costs more.;On the one hand, it saves time; on the other hand, it costs more.
যত বেশি পড়বেন, তত ভালো লিখবেন। | The more, the better. / The more, the better। ;; Each half has its own subject and verb. / দুই অংশেই subject আর verb থাকে। | The more you read, the better you will write.;The more you read, the better you write.;The more you read the better your writing will be.
এই সমস্যা সমাধানে সবাইকে একসাথে কাজ করতে হবে। | Everyone must, or has to. / Everyone-এর পরে must, বা has to। ;; To solve this problem shows the purpose. / উদ্দেশ্য বোঝাতে to solve। | Everyone must work together to solve this problem.;Everyone has to work together to solve this problem.;To solve this problem, everyone must work together.;To solve this problem, everyone has to work together.;Everybody must work together to solve this problem.;We must all work together to solve this problem.
গত দশ বছরে শহরের জনসংখ্যা দ্বিগুণ হয়েছে। | The last ten years reach up to now: has doubled. / গত দশ বছর মানে এখন পর্যন্ত: has doubled। ;; One noun is enough: the population of the city. / the population of the city। | The population of the city has doubled in the last ten years.;The population of the city has doubled over the last ten years.;In the last ten years, the population of the city has doubled.;Over the last ten years, the population of the city has doubled.;The city's population has doubled in the last ten years.;The city's population has doubled over the last ten years.
আমার মতে, সুবিধাগুলো অসুবিধার চেয়ে বেশি। | In my opinion, or I believe that. / In my opinion, বা I believe that। ;; One verb says all of it: outweigh. / এক শব্দেই হয়: outweigh। | In my opinion, the advantages outweigh the disadvantages.;I believe that the advantages outweigh the disadvantages.;In my view, the advantages outweigh the disadvantages.;In my opinion, there are more advantages than disadvantages.;I think the advantages outweigh the disadvantages.`),
];
