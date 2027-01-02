import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Bi } from "@/components/bi";
import { SubmitButton } from "@/components/submit-button";
import { unmarkChecked } from "@/features/checking/actions";
import { PrintButton } from "@/components/print-button";
import { MarkForm } from "@/features/checking/mark-form";
import { getCodes, getSheet } from "@/features/checking/queries";
import { SheetKey, SheetSection } from "@/features/checking/sheet";
import { checkState } from "@/features/checking/state";
import { requireUser } from "@/lib/auth/session";
import { formatDate } from "@/lib/dates";
import { pick, singleLang } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Check sheet" };

export default async function SheetPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const [lang, sheet, codes] = await Promise.all([getLang(), getSheet(id), getCodes()]);
  if (!sheet) notFound();
  const check = user.settings.checked?.[sheet.id];
  const state = checkState(check, codes.get(sheet.id));
  const spoken = sheet.sections.some((section) => section.script);

  return (
    <div className="max-w-4xl print:max-w-none">
      <Link href="/content/check" className="link print:hidden">
        {pick(lang, { en: "All sheets", bn: "সব sheet" })}
      </Link>
      <h1 className="mt-2 text-4xl font-bold print:mt-0 print:text-2xl">
        <span className="hidden print:inline">Dhap 90, </span>
        {sheet.title.en}
      </h1>
      <p className="hidden print:block">
        Please solve the questions first. The answers and their reasons are on the last pages. Mark every answer that is wrong, and every
        question that could have a second right answer.
      </p>

      <div className="print:hidden">
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "Print this page, or save it as a PDF and send it. The person solves the questions first, and then compares with the answers at the end.",
              bn: "এই page print করুন, বা PDF করে পাঠান। যিনি মেলাবেন তিনি আগে নিজে সমাধান করবেন, তারপর শেষের উত্তরের সাথে মেলাবেন।",
            }}
          />
        </p>
        {spoken && (
          <p className="mt-2 max-w-prose text-soft">
            <Bi lang={lang} text={{ en: "What is said in the recordings is written out here.", bn: "Recording-এ যা বলা হয় তা এখানে লেখা আছে।" }} />
          </p>
        )}
        <div className="mt-4">
          <PrintButton lang={lang} />
        </div>
      </div>

      {sheet.sections.map((section) => (
        <SheetSection key={section.id} section={section} />
      ))}

      <section className="mt-12 print:mt-0 print:break-before-page">
        <h2 className="border-b-2 border-ink pb-1 text-2xl font-bold print:text-xl" lang="en">
          Answers
        </h2>
        <SheetKey sections={sheet.sections} />
        <p className="mt-8 hidden print:block">Checked by ______________________________ Date ____________________</p>
      </section>

      <section className="mt-12 border-t border-line pt-6 print:hidden">
        <h2 className="text-2xl font-bold">{pick(lang, { en: "When it is done", bn: "মেলানো হয়ে গেলে" })}</h2>
        <p className="mt-2 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "If an answer is wrong, tell the chat first, for example “In Full Test 1, Reading question 7 is wrong, because ...”. Then write here who checked the test.",
              bn: "কোনো উত্তর ভুল হলে আগে chat-এ বলুন, যেমন “Full Test 1-এর Reading-এর ৭ নম্বর ভুল, কারণ ...”। তারপর এখানে লিখুন কে মিলিয়েছেন।",
            }}
          />
        </p>
        {check && (
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
            <p className={state === "old" ? "font-semibold text-brick" : "font-semibold text-petrol"}>
              {state === "old"
                ? pick(lang, {
                    en: `${check.by} checked it on ${formatDate(check.on, "en")}, but the test has changed since.`,
                    bn: `${check.by} ${formatDate(check.on, "bn")} তারিখে মিলিয়েছেন, কিন্তু তারপর test-টা বদলেছে।`,
                  })
                : pick(lang, {
                    en: `Checked by ${check.by} on ${formatDate(check.on, "en")}.`,
                    bn: `${check.by} ${formatDate(check.on, singleLang(lang))} তারিখে মিলিয়েছেন।`,
                  })}
            </p>
            <form action={unmarkChecked}>
              <input type="hidden" name="id" value={sheet.id} />
              <SubmitButton className="link min-h-9">{pick(lang, { en: "Take the mark away", bn: "চিহ্ন তুলে নিন" })}</SubmitButton>
            </form>
          </div>
        )}
        {state !== "checked" && (
          <div className="mt-5">
            <MarkForm lang={lang} id={sheet.id} />
          </div>
        )}
      </section>
    </div>
  );
}
