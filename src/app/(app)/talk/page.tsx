import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { SubmitButton } from "@/components/submit-button";
import { aiReady } from "@/features/ai/routes";
import { getBank } from "@/features/prompts/queries";
import { startTalk } from "@/features/talk/actions";
import { getTalks } from "@/features/talk/talk";
import { LENGTHS } from "@/features/talk/types";
import { requireUser } from "@/lib/auth/session";
import { formatDate, todayIn } from "@/lib/dates";
import { num, pick, singleLang } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Talk with the examiner" };

export default async function TalksPage() {
  const user = await requireUser();
  const [lang, bank, talks] = await Promise.all([getLang(), getBank("speaking"), getTalks(user.id)]);
  const zone = process.env.APP_TIMEZONE?.trim() || "Asia/Dhaka";
  const open = talks.find((talk) => talk.finishedAt === null);
  const finished = talks.filter((talk) => talk.finishedAt !== null);

  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-12">
      <div>
        <h1 className="text-4xl font-bold">{pick(lang, { en: "Talk with the examiner", bn: "Examiner-এর সাথে কথা" })}</h1>
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "The AI asks, listens to your answer, and asks the next question about what you said. So you learn to go on talking, and not to recite.",
              bn: "AI প্রশ্ন করে, আপনার উত্তর শোনে, আর আপনি যা বললেন তা নিয়েই পরের প্রশ্ন করে। এতে মুখস্থ নয়, কথা চালিয়ে যাওয়া শেখা হয়।",
            }}
          />
        </p>
        {!aiReady() && (
          <p className="mt-4 max-w-prose border-l-4 border-marigold pl-4">
            <Bi
              lang={lang}
              text={{
                en: "This needs a free AI key. The README says how to add one.",
                bn: "এর জন্য একটা free AI key লাগে। কীভাবে বসাবেন, README-তে লেখা আছে।",
              }}
            />
          </p>
        )}
        {open && (
          <p className="mt-5">
            <Link href={`/talk/${open.id}`} className="button button-plain">
              {pick(lang, { en: `Go on with “${open.theme.en}”`, bn: `“${open.theme.bn}” চালিয়ে যান` })}
            </Link>
          </p>
        )}
      </div>

      <form action={startTalk} className="grid justify-items-start gap-6">
        <label className="grid w-full max-w-md gap-1">
          <span className="font-semibold">{pick(lang, { en: "Theme", bn: "বিষয়" })}</span>
          <select name="prompt" defaultValue="" className="field">
            <option value="">{pick(lang, { en: "Choose one for me", bn: "আপনিই একটা বাছুন" })}</option>
            {([1, 2] as const).map((part) => (
              <optgroup
                key={part}
                label={pick(
                  lang,
                  part === 1
                    ? { en: "Part 1: about you", bn: "Part 1: আপনাকে নিয়ে" }
                    : { en: "Part 3: about the world", bn: "Part 3: সমাজ ও পৃথিবী নিয়ে" },
                )}
              >
                {bank
                  .filter((prompt) => prompt.part === part)
                  .map((prompt) => (
                    <option key={prompt.id} value={prompt.id}>
                      {pick(lang, prompt.title)}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
        <fieldset>
          <legend className="font-semibold">{pick(lang, { en: "How long", bn: "কতক্ষণ" })}</legend>
          <div className="mt-1 flex flex-wrap gap-x-8">
            {LENGTHS.map((length, i) => (
              <label key={length} className="flex min-h-11 items-center gap-3">
                <input type="radio" name="wanted" value={length} defaultChecked={i === 0} className="size-5 accent-petrol" />
                {pick(lang, {
                  en: `${length} questions, about ${length} minutes`,
                  bn: `${num("bn", length)}টা প্রশ্ন, প্রায় ${num("bn", length)} মিনিট`,
                })}
              </label>
            ))}
          </div>
        </fieldset>
        <SubmitButton>{pick(lang, { en: "Open the talk", bn: "কথোপকথন খুলুন" })}</SubmitButton>
      </form>

      {finished.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Your talks", bn: "আপনার কথোপকথন" })}</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {finished.map((talk) => (
              <li key={talk.id}>
                <Link href={`/talk/${talk.id}`} className="flex min-h-11 flex-wrap items-baseline justify-between gap-x-6 py-2">
                  <span className="link">{pick(lang, talk.theme)}</span>
                  <span className="text-soft">
                    {formatDate(todayIn(zone, talk.finishedAt!), singleLang(lang))},{" "}
                    {pick(lang, { en: `${talk.answered} answers`, bn: `${num("bn", talk.answered)}টা উত্তর` })}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
