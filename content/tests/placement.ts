import type { Option, Question, Test } from "@/features/tests/types";
import type { Text } from "@/lib/i18n";

import { complete, line, narrator, pause, t } from "../helpers";

/** One sentence with a gap and four choices. */
function choose(number: number, prompt: string, texts: string[], answer: "A" | "B" | "C" | "D", explain: Text): Question {
  const options: Option[] = texts.map((text, i) => ({ key: "ABCD"[i]!, text }));
  return { number, prompt, options, accepted: [answer], evidence: "", explain };
}

/* Questions 1 to 16 climb from A1 to C1. */
export const placement: Test = {
  id: "placement",
  kind: "placement",
  title: t("Placement Test", "Placement Test"),
  sections: [
    {
      skill: "language",
      partNo: 1,
      title: "Grammar and words",
      groups: [
        {
          type: "language",
          instruction: t("Choose the word or words that fit the gap.", "শূন্যস্থানে যেটা বসে সেটা বাছুন।"),
          layout: { kind: "list" },
          questions: [
            choose(1, "My brother ___ a teacher.", ["am", "is", "are", "be"], "B", t("\"My brother\" is he, so: is.", "\"My brother\" মানে he, তাই is।")),
            choose(2, "She ___ coffee every morning.", ["drink", "drinking", "drinks", "is drink"], "C", t("A habit takes the present simple. He, she and it add s.", "অভ্যাসে present simple। He, she, it হলে s বসে।")),
            choose(3, "There are ___ apples on the table.", ["some", "a", "much", "any"], "A", t("Use some with a plural noun in a positive sentence.", "হ্যাঁ-বোধক sentence-এ plural noun-এর আগে some।")),
            choose(4, "We ___ to Sylhet last winter.", ["go", "gone", "have gone", "went"], "D", t("\"Last winter\" is a finished time, so: past simple.", "\"Last winter\" শেষ হয়ে যাওয়া সময়, তাই past simple।")),
            choose(5, "This bag is ___ than that one.", ["cheap", "cheaper", "cheapest", "more cheap"], "B", t("Comparing two things: cheaper than.", "দুটোর তুলনা: cheaper than।")),
            choose(6, "I have lived here ___ 2019.", ["for", "since", "from", "in"], "B", t("Since goes with the moment it started, for with a length of time.", "শুরুর সময়ের সাথে since, কতদিন তার সাথে for।")),
            choose(7, "If it rains tomorrow, we ___ at home.", ["stay", "stayed", "will stay", "would stay"], "C", t("First conditional: if + present, then will.", "First conditional: if + present, তারপর will।")),
            choose(8, "She is interested ___ learning Spanish.", ["in", "on", "at", "for"], "A", t("Interested is always followed by in.", "Interested-এর পরে সবসময় in।")),
            choose(9, "The bridge ___ in 1998.", ["built", "has built", "was building", "was built"], "D", t("The bridge did not build anything, so: passive.", "সেতু নিজে কিছু বানায়নি, তাই passive।")),
            choose(10, "He asked me where I ___.", ["do live", "lived", "live do", "did live"], "B", t("An indirect question keeps normal word order: where I lived.", "ঘুরিয়ে প্রশ্ন করলে সাধারণ ক্রম থাকে: where I lived।")),
            choose(11, "You ___ have told me earlier. Now it is too late.", ["must", "can", "should", "would"], "C", t("Should have + past participle: the right thing that did not happen.", "Should have + past participle: করা উচিত ছিল, কিন্তু করা হয়নি।")),
            choose(12, "___ the heavy traffic, we arrived on time.", ["Although", "Despite", "However", "Because"], "B", t("Despite is followed by a noun, although by a full clause.", "Despite-এর পরে noun, although-এর পরে পুরো clause।")),
            choose(13, "If I had known about the meeting, I ___.", ["would have come", "would come", "had come", "will come"], "A", t("Third conditional: if + past perfect, then would have.", "Third conditional: if + past perfect, তারপর would have।")),
            choose(14, "The report had a major ___ on government policy.", ["affect", "reason", "impact", "cause"], "C", t("We say \"have an impact on\". Affect is a verb.", "বলা হয় \"have an impact on\"। Affect হলো verb।")),
            choose(15, "Not only ___ late, but he also forgot the tickets.", ["he was", "was he", "he is", "did he"], "B", t("After \"not only\" at the start, the verb comes before the subject.", "শুরুতে \"not only\" থাকলে verb আগে, subject পরে।")),
            choose(16, "The committee recommended that the rule ___ changed.", ["is", "was", "will be", "be"], "D", t("After recommend that, formal English uses the base form: be.", "Formal English-এ recommend that-এর পরে মূল রূপ: be।")),
          ],
        },
      ],
    },
    {
      skill: "reading",
      partNo: 2,
      title: "Two short texts",
      passage: [
        {
          label: "Notice",
          en: "Green Street Library. From Monday the library will close at 6 p.m. instead of 8 p.m. while we repair the lights. You can still return books after 6 by using the box beside the front door. The children's room on the first floor is closed until further notice, but children's books have been moved to the ground floor.",
          bn: "Green Street Library। সোমবার থেকে বাতি মেরামতের সময় library রাত ৮টার বদলে সন্ধ্যা ৬টায় বন্ধ হবে। ৬টার পরেও সামনের দরজার পাশের বাক্সে বই ফেরত দেওয়া যাবে। দোতলার শিশুদের ঘর পরবর্তী নোটিশ পর্যন্ত বন্ধ, তবে শিশুদের বই নিচতলায় আনা হয়েছে।",
        },
        {
          label: "Article",
          en: "Working from home was once the privilege of a few. When it became common, many managers feared that people would do less. Most surveys suggest that the opposite happened at first: without long journeys, staff simply started earlier. The difficulty appeared later. New employees, who had never met their colleagues, found it hard to ask small questions, and learned more slowly as a result. For this reason a growing number of firms now ask people to share the same two or three days in the office, not because they doubt that work is being done at home, but because some kinds of learning only happen by accident.",
          bn: "বাসা থেকে কাজ করা একসময় অল্প কিছু মানুষের সুবিধা ছিল। এটা সাধারণ হয়ে গেলে অনেক manager ভয় পান যে মানুষ কম কাজ করবে। বেশির ভাগ জরিপ বলে শুরুতে উল্টোটা হয়েছিল: লম্বা যাতায়াত না থাকায় কর্মীরা আগে কাজ শুরু করতেন। সমস্যা দেখা দেয় পরে। নতুন কর্মী, যাঁরা সহকর্মীদের কখনো দেখেননি, ছোট ছোট প্রশ্ন করতে সংকোচ বোধ করতেন, ফলে ধীরে শিখতেন। তাই এখন আরও বেশি প্রতিষ্ঠান সবাইকে একই দুই-তিন দিন অফিসে আসতে বলে। বাসায় কাজ হচ্ছে কিনা সন্দেহ করে নয়, বরং কিছু শেখা শুধু হঠাৎ করেই হয় বলে।",
        },
      ],
      groups: [
        {
          type: "tfng",
          instruction: t(
            "Read the notice. Choose TRUE, FALSE or NOT GIVEN.",
            "নোটিশটা পড়ুন। মিললে TRUE, উল্টো হলে FALSE, তথ্য না থাকলে NOT GIVEN।",
          ),
          layout: { kind: "list" },
          questions: [
            { number: 17, prompt: "The library will close two hours earlier than before.", accepted: ["TRUE"], evidence: "the library will close at 6 p.m. instead of 8 p.m.", explain: t("From 8 to 6 is two hours.", "৮টা থেকে ৬টা, দুই ঘণ্টা আগে।") },
            { number: 18, prompt: "You cannot return a book in the evening.", accepted: ["FALSE"], evidence: "You can still return books after 6 by using the box beside the front door.", explain: t("There is a box for books beside the door.", "দরজার পাশে বই ফেরতের বাক্স আছে।") },
            { number: 19, prompt: "Children's books can still be borrowed.", accepted: ["TRUE"], evidence: "children's books have been moved to the ground floor", explain: t("The room is closed, but the books are downstairs.", "ঘরটা বন্ধ, কিন্তু বই নিচতলায় আছে।") },
            { number: 20, prompt: "The repairs will take one month.", accepted: ["NOT GIVEN"], evidence: "while we repair the lights", explain: t("The notice does not say how long it will take.", "কতদিন লাগবে নোটিশে লেখা নেই।") },
          ],
        },
        {
          type: "mcq",
          instruction: t("Read the article. Choose the correct letter.", "লেখাটা পড়ুন। সঠিক অক্ষর বাছুন।"),
          layout: { kind: "list" },
          questions: [
            {
              number: 21,
              prompt: "What happened when people first worked from home?",
              options: [
                { key: "A", text: "They did less work." },
                { key: "B", text: "They began work earlier." },
                { key: "C", text: "They asked for more holidays." },
              ],
              accepted: ["B"],
              evidence: "without long journeys, staff simply started earlier",
              explain: t("Managers feared less work, but the opposite happened.", "Manager-রা কম কাজের ভয় পেয়েছিলেন, হয়েছে উল্টো।"),
            },
            {
              number: 22,
              prompt: "Who found working from home most difficult?",
              options: [
                { key: "A", text: "managers" },
                { key: "B", text: "people with long journeys" },
                { key: "C", text: "people who had just joined" },
              ],
              accepted: ["C"],
              evidence: "New employees, who had never met their colleagues, found it hard to ask small questions",
              explain: t("New employees are people who have just joined.", "New employees মানে যাঁরা সবে যোগ দিয়েছেন।"),
            },
            {
              number: 23,
              prompt: "Why do firms now want people in the office on the same days?",
              options: [
                { key: "A", text: "so that they learn from each other" },
                { key: "B", text: "because they do not trust them" },
                { key: "C", text: "because offices are cheaper now" },
              ],
              accepted: ["A"],
              evidence: "because some kinds of learning only happen by accident",
              explain: t("The text says it is not a question of doubt.", "লেখায় বলা আছে, এটা সন্দেহের ব্যাপার নয়।"),
            },
            {
              number: 24,
              prompt: "The writer's tone is best described as",
              options: [
                { key: "A", text: "angry." },
                { key: "B", text: "balanced." },
                { key: "C", text: "amused." },
              ],
              accepted: ["B"],
              evidence: "not because they doubt that work is being done at home",
              explain: t("The writer gives both the good and the bad side.", "লেখক ভালো আর মন্দ দুই দিকই দেখান।"),
            },
          ],
        },
      ],
    },
    {
      skill: "listening",
      partNo: 3,
      title: "Two short recordings",
      audio: "placement/part-1",
      speakers: {
        W: { name: "Receptionist", voice: "bf_emma" },
        A: { name: "Sara", voice: "af_bella" },
        B: { name: "Daniel", voice: "bm_fable" },
      },
      script: [
        narrator("You will hear two short recordings. Recording 1. A message from a dentist. Look at questions 25 to 27."),
        pause(10),
        line("W", "Hello, this is a message for Mr Karim from Park Road Dental Clinic. I'm afraid the dentist is ill, so we can't see you on Tuesday. We can offer you Thursday instead, at a quarter past ten in the morning. Please bring your old x-ray with you if you still have it. If that time isn't good for you, call us back before five o'clock today. Thank you.", "হ্যালো, Park Road Dental Clinic থেকে Mr Karim-এর জন্য এই বার্তা। দুঃখিত, dentist অসুস্থ, তাই মঙ্গলবার আপনাকে দেখা যাচ্ছে না। তার বদলে বৃহস্পতিবার সকাল সোয়া দশটায় আসতে পারেন। পুরোনো x-ray থাকলে সাথে আনবেন। সময়টা সুবিধার না হলে আজ পাঁচটার আগে আমাদের ফোন করুন। ধন্যবাদ।"),
        pause(8),
        narrator("Recording 2. Two friends are talking about a course. Look at questions 28 to 30."),
        pause(15),
        line("A", "So, Daniel, are you going to finish that photography course? You were so excited about it in September.", "তো Daniel, photography course-টা শেষ করবে? সেপ্টেম্বরে তো খুব উৎসাহ ছিল।"),
        line("B", "I was, and the teacher's brilliant, honestly. And it isn't the money either, because I've already paid. It's the journey. It takes me an hour and a half each way, and after work I just can't face it.", "ছিল, আর সত্যি বলতে শিক্ষক দারুণ। টাকার ব্যাপারও না, কারণ আগেই দিয়ে দিয়েছি। সমস্যা যাতায়াত। যেতে দেড় ঘণ্টা, আসতে দেড় ঘণ্টা, কাজের পরে আর পারি না।"),
        line("A", "Couldn't you do it online? My sister did a design course that way.", "Online-এ করা যায় না? আমার বোন একটা design course ওভাবে করেছে।"),
        line("B", "I asked. They've got an online group, but it doesn't start until January. So I'm going to stop now and join that one instead. They'll let me move my payment across.", "জিজ্ঞেস করেছি। ওদের একটা online দল আছে, কিন্তু জানুয়ারির আগে শুরু হবে না। তাই এখন থামছি, পরে ওটায় যোগ দেব। আমার টাকাটা ওখানে সরিয়ে দেবে।"),
        line("A", "That sounds sensible. To be honest, I thought you were going to give it up completely.", "বুদ্ধির কাজ। সত্যি বলতে, ভেবেছিলাম তুমি পুরোপুরি ছেড়ে দেবে।"),
        pause(10),
        narrator("That is the end of the recordings."),
      ],
      groups: [
        {
          type: "notes",
          instruction: complete(t("Complete the notes.", "Notes পূরণ করুন।"), "wordOrNumber"),
          limit: { words: 1, number: true },
          title: "Message for Mr Karim",
          layout: { kind: "notes", sections: [{ lines: ["New day: {25}", "Time: {26} a.m.", "Bring: old {27}"] }] },
          questions: [
            { number: 25, accepted: ["Thursday"], evidence: "We can offer you Thursday instead", explain: t("Tuesday is the old day.", "মঙ্গলবার ছিল আগের দিন।") },
            { number: 26, accepted: ["10.15", "1015"], evidence: "at a quarter past ten in the morning", explain: t("A quarter past ten is 10.15.", "Quarter past ten মানে সোয়া দশটা, 10.15।") },
            { number: 27, accepted: ["x-ray", "xray"], evidence: "Please bring your old x-ray with you", explain: t("An x-ray is a picture of your teeth or bones.", "X-ray মানে দাঁত বা হাড়ের ছবি।") },
          ],
        },
        {
          type: "mcq",
          instruction: t("Choose the correct letter, A, B or C.", "সঠিক অক্ষরটা বাছুন: A, B বা C।"),
          layout: { kind: "list" },
          questions: [
            {
              number: 28,
              prompt: "Why is Daniel unhappy with his course?",
              options: [
                { key: "A", text: "The teacher is not good." },
                { key: "B", text: "It costs too much." },
                { key: "C", text: "It is too far away." },
              ],
              accepted: ["C"],
              evidence: "It's the journey.",
              explain: t("He praises the teacher and has already paid. The problem is the journey.", "শিক্ষকের প্রশংসা করে, টাকাও দেওয়া। সমস্যা যাতায়াত।"),
            },
            {
              number: 29,
              prompt: "What will Daniel do?",
              options: [
                { key: "A", text: "join an online group later" },
                { key: "B", text: "change to a design course" },
                { key: "C", text: "ask for his money back" },
              ],
              accepted: ["A"],
              evidence: "So I'm going to stop now and join that one instead.",
              explain: t("\"That one\" is the online group, which starts in January.", "\"That one\" মানে জানুয়ারিতে শুরু হওয়া online দল।"),
            },
            {
              number: 30,
              prompt: "What did Sara expect Daniel to do?",
              options: [
                { key: "A", text: "finish the course" },
                { key: "B", text: "leave the course for good" },
                { key: "C", text: "find a new teacher" },
              ],
              accepted: ["B"],
              evidence: "I thought you were going to give it up completely",
              explain: t("Give up completely means leave for good.", "Give up completely মানে একেবারে ছেড়ে দেওয়া।"),
            },
          ],
        },
      ],
    },
  ],
};
