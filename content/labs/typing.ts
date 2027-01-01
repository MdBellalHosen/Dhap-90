import type { TypingText } from "@/features/labs/types";

import { t } from "../helpers";

/* Short pieces of the kind that an exam answer is made of, easy ones first. */

export const TYPING: TypingText[] = [
  {
    id: "small-letters",
    level: "A1-A2",
    title: t("Small letters", "ছোট হাতের অক্ষর"),
    text: "my sister lives in a small town near the sea and every morning she walks to work along the beach because the bus is always full and she likes to hear the birds before the noise of the office begins",
  },
  {
    id: "sentences",
    level: "A2",
    title: t("Capitals and full stops", "বড় হাতের অক্ষর আর দাঁড়ি"),
    text: "I work in a bank. My day starts at nine. In June, I went to Sylhet with my brother Karim. We stayed for five days. On Friday it rained, so we sat in a tea shop. The owner told us about his life. His name was Mr Das. He was born in India, but he moved here in 1971.",
  },
  {
    id: "numbers",
    level: "B1",
    title: t("Numbers and signs", "সংখ্যা আর চিহ্ন"),
    text: "In 2005, only 18% of homes had a computer, but by 2015 this figure had risen to 64%. The price fell from $1,200 to about $450 in the same period. Tablets cost even less: $199 in 2012, and $89 three years later.",
  },
  {
    id: "overview",
    level: "B1-B2",
    title: t("The overview of a chart", "Chart-এর overview"),
    text: "Overall, the number of people who travelled by train rose steadily throughout the period, whereas the use of buses fell. Cars remained the most popular form of transport in every year shown, although the gap between cars and trains became much smaller towards the end.",
  },
  {
    id: "opinion",
    level: "B2",
    title: t("The start of an essay", "Essay-র শুরু"),
    text: "Some people believe that museums should be free for everyone, while others think that visitors ought to pay for them. In my view, free entry is the better choice, because it allows families with little money to enjoy their own culture. This essay will explain why the cost to the state is smaller than it seems, and why the benefits last for a lifetime.",
  },
  {
    id: "argument",
    level: "B2-C1",
    title: t("A whole paragraph", "পুরো একটা paragraph"),
    text: "The main advantage of working from home is the time that it saves. A person who travels for an hour in each direction loses ten hours a week, which is more than a whole working day. That time can be spent with children, on exercise or on learning something new. Employers benefit too: staff who are less tired tend to make fewer mistakes, and they are less likely to look for another job. It is true that some people feel lonely at home; however, this problem can be solved by meeting in the office once or twice a week.",
  },
];
