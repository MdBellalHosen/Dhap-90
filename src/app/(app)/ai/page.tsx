import { desc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { SubmitButton } from "@/components/submit-button";
import { getDb } from "@/db";
import { changeLog } from "@/db/schema";
import { KeyTest } from "@/features/ai/key-test";
import { aiRoutes, type Provider, STOPPED } from "@/features/ai/routes";
import { getUsage } from "@/features/ai/usage";
import { undoFromList } from "@/features/chat/server-actions";
import { RULES } from "@/features/scoring/instructions";
import { requireUser } from "@/lib/auth/session";
import { type Lang, num, pick, singleLang, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "AI and changes" };

/** The test of the keys waits for the slowest service. */
export const maxDuration = 120;

const SERVICES: Record<Provider, { name: string; key: string; does: Text }> = {
  gemini: {
    name: "Google Gemini",
    key: "GEMINI_API_KEY",
    does: {
      en: "Scores writing, listens to speaking, and runs the chat. This one is enough to start.",
      bn: "লেখায় score দেয়, কথা শোনে, chat চালায়। শুরু করতে এটাই যথেষ্ট।",
    },
  },
  groq: {
    name: "Groq",
    key: "GROQ_API_KEY",
    does: {
      en: "Steps in when Gemini is busy, and turns speech into text. It cannot judge pronunciation.",
      bn: "Gemini ব্যস্ত থাকলে কাজ করে, আর কথা থেকে লেখা বানায়। উচ্চারণ বিচার করতে পারে না।",
    },
  },
  openrouter: {
    name: "OpenRouter",
    key: "OPENROUTER_API_KEY",
    does: { en: "The last one to be asked.", bn: "সবার শেষে জিজ্ঞেস করা হয়।" },
  },
};

const LAST: Record<string, Text> = {
  "200": { en: "Working", bn: "কাজ করছে" },
  "429": { en: "The limit of the free plan is reached", bn: "Free plan-এর সীমা শেষ" },
  "400": { en: "The request was refused. Test the keys.", bn: "অনুরোধ মানেনি। Key পরীক্ষা করুন।" },
  "401": { en: "The key was refused", bn: "Key মানেনি" },
  "403": { en: "The key was refused", bn: "Key মানেনি" },
  "404": { en: "There is no such model any more", bn: "এই নামের model আর নেই" },
  "503": { en: "Too busy to answer", bn: "ব্যস্ত ছিল, উত্তর দেয়নি" },
  "499": { en: "Another one was faster", bn: "অন্যটা আগে উত্তর দিয়েছে" },
  "0": { en: "No answer came", bn: "উত্তর আসেনি" },
};

export default async function AiPage() {
  const user = await requireUser();
  const [lang, usage, changes] = await Promise.all([
    getLang(),
    getUsage(),
    getDb().select().from(changeLog).where(eq(changeLog.userId, user.id)).orderBy(desc(changeLog.id)).limit(50),
  ]);
  const routes = aiRoutes();
  const { calibration } = user.settings;
  const zone = process.env.APP_TIMEZONE?.trim() || "Asia/Dhaka";
  const when = new Intl.DateTimeFormat(singleLang(lang) === "bn" ? "bn-BD" : "en-GB", {
    timeZone: zone,
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-12">
      <div>
        <h1 className="text-4xl font-bold">{pick(lang, { en: "AI and changes", bn: "AI ও পরিবর্তন" })}</h1>
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "Everything here runs on free plans. What you write and say is sent to these services when you ask for a score or use the chat. On its free plan, Google may use it to improve its products, so leave out private things.",
              bn: "সব চলে free plan-এ। Score চাইলে বা chat ব্যবহার করলে আপনার লেখা আর কথা এই service-গুলোতে যায়। Free plan-এ Google সেগুলো নিজের product ভালো করতে ব্যবহার করতে পারে, তাই ব্যক্তিগত কিছু লিখবেন না।",
            }}
          />
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Services", bn: "Service" })}</h2>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {(Object.keys(SERVICES) as Provider[]).map((provider) => {
            const { name, key, does } = SERVICES[provider];
            const models = routes.filter((route) => route.provider === provider).map((route) => route.model);
            return (
              <li key={provider} className="grid gap-1 py-4">
                <h3 className="text-lg font-semibold">
                  {name}{" "}
                  <span className={`font-normal ${models.length > 0 ? "text-petrol" : "text-soft"}`}>
                    {models.length > 0
                      ? pick(lang, { en: "is set up", bn: "বসানো আছে" })
                      : pick(lang, { en: `has no key yet (${key})`, bn: `-এর key এখনও নেই (${key})` })}
                  </span>
                </h3>
                <p>
                  <Bi lang={lang} text={does} />
                </p>
                {models.length > 0 && <p className="text-soft">{models.join(", ")}</p>}
              </li>
            );
          })}
        </ul>
        {routes.length > 0 && <KeyTest lang={lang} />}
        {routes.length === 0 && (
          <p className="mt-4 max-w-prose">
            {pick(lang, {
              en: "The README shows how to get a free key in two minutes and where to put it in Vercel.",
              bn: "দুই মিনিটে free key কীভাবে পাবেন আর Vercel-এ কোথায় বসাবেন তা README-তে আছে।",
            })}
          </p>
        )}
      </section>

      {usage.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "How much is used", bn: "কতটা ব্যবহার হয়েছে" })}</h2>
          <div className="mt-3 overflow-x-auto" tabIndex={0} role="group" aria-label={pick(lang, { en: "Usage", bn: "ব্যবহার" })}>
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-line text-soft">
                  <th scope="col" className="py-2 pr-4 font-normal">Model</th>
                  <th scope="col" className="py-2 pr-4 text-right font-normal">{pick(lang, { en: "Today", bn: "আজ" })}</th>
                  <th scope="col" className="py-2 pr-4 text-right font-normal">{pick(lang, { en: "30 days", bn: "৩০ দিন" })}</th>
                  <th scope="col" className="py-2 font-normal">{pick(lang, { en: "Last time", bn: "শেষবার" })}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {usage.map((row) => (
                  <tr key={`${row.provider}-${row.model}`}>
                    <th scope="row" className="py-2 pr-4 font-semibold">{row.model}</th>
                    <td className="py-2 pr-4 text-right tabular-nums">{num(lang, row.today)}</td>
                    <td className="py-2 pr-4 text-right tabular-nums">{num(lang, row.month)}</td>
                    <td className={`py-2 ${row.last === 200 || row.last === STOPPED ? "" : "text-brick"}`}>
                      {pick(lang, LAST[String(row.last)] ?? { en: `Error ${row.last}`, bn: `Error ${row.last}` })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Calibration", bn: "Calibration" })}</h2>
        <p className="mt-2 max-w-prose">
          {calibration ? (
            pick(lang, {
              en: `With ${calibration.count} essays, ${calibration.model} was off by ${calibration.missed.toFixed(2)} of a band on average. Writing bands are moved by ${calibration.offset > 0 ? "+" : ""}${calibration.offset}.`,
              bn: `${num("bn", calibration.count)}টা essay-তে ${calibration.model} গড়ে ${num("bn", Number(calibration.missed.toFixed(2)))} band ভুল করেছে। Writing-এর band ${calibration.offset >= 0 ? "+" : "-"}${num("bn", Math.abs(calibration.offset))} বদলানো হয়।`,
            })
          ) : (
            <Bi
              lang={lang}
              text={{
                en: "Measure how strict the AI is, with essays whose band you know from an examiner.",
                bn: "যে essay-র band examiner দিয়েছেন, সেগুলো দিয়ে মেপে নিন AI কতটা কড়া।",
              }}
            />
          )}
        </p>
        {calibration && calibration.rules !== RULES && (
          <p className="mt-2 font-semibold text-brick">
            {pick(lang, {
              en: "The instructions to the AI have changed since then. Measure again.",
              bn: "এরপর AI-এর নির্দেশ বদলেছে। আবার মাপুন।",
            })}
          </p>
        )}
        <Link href="/ai/calibrate" className="button button-plain mt-4">
          {pick(lang, { en: "Open calibration", bn: "Calibration খুলুন" })}
        </Link>
      </section>

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "What the chat changed", bn: "Chat যা বদলেছে" })}</h2>
        {changes.length === 0 ? (
          <p className="mt-2">{pick(lang, { en: "Nothing yet.", bn: "এখনও কিছু না।" })}</p>
        ) : (
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {changes.map((change) => (
              <li key={change.id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3">
                <p className={change.undoneAt ? "text-soft line-through" : ""}>
                  {pick(lang, change.label)}
                  <span className="block text-soft">{when.format(change.createdAt)}</span>
                </p>
                <Undo lang={lang} id={change.id} undone={change.undoneAt !== null} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Undo({ lang, id, undone }: { lang: Lang; id: number; undone: boolean }) {
  if (undone) return <span className="text-soft">{pick(lang, { en: "Undone", bn: "ফিরিয়ে নেওয়া হয়েছে" })}</span>;
  return (
    <form action={undoFromList}>
      <input type="hidden" name="id" value={id} />
      <SubmitButton className="link min-h-9">{pick(lang, { en: "Undo", bn: "ফিরিয়ে নিন" })}</SubmitButton>
    </form>
  );
}
