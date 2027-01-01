import type { ResourceGroup } from "@/features/guide/types";

import { t } from "../helpers";

/* Free pages by the makers of the test and by public broadcasters. Nothing here asks for money. */

export const RESOURCES: ResourceGroup[] = [
  {
    id: "tests",
    title: t("Practice tests from the makers", "পরীক্ষার নির্মাতাদের practice test"),
    about: t(
      "The tests in this app are new and were not tried out on candidates. Take one of these every month to see where you really stand, and write the result under Book scores.",
      "এই app-এর test-গুলো নতুন লেখা, আসল পরীক্ষার্থীদের দিয়ে যাচাই করা নয়। আসল অবস্থা বুঝতে মাসে একটা করে এগুলো দিন, আর ফল লিখে রাখুন \"বইয়ের score\"-এ।",
    ),
    links: [
      {
        href: "https://takeielts.britishcouncil.org/prepare-test/practice-tests",
        name: "British Council: free practice tests",
        about: t("All four papers, with answers.", "চারটা paper-ই, উত্তরসহ।"),
      },
      {
        href: "https://ielts.org",
        name: "ielts.org: sample questions",
        about: t("Official examples of every question type, also on a computer screen.", "প্রতিটা ধরনের প্রশ্নের অফিসিয়াল নমুনা, computer-এর পর্দাতেও।"),
      },
      {
        href: "https://ielts.idp.com/bangladesh",
        name: "IDP Bangladesh: prepare",
        about: t("Familiarisation tests and short videos.", "পরীক্ষার পর্দা চেনার test আর ছোট video।"),
      },
      {
        href: "https://www.cambridgeenglish.org/ielts-practice/",
        name: "Cambridge English: IELTS practice",
        about: t("Practice material by the people who write the questions.", "যারা প্রশ্ন লেখেন তাদের practice।"),
      },
    ],
  },
  {
    id: "writing",
    title: t("Writing and Speaking", "Writing আর Speaking"),
    about: t("See what examiners look for before you trust any score, also the ones in this app.", "এই app-সহ যেকোনো score বিশ্বাস করার আগে দেখে নিন examiner আসলে কী খোঁজেন।"),
    links: [
      {
        href: "https://takeielts.britishcouncil.org/take-ielts/prepare/sample-test-questions/writing",
        name: "British Council: sample Writing questions",
        about: t("Real tasks for Academic and General Training.", "Academic আর General Training-এর আসল ধরনের task।"),
      },
      {
        href: "https://ielts.org/take-a-test/test-types/ielts-general-training-test/ielts-general-training-format-writing",
        name: "ielts.org: General Training Writing",
        about: t("What the letter and the essay ask for.", "চিঠি আর essay-তে কী চাওয়া হয়।"),
      },
    ],
  },
  {
    id: "accents",
    title: t("Other accents", "অন্য accent"),
    about: t(
      "The voices in this app speak British and American English. In the exam you may hear Australians and New Zealanders too, so listen to them for ten minutes a week.",
      "এই app-এর কণ্ঠগুলো British আর American। পরীক্ষায় Australia বা New Zealand-এর মানুষও থাকতে পারেন, তাই সপ্তাহে দশ মিনিট এদের শুনুন।",
    ),
    links: [
      {
        href: "https://www.sbs.com.au/learnenglish",
        name: "SBS Learn English",
        about: t("Short Australian talks with transcripts.", "ছোট ছোট Australian আলাপ, লেখাসহ।"),
      },
      {
        href: "https://www.wgtn.ac.nz/llc/resources/practise-online/english-as-a-second-language/listening",
        name: "Victoria University of Wellington: listening",
        about: t("A list of free listening pages, also from New Zealand.", "বিনামূল্যের listening পাতার তালিকা, New Zealand-এরও।"),
      },
      {
        href: "https://www.bbc.co.uk/learningenglish",
        name: "BBC Learning English",
        about: t("Six-minute programmes with the words explained.", "ছয় মিনিটের অনুষ্ঠান, শব্দের ব্যাখ্যাসহ।"),
      },
    ],
  },
];
