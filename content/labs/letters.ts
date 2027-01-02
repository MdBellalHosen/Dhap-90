import type { LetterPhrases, LetterSet, Tone } from "@/features/labs/types";

import { t } from "../helpers";
import { exercises } from "../lessons/format";

/* General Training Task 1: who reads the letter decides everything else. */

export const TONES: Tone[] = [
  {
    form: "formal",
    reader: t("Somebody you do not know: a manager, a company, the town council.", "যাকে চেনেন না: manager, company, শহর council।"),
    opening: "Dear Sir or Madam,",
    ending: "Yours faithfully,",
    name: "Farhana Karim",
    rules: [
      t("No short forms: I am, not I'm.", "সংক্ষিপ্ত রূপ নয়: I'm-এর বদলে I am।"),
      t("Say why you are writing in the first sentence.", "প্রথম sentence-এই বলুন কেন লিখছেন।"),
      t("Ask with Could you or I would be grateful if.", "অনুরোধে Could you বা I would be grateful if।"),
    ],
  },
  {
    form: "semi_formal",
    reader: t("Somebody whose name you know, but who is not a friend: a landlord, a teacher, your manager.", "নাম জানেন, কিন্তু বন্ধু নন: বাড়িওয়ালা, শিক্ষক, আপনার manager।"),
    opening: "Dear Mr Collins,",
    ending: "Yours sincerely,",
    name: "Farhana Karim",
    rules: [
      t("Use Mr, Mrs or Ms with the family name, never with the first name.", "Mr, Mrs বা Ms বসে পদবির আগে, ডাকনামের আগে নয়।"),
      t("One friendly sentence at the start is fine: I hope you are well.", "শুরুতে একটা আন্তরিক sentence চলে: I hope you are well."),
      t("Polite, but warmer than a letter to a company.", "ভদ্র, তবে company-র চিঠির চেয়ে আন্তরিক।"),
    ],
  },
  {
    form: "personal",
    reader: t("A friend or somebody in your family.", "বন্ধু বা পরিবারের কেউ।"),
    opening: "Dear Anna,",
    ending: "Lots of love, / All the best,",
    name: "Farhana",
    rules: [
      t("Short forms are right here: I'm, can't, you'll.", "এখানে সংক্ষিপ্ত রূপই ঠিক: I'm, can't, you'll।"),
      t("Write as you speak: How about, by the way, I can't wait.", "কথা বলার মতো লিখুন: How about, by the way, I can't wait."),
      t("Only your first name at the end.", "শেষে শুধু ডাকনাম।"),
    ],
  },
];

export const PHRASES: LetterPhrases[] = [
  {
    id: "why",
    title: t("Saying why you are writing", "কেন লিখছেন বলা"),
    lines: [
      ["I am writing to complain about the service in your hotel.", "I am writing to ask about the evening course.", "I just wanted to tell you my news."],
      ["I am writing with regard to your letter of 3 May.", "I am writing about the heating in the flat.", "Thanks for your message! It was great to hear from you."],
    ],
  },
  {
    id: "ask",
    title: t("Asking for something", "কিছু চাওয়া"),
    lines: [
      ["I would be grateful if you could send me the details.", "Could you please let me know the price?", "Can you send me the address?"],
      ["Would it be possible to change the date?", "Would it be all right to come a day later?", "Is it OK if I come on Sunday instead?"],
    ],
  },
  {
    id: "complain",
    title: t("Complaining", "অভিযোগ করা"),
    lines: [
      ["I was disappointed to find that the room was not clean.", "I am afraid there is a problem with the kitchen.", "You won't believe what the room looked like!"],
      ["This is not what I was promised.", "I am sure that you were not aware of this.", "It was awful, honestly."],
    ],
  },
  {
    id: "sorry",
    title: t("Saying sorry", "দুঃখ প্রকাশ"),
    lines: [
      ["Please accept my apologies for the delay.", "I am very sorry about the noise last night.", "I'm so sorry I missed your party!"],
      ["I apologise for any inconvenience this may cause.", "I hope this has not caused you too much trouble.", "I feel terrible about it."],
    ],
  },
  {
    id: "offer",
    title: t("Suggesting and offering", "প্রস্তাব দেওয়া"),
    lines: [
      ["I would like to suggest that the library open later.", "Perhaps we could meet on Tuesday morning.", "Why don't we go to the beach?"],
      ["I would be happy to provide any further information.", "Please let me know if I can help with anything.", "Just give me a shout if you need a hand."],
    ],
  },
  {
    id: "end",
    title: t("The last line", "শেষ লাইন"),
    lines: [
      ["I look forward to hearing from you.", "I look forward to hearing from you soon.", "I can't wait to see you!"],
      ["Thank you for your time and attention.", "Many thanks for your help.", "Write soon and tell me everything."],
    ],
  },
];

export const LETTER_SETS: LetterSet[] = [
  {
    id: "tone",
    title: t("Which letter is it from?", "কোন চিঠির কথা?"),
    about: t("Hear the difference between formal and friendly.", "Formal আর বন্ধুসুলভের তফাত ধরা।"),
    exercises: exercises(`
"I would be grateful if you could reply by Friday." Who is this for? | a company / a close friend / your little brother | I would be grateful if is a formal way to ask. | I would be grateful if হলো formal অনুরোধ।
"Guess what? I've finally got the job!" Who is this for? | a friend / the head of a college / a bank | Guess what, the short form and the exclamation mark belong to a friend. | Guess what, সংক্ষিপ্ত রূপ আর বিস্ময়চিহ্ন বন্ধুর জন্য।
Which sentence fits a letter to the town council? | I am concerned about the plan to close the park. / I'm really fed up about the park thing. / What on earth are you doing to our park? | The first one is clear and polite, and has no short form. | প্রথমটা পরিষ্কার, ভদ্র, আর সংক্ষিপ্ত রূপ নেই।
Which sentence fits a letter to a friend? | How about a film on Saturday? / I would like to propose a visit to the cinema. / It is suggested that we attend a film. | How about is a friendly way to suggest something. | How about হলো বন্ধুসুলভ প্রস্তাব।
Which word is too informal for a letter to a manager? | stuff / equipment / furniture | Say what the stuff is: equipment, furniture, documents. | Stuff না বলে জিনিসটার নাম বলুন: equipment, furniture, documents।
Your letter begins with "Dear Sir or Madam,". How does it end? | Yours faithfully, / Lots of love, / See you soon, | No name at the start: Yours faithfully at the end. | শুরুতে নাম না থাকলে শেষে Yours faithfully।
Your letter begins with "Dear Mrs Lee,". How does it end? | Yours sincerely, / Yours faithfully, / Cheers, | With a name at the start, it is Yours sincerely. | শুরুতে নাম থাকলে Yours sincerely।
Which first line is right for your landlord, John Collins? | Dear Mr Collins, / Dear Mr John, / Hi landlord, | Mr goes with the family name: Mr Collins, or Mr John Collins. | Mr বসে পদবির সাথে: Mr Collins।`),
  },
  {
    id: "formal",
    title: t("Make it formal", "Formal করুন"),
    about: t("Turn friendly words into words for a company.", "বন্ধুসুলভ কথাকে company-র উপযোগী করা।"),
    exercises: exercises(`
I can't come on Monday. → I am ___ to come on Monday. | =unable | Cannot becomes am unable to. | Cannot হয় am unable to।
Sorry about the delay. → I ___ for the delay. | =apologise;apologize | The formal verb is apologise for. | Formal verb হলো apologise for।
I want to know the price. → I would ___ to know the price. | =like | Would like is the polite form of want. | Want-এর ভদ্র রূপ would like।
Can you help me? → I would be ___ if you could help me. | =grateful | I would be grateful if you could is the phrase to know by heart. | I would be grateful if you could, এটা মনে রাখার মতো phrase।
Thanks a lot. → ___ you very much. | =Thank | Thanks is for friends, thank you for everybody else. | Thanks বন্ধুদের জন্য, বাকি সবার জন্য thank you।
Tell me if you need anything else. → Please ___ me know if you need any further information. | =let | Please let me know is polite, and right in every letter. | Please let me know ভদ্র, সব চিঠিতেই চলে।
I got your letter. → I have ___ your letter. | =received | Received is the formal word for got. | Got-এর formal শব্দ received।
Write back soon. → I look forward to ___ from you. | =hearing | After look forward to comes the -ing form. | Look forward to-এর পরে -ing।`),
  },
  {
    id: "errors",
    title: t("Common slips in letters", "চিঠির সাধারণ ভুল"),
    about: t("One sentence, one slip. Write it correctly.", "একটা sentence, একটা ভুল। ঠিক করে লিখুন।"),
    exercises: exercises(`
* I look forward to hear from you. | =I look forward to hearing from you. | Look forward to needs the -ing form. | Look forward to-এর পরে -ing।
* I am writing for complain about the food. | =I am writing to complain about the food. | A purpose takes to and the verb. | উদ্দেশ্য বোঝাতে to + verb।
* I would like that you send me a new one. | =I would like you to send me a new one. | Would like somebody to do something. | Would like-এর পরে মানুষ, তারপর to + verb, that নয়।
* Please find the details in below. | =Please find the details below. | Below needs no in. | Below-এর আগে in লাগে না।
* I have booked a room before two weeks. | =I booked a room two weeks ago.;I booked the room two weeks ago. | Ago comes after the time and goes with the past. | Ago বসে সময়ের পরে, সাথে past tense।
* Could you please explain me the rules? | =Could you please explain the rules to me?;Could you please explain the rules? | Explain something to somebody. | Explain-এর পরে জিনিস, তারপর to দিয়ে মানুষ।
* I want to inform you about that the lift is broken. | =I want to inform you that the lift is broken.;I would like to inform you that the lift is broken. | Inform somebody that, with no about. | Inform somebody that, মাঝে about নয়।
* I am agree with your decision. | =I agree with your decision. | Agree is a verb already. | Agree নিজেই verb, am লাগে না।`),
  },
];
