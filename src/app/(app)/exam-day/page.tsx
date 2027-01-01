import { GUIDE, OFFICIAL } from "@content/guide/exam-day";
import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { Checklist } from "@/features/guide/checklist";
import { Links } from "@/features/guide/links";
import { requireUser } from "@/lib/auth/session";
import { appToday, daysBetween, formatDate } from "@/lib/dates";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Exam day" };

export default async function ExamDayPage() {
  const { settings } = await requireUser();
  const lang = await getLang();
  const ready = settings.ready ?? [];
  const left = settings.examDate ? daysBetween(appToday(), settings.examDate) : null;

  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-10">
      <div>
        <h1 className="text-4xl font-bold">{pick(lang, { en: "Exam day", bn: "পরীক্ষার দিন" })}</h1>
        {settings.examDate && left !== null && left >= 0 ? (
          <p className="mt-3 text-2xl font-bold">
            {left === 0
              ? pick(lang, { en: "Today. Good luck!", bn: "আজই। শুভকামনা!" })
              : pick(lang, {
                  en: `${formatDate(settings.examDate, "en")}, ${left} ${left === 1 ? "day" : "days"} to go`,
                  bn: `${formatDate(settings.examDate, "bn")}, আর ${num("bn", left)} দিন`,
                })}
          </p>
        ) : (
          <p className="mt-3">
            <Link href="/settings" className="link">
              {pick(lang, { en: "Enter the date of your exam", bn: "পরীক্ষার তারিখ লিখুন" })}
            </Link>
          </p>
        )}
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "Everything around the exam in Bangladesh, from booking to the result. Checked in January 2027. Fees and rules change, so look at the official pages before you pay.",
              bn: "Bangladesh-এ পরীক্ষা নিয়ে যা যা জানা দরকার, booking থেকে ফল পর্যন্ত। January 2027-এ মিলিয়ে দেখা। Fee আর নিয়ম বদলায়, তাই টাকা দেওয়ার আগে অফিসিয়াল পাতা দেখুন।",
            }}
          />
        </p>
      </div>

      {GUIDE.map((step) => (
        <section key={step.id} id={step.id} className="scroll-mt-4">
          <h2 className="text-2xl font-bold">{pick(lang, step.title)}</h2>
          <p className="mt-2 max-w-prose">
            <Bi lang={lang} text={step.about} />
          </p>
          <Checklist lang={lang} step={step} ready={ready} />
        </section>
      ))}

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Official pages", bn: "অফিসিয়াল পাতা" })}</h2>
        <Links lang={lang} links={OFFICIAL} />
      </section>
    </div>
  );
}
