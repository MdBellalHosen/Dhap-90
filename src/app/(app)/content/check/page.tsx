import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { getCodes } from "@/features/checking/queries";
import { checkState, countChecked } from "@/features/checking/state";
import { TYPE_NAMES } from "@/features/tests/labels";
import { getTests, type TestSummary } from "@/features/tests/queries";
import { requireUser } from "@/lib/auth/session";
import { formatDate } from "@/lib/dates";
import { type Lang, num, pick, singleLang, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Check the answers" };

const KINDS: { kind: TestSummary["kind"]; name: Text }[] = [
  { kind: "full", name: { en: "Full tests", bn: "Full Test" } },
  { kind: "weekly", name: { en: "Weekly tests", bn: "সাপ্তাহিক test" } },
  { kind: "short", name: { en: "Short tests", bn: "ছোট test" } },
  { kind: "placement", name: { en: "Placement Test", bn: "Placement Test" } },
  { kind: "drill", name: { en: "Drills", bn: "Drill" } },
];

/** "Reading, matching headings" */
function about(lang: Lang, test: TestSummary): string {
  const [section] = test.sections;
  const types = [...new Set(section!.types)].map((type) => pick(lang, TYPE_NAMES[type]));
  return [section!.skill === "reading" ? "Reading" : "Listening", ...types].join(", ");
}

export default async function CheckPage() {
  const user = await requireUser();
  const [lang, all, codes] = await Promise.all([getLang(), getTests(), getCodes()]);
  const tests = all.filter((test) => test.sections.length > 0);
  const { checked } = user.settings;
  const done = countChecked(checked, codes, tests.map((test) => test.id));

  return (
    <div className="max-w-3xl">
      <Link href="/content" className="link">
        {pick(lang, { en: "Content", bn: "Content" })}
      </Link>
      <h1 className="mt-2 text-4xl font-bold">{pick(lang, { en: "Check the answers", bn: "উত্তর মিলিয়ে দেখা" })}</h1>
      <p className="mt-3 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "AI wrote these questions. Ask a teacher, or somebody with very good English, to check them. Each sheet has the text and the questions first and the answers at the end, so it can be solved on paper without an account here. Start with the tests you take first.",
            bn: "এই প্রশ্নগুলো AI-এর লেখা। একজন শিক্ষক, বা খুব ভালো English জানা কাউকে দিয়ে মিলিয়ে নিন। প্রতিটা sheet-এ আগে লেখা আর প্রশ্ন, শেষে উত্তর, তাই এখানে account ছাড়াই কাগজে সমাধান করা যায়। যে test আগে দেবেন সেটা দিয়ে শুরু করুন।",
          }}
        />
      </p>
      <p className="mt-4 text-lg font-semibold">
        {pick(lang, {
          en: `${done} of ${tests.length} checked`,
          bn: `${num("bn", tests.length)}টার মধ্যে ${num("bn", done)}টা মেলানো হয়েছে`,
        })}
      </p>

      {KINDS.map(({ kind, name }) => {
        const rows = tests.filter((test) => test.kind === kind);
        if (rows.length === 0) return null;
        return (
          <section key={kind} className="mt-8">
            <h2 className="text-2xl font-bold">{pick(lang, name)}</h2>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {rows.map((test) => {
                const check = checked?.[test.id];
                const state = checkState(check, codes.get(test.id));
                return (
                  <li key={test.id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3">
                    <span>
                      <Link href={`/content/check/${test.id}`} className="link">
                        {pick(lang, test.title)}
                      </Link>
                      {kind === "drill" && <span className="block text-soft">{about(lang, test)}</span>}
                    </span>
                    <span className={state === "checked" ? "font-semibold text-petrol" : state === "old" ? "text-brick" : "text-soft"}>
                      {state === "none"
                        ? pick(lang, { en: "Not checked yet", bn: "এখনও মেলানো হয়নি" })
                        : state === "old"
                          ? pick(lang, { en: "Changed since it was checked", bn: "মেলানোর পরে বদলেছে" })
                          : `${check!.by}, ${formatDate(check!.on, singleLang(lang))}`}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
