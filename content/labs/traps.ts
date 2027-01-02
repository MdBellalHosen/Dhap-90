import type { TrapSet } from "@/features/labs/types";

import { t } from "../helpers";

/*
 * "Which one stayed?": short talks in which an answer is given and then taken back.
 * question | the answer that stays | another one, and why it is out | another one, and why it is out | why, in Bangla
 * then the lines, two speakers in turn.
 *
 * Why an answer is out: changed, refused, time (true at another time), other (somebody or something else),
 * condition (only in some cases).
 */

function set(id: string, level: string, title: TrapSet["title"], voices: [string, string], text: string): TrapSet {
  return {
    id,
    level,
    title,
    voices,
    talks: text
      .trim()
      .split("\n\n")
      .map((block) => {
        const [head, ...lines] = block.split("\n").map((line) => line.trim());
        const [question, stays, one, two, why] = head!.split(" | ");
        if (!why || lines.length < 2) throw new Error(`A talk needs a question, three answers, a reason and its lines: ${head}`);
        const out = [one!, two!].map((part) => {
          const [answer, reason] = part.split(" = ");
          return { text: answer!, reason: reason as TrapSet["talks"][number]["out"][number]["reason"] };
        });
        return { question: question!, stays: stays!, out, why, lines };
      }),
  };
}

export const TRAPS: TrapSet[] = [
  set("trap-1", "A2-B1", t("Times and days", "সময় আর দিন"), ["bf_emma", "bm_george"], `
Which day will they meet? | Thursday | Tuesday = refused | Wednesday = changed | প্রথমে Tuesday, কিন্তু dentist আছে। Wednesday ঠিক হয়, পরে library আগে বন্ধ হওয়ায় বদলে Thursday।
Shall we meet on Tuesday to finish the project?
I can't, I've got the dentist on Tuesday. What about Wednesday?
Wednesday's fine. Oh, wait, the library shuts early on Wednesdays.
Then let's make it Thursday.
Good. Thursday it is.

What time does the museum close now? | 6.30 | 5.00 = time | 8.00 = condition | আগে 5.00 ছিল। 8.00 শুধু Friday-তে। এখন রোজ 6.30।
Do you still close at five o'clock?
We used to. Since March we've been open until half past six.
And is it later at weekends?
Only on Fridays. We stay open until eight then, but every other day it's half past six.

When does the course start? | 14 September | 7 September = changed | 21 September = other | ৭ তারিখ ছাপা ছিল, বদলে ১৪। ২১ তারিখ হলো evening class-এর।
The leaflet says the course begins on the seventh of September.
Yes, I'm afraid that was printed before we changed it. It's the fourteenth now.
And the evening class?
That one starts a week later, on the twenty-first. But you've signed up for the morning.

How long is the walk? | 45 minutes | 30 minutes = other | an hour = refused | ৩০ মিনিট লাগে bike-এ। এক ঘণ্টা শুনে guide না বলেছেন।
Is it about an hour to the lighthouse?
Oh no, not that long. Most people do it in forty-five minutes.
My friend said half an hour.
Perhaps he cycled. On a bike it's half an hour.

Which train will she catch? | the 9.20 | the 8.50 = refused | the 9.45 = condition | 8.50 বেশি সকালে। 9.45 শুধু ticket না পেলে। তাই 9.20।
There's a train at eight fifty. Would that suit you?
That's too early for me. I have to take my son to school first.
Then there's one at nine twenty.
Perfect, I'll take that one.
If it's full, you could still get the nine forty-five.

When will the repair be finished? | Friday | Monday = refused | Saturday = condition | Monday-র আগে দরকার। Friday-তে হবে, শুধু part দেরি হলে Saturday।
I need the car back before Monday, if that's possible.
It should be ready on Friday afternoon.
Are you sure?
Quite sure. Only if the part comes late would it be Saturday morning.
`),
  set("trap-2", "B1", t("Prices and numbers", "দাম আর সংখ্যা"), ["bm_fable", "bf_isabella"], `
How much will he pay? | 18 pounds | 24 pounds = other | 12 pounds = condition | ২৪ হলো পুরো দাম, ১২ শুধু ছোটদের। ছাত্র হিসেবে সে দেবে ১৮।
How much is a ticket, please?
The full price is twenty-four pounds, and it's twelve for children under fourteen.
I'm a student. Is there anything off for me?
Yes, students pay eighteen, if you have your card with you.
I do, here it is.

What is the room number? | 214 | 240 = refused | 114 = changed | আগে বলেছিলেন 114, পরে শুধরে 214। 240 সে ভুল শুনেছিল।
You're in room one one four. Oh, sorry, that's last week's list. It's two one four.
Two four zero?
No, two one four, on the second floor.

How many people are coming? | 35 | 40 = time | 30 = condition | গত বছর ৪০। ৩০ পর্যন্ত হলে ছোট ঘর, কিন্তু আসছে ৩৫।
Last year we had forty people at the dinner, didn't we?
We did. This time thirty-five have said yes.
Then the small room won't do. It only holds thirty.
Right. I'll book the large one for thirty-five.

How much is the deposit? | 50 pounds | 15 pounds = refused | 200 pounds = other | ২০০ হলো মাসের ভাড়া। ১৫ ভুল শোনা। জমা ৫০।
The rent is two hundred pounds a month, and there's a small deposit.
How small? Fifteen pounds?
Fifty. Five zero. You get it back when you leave.

Which bus goes to the airport? | 47 | 74 = refused | 27 = time | আগে 27 যেত। 74 তার ভুল, সেটা stadium-এ যায়।
Does the twenty-seven still go to the airport?
Not any more. They changed the route in January. You want the forty-seven.
The seventy-four?
No, that goes to the stadium. Forty-seven, from stop B.

What is the speed limit on the bridge? | 20 | 30 = other | 40 = time | ৪০ ছিল সংস্কারের আগে। ৩০ শহরের বাকি রাস্তায়।
Is it thirty on the bridge, like everywhere else in town?
It's lower. It was forty before the repairs, can you believe it? Now it's twenty.
Only twenty?
Yes, and there's a camera.
`),
  set("trap-3", "B1-B2", t("Plans and choices", "পরিকল্পনা আর পছন্দ"), ["af_heart", "bm_george"], `
How will they travel? | by coach | by train = refused | by car = condition | Train-এর দাম বেশি। গাড়ি শুধু Tom সুস্থ হলে। তাই coach।
I looked at the trains, but ninety pounds each is just too much.
We could go by car if Tom's arm gets better. He's the only one who drives.
I don't think we can wait for that. Let's book the coach.
All right. It takes longer, but it's half the price.

What will they buy for Maria? | a plant | a book = refused | a scarf = time | বই তার অনেক আছে। Scarf গত বছর দেওয়া হয়েছে। তাই plant।
What about a book for Maria?
She has hundreds. She told me she's giving some away.
A scarf, then?
That's what we gave her last year. She's always talking about her balcony, though. A plant would be nice.
Lovely idea. Let's do that.

What does the man do at the school now? | He volunteers in the library. | He teaches music. = other | He drives the bus. = time | Music পড়ান তার বোন। Bus চালাতেন আগে। এখন library-তে স্বেচ্ছাসেবী।
Are you the one who teaches music there?
That's my sister. I used to drive the school bus, but I gave that up when I turned seventy.
So you're not at the school any more?
Oh, I am. I help in the library on Mondays, as a volunteer.

Where will the picnic be? | in the school hall | by the lake = condition | in the park = refused | হ্রদ শুধু বৃষ্টি না হলে, কিন্তু বৃষ্টি হবে। Park বন্ধ। তাই hall।
I'd love to have it by the lake, as long as it stays dry.
Have you seen the forecast? It's going to pour all day.
What about the covered area in the park?
It's closed until June. I'm afraid it'll have to be the school hall.
Well, at least we'll be warm.

What does she want to change in her essay? | the ending | the title = refused | the introduction = time | শিরোনাম ভালোই আছে। শুরুটা গত সপ্তাহেই বদলেছে। এখন শেষটা।
Have you thought of another title?
No, the tutor actually liked the title.
So it's the introduction that worries you?
I rewrote that last week. It's the ending that doesn't work. It just stops.

Which sport has he signed up for? | swimming | tennis = other | running = refused | Tennis তার ভাইয়ের। দৌড়ালে হাঁটুতে ব্যথা। তাই সাঁতার।
Didn't you say you were starting tennis?
My brother is. I asked about the running club, but the doctor wasn't happy. My knees are bad.
So nothing, then?
No, swimming. I've already paid for ten lessons.
`),
  set("trap-4", "B2", t("Students and their work", "ছাত্র আর তাদের কাজ"), ["bf_emma", "am_michael"], `
What will the students study? | how people wait in queues | how people choose a shop = refused | how people pay = other | দোকান বাছাই নিয়ে আগেই অনেক কাজ হয়েছে। টাকা দেওয়া নিয়ে করছে অন্য দল। তাই queue।
I still like the idea of how people choose a shop.
So do I, but Dr Lee said it's been done to death. There are hundreds of papers on it.
And the other group have taken payment methods.
Then why not look at queues? Nobody's done that here.
Queues. Yes, we can just stand and watch. I'm in.

How will they collect the information? | by watching people | with a questionnaire = refused | with interviews = condition | Questionnaire-এ মানুষ সত্যি বলে না। Interview শুধু সময় থাকলে। তাই দেখে দেখে।
We'd better write a questionnaire.
I'm not sure. People never tell the truth about queues. They all say they're patient.
Ha, true. So we just watch and take notes?
I think so. If there's any time left at the end, we could interview two or three of them.

What did the tutor criticise? | the length of the report | the graphs = other | the language = refused | Graph-এর প্রশংসা হয়েছে। ভাষা পরিষ্কার বলেছেন। সমস্যা দৈর্ঘ্যে।
What did she say about the graphs?
She was very pleased with those, actually. She showed them to the class.
So it was the language. I knew it.
No, she called it clear. But it's twice as long as it should be. We have to cut it in half.

Why is the experiment late? | The machine was broken. | They had no money. = time | Nobody was free. = refused | টাকার সমস্যা ছিল গত বছর। লোক ছিল। যন্ত্রটাই নষ্ট ছিল।
Is it money again, like last year?
No, we got the whole grant this time.
Then nobody had time, I suppose.
We were all there, ready to start. But the machine had been broken since Christmas, and we only found out on the day.

Who will give the talk? | Priya | Ben = refused | the professor = condition | Ben-এর গলা বসে গেছে। Professor শুধু Priya অসুস্থ হলে। তাই Priya।
I thought Ben was going to give the talk.
He's lost his voice. He can hardly whisper.
So will the professor do it?
Only if Priya is ill as well. She's been practising since Sunday, so it's hers.

What does the woman now think of online classes? | They are useful for some subjects. | They are a waste of time. = time | They are better than normal ones. = other | আগে সময় নষ্ট মনে করত। ভালো মনে করে তার ভাই। এখন বলে কিছু বিষয়ে কাজের।
You used to say online classes were a waste of time.
I did, and for laboratory work I still wouldn't choose them. But for history it was fine.
So you'd never go back to a classroom?
That's my brother, not me. He thinks they're better in every way. I'd say it depends on the subject.
`),
];
