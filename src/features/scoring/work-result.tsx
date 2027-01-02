import Link from "next/link";

import { BandRail } from "@/components/band-rail";
import { Bi } from "@/components/bi";
import { SubmitButton } from "@/components/submit-button";
import { getDb } from "@/db";
import { aiReady } from "@/features/ai/routes";
import { getPrompts } from "@/features/prompts/queries";
import { type Prompt, TASK_RULES } from "@/features/prompts/types";
import type { Attempt } from "@/features/tests/queries";
import { clock } from "@/features/tests/timing";
import { type Lang, num, pick } from "@/lib/i18n";

import { deleteSound } from "./actions";
import { bandRange, CriteriaList, Corrections, Estimate, Limits, MarkedText, ModelName, scoreBand } from "./feedback-view";
import { getRecordings, getWorks, type RecordingInfo, type Work } from "./queries";
import { ScorePanel } from "./score-panel";

/** The result of a Writing or a Speaking sitting. */
export async function WorkResult({ lang, attempt, target, previous }: { lang: Lang; attempt: Attempt; target: number; previous: number | null }) {
  const [works, list] = await Promise.all([getWorks(attempt.id), getPrompts(getDb(), attempt.prompts ?? [])]);
  return (
    <div className="grid gap-12">
      <div className="max-w-3xl">
        <p className="text-soft">{pick(lang, attempt.kind === "bank" ? list.at(-1)!.title : attempt.title)}</p>
        <h1 className="text-4xl font-bold">
          {attempt.paper === "writing"
            ? pick(lang, { en: "Writing result", bn: "Writing-এর ফল" })
            : pick(lang, { en: "Speaking result", bn: "Speaking-এর ফল" })}
        </h1>
        {attempt.band !== null && (
          <div className="mt-4">
            <Estimate lang={lang} band={attempt.band} offset={works.find((work) => work.score)?.score?.offset} />
            <div className="rail-moves mt-4">
              <BandRail lang={lang} target={target} now={attempt.band} previous={previous} />
            </div>
            <AboutEstimate lang={lang} />
          </div>
        )}
      </div>
      {attempt.paper === "writing" ? (
        works.map((work) => <Essay key={work.id} lang={lang} work={work} prompt={list.find((one) => one.id === work.promptId)!} />)
      ) : (
        <Interview lang={lang} attempt={attempt} work={works[0]!} recordings={await getRecordings(attempt.id)} whole={attempt.band !== null} />
      )}
    </div>
  );
}

export function AboutEstimate({ lang }: { lang: Lang }) {
  return (
    <p className="mt-2 max-w-prose text-soft">
      <Bi
        lang={lang}
        text={{
          en: "An AI can be half a band off or more, and it is weakest near the top. Use the range to see whether you are moving, and the corrections to get better.",
          bn: "AI আধা band বা তার বেশি ভুল করতে পারে, ওপরের band-এ ভুল সবচেয়ে বেশি। Range দেখে বুঝুন এগোচ্ছেন কিনা, আর উন্নতি করুন সংশোধনগুলো থেকে।",
        }}
      />
    </p>
  );
}

function Essay({ lang, work, prompt }: { lang: Lang; work: Work; prompt: Prompt }) {
  const name = `Task ${prompt.part}`;
  const need = TASK_RULES[prompt.part].words;
  if (!work.text) {
    return (
      <section className="max-w-3xl">
        <h2 className="text-2xl font-bold">{name}</h2>
        <p className="mt-2">
          {pick(lang, {
            en: "You wrote nothing for this task. In the exam that is band 0 for it, so always write something.",
            bn: "এই task-এ কিছু লেখেননি। পরীক্ষায় এতে band 0, তাই কিছু না কিছু সবসময় লিখুন।",
          })}
        </p>
      </section>
    );
  }
  return (
    <section>
      <h2 className="text-2xl font-bold">{name}</h2>
      <p className="text-soft">
        {pick(lang, prompt.title)},{" "}
        {pick(lang, { en: `${work.wordCount} words`, bn: `${num("bn", work.wordCount)} শব্দ` })}
        {work.wordCount < need && pick(lang, { en: ` of at least ${need}`, bn: `, লাগবে কমপক্ষে ${num("bn", need)}` })}
      </p>
      <div className="mt-4">
        <EssayFeedback lang={lang} work={work} part={prompt.part} />
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={`/essays/${work.id}/rewrite`} className="button button-main">
          {pick(lang, { en: "Write it again, better", bn: "আবার লিখুন, আরও ভালো করে" })}
        </Link>
        <Link href={`/writing/${prompt.id}`} className="button button-plain">
          {pick(lang, { en: "See the question and model answers", bn: "প্রশ্ন ও নমুনা উত্তর দেখুন" })}
        </Link>
      </div>
    </section>
  );
}

/** Everything the AI said about one essay. */
export function EssayFeedback({ lang, work, part }: { lang: Lang; work: Work; part: 1 | 2 }) {
  const { score } = work;
  const band = score && scoreBand(score);
  const ready = aiReady();
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      {work.state !== "done" && (
        <div className="max-w-3xl">
          <ScorePanel lang={lang} id={work.id} state={work.state} problem={work.problem} ready={ready} />
        </div>
      )}
      {score && (
        <div className="grid max-w-3xl gap-5">
          {band !== null && (
            <p className="text-xl font-bold">
              {pick(lang, { en: `Band ${bandRange(lang, band)}, estimated`, bn: `Band ${bandRange(lang, band)}, আন্দাজ` })}
            </p>
          )}
          <p className="max-w-prose text-lg">
            <Bi lang={lang} text={score.feedback.summary} />
          </p>
          <Limits lang={lang} score={score} />
          <CriteriaList lang={lang} score={score} part={part} />
        </div>
      )}
      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-2">
        <section>
          <h3 className="mb-3 text-xl font-bold">{pick(lang, { en: "Your text", bn: "আপনার লেখা" })}</h3>
          <MarkedText text={work.text} corrections={score?.feedback.corrections ?? []} />
        </section>
        {score && score.feedback.corrections.length > 0 && (
          <section>
            <h3 className="mb-3 text-xl font-bold">{pick(lang, { en: "What to correct", bn: "যা ঠিক করবেন" })}</h3>
            <Corrections lang={lang} list={score.feedback.corrections} />
          </section>
        )}
      </div>
      {score && (
        <details className="max-w-3xl rounded-xl border border-line bg-sheet p-5">
          <summary className="link">
            {pick(lang, { en: "Your text, one band higher", bn: "আপনার লেখাই, এক band ওপরে" })}
          </summary>
          <p className="mt-3 max-w-prose text-soft">
            <Bi
              lang={lang}
              text={{
                en: "Your own ideas, written better. Rewrite first, then compare.",
                bn: "আপনারই কথা, আরও ভালো করে লেখা। আগে নিজে আবার লিখুন, তারপর মেলান।",
              }}
            />
          </p>
          <p lang="en" className="reading mt-3 max-w-prose whitespace-pre-wrap">
            {score.feedback.better[0]?.text}
          </p>
        </details>
      )}
      {score && (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <ModelName lang={lang} score={score} />
        </div>
      )}
    </div>
  );
}

function Interview({
  lang,
  attempt,
  work,
  recordings,
  whole,
}: {
  lang: Lang;
  attempt: Attempt;
  work: Work;
  recordings: RecordingInfo[];
  whole: boolean;
}) {
  const { score } = work;
  const band = score && scoreBand(score);
  const better = new Map(score?.feedback.better.map((one) => [one.no, one.text]));
  const { fluency } = score ?? {};
  const pace = fluency && fluency.seconds > 0 ? Math.round((fluency.words / fluency.seconds) * 60) : 0;
  const wantsSound = score?.criteria.some((one) => one.band === null) && recordings.every((one) => one.here);

  return (
    <>
      <section className="grid max-w-3xl gap-6">
        {(work.state !== "done" || wantsSound) && recordings.length > 0 && (
          <ScorePanel
            lang={lang}
            id={work.id}
            state={work.state === "done" ? "failed" : work.state}
            problem={
              work.state === "done"
                ? {
                    en: "No service that can listen was free, so there is no score for Pronunciation yet.",
                    bn: "শুনতে পারে এমন service খালি ছিল না, তাই Pronunciation-এর score এখনও নেই।",
                  }
                : work.problem
            }
            ready={aiReady()}
            speaking
          />
        )}
        {recordings.length === 0 && (
          <p>{pick(lang, { en: "Nothing was recorded in this test.", bn: "এই test-এ কিছু record হয়নি।" })}</p>
        )}
        {score && (
          <>
            {band !== null && !whole && (
              <p className="text-xl font-bold">
                {pick(lang, { en: `About band ${bandRange(lang, band)}`, bn: `প্রায় band ${bandRange(lang, band)}` })}
                <span className="block text-base font-normal text-soft">
                  {pick(lang, {
                    en: "Only part of an interview, so this is rougher than usual.",
                    bn: "Interview-এর একটা অংশ মাত্র, তাই আন্দাজটা আরও মোটামুটি।",
                  })}
                </span>
              </p>
            )}
            <p className="max-w-prose text-lg">
              <Bi lang={lang} text={score.feedback.summary} />
            </p>
            <Limits lang={lang} score={score} />
            <h2 className="sr-only">{pick(lang, { en: "The four criteria", bn: "চারটা criterion" })}</h2>
            <CriteriaList lang={lang} score={score} part={0} />
          </>
        )}
      </section>

      {fluency && fluency.words > 0 && (
        <section className="max-w-3xl">
          <h2 className="text-2xl font-bold">{pick(lang, { en: "How you spoke", bn: "কেমন বললেন" })}</h2>
          <dl className="mt-4 flex flex-wrap gap-x-12 gap-y-4">
            <Count lang={lang} name={{ en: "Words in a minute", bn: "মিনিটে শব্দ" }} value={pace} />
            <Count lang={lang} name={{ en: "Silences of 1 second or more", bn: "১ সেকেন্ড বা বেশি থামা" }} value={fluency.pauses} />
            <Count lang={lang} name={{ en: "Um, uh, you know", bn: "Um, uh, you know" }} value={fluency.fillers} />
          </dl>
          <p className="mt-2 max-w-prose text-soft">
            <Bi
              lang={lang}
              text={{
                en: "Most good answers run at 110 to 160 words a minute. Faster is not better: clear is better.",
                bn: "ভালো উত্তরের গতি সাধারণত মিনিটে 110 থেকে 160 শব্দ। দ্রুত মানে ভালো নয়, পরিষ্কার মানে ভালো।",
              }}
            />
          </p>
        </section>
      )}

      {score && score.feedback.corrections.length > 0 && (
        <section className="max-w-3xl">
          <h2 className="mb-3 text-2xl font-bold">{pick(lang, { en: "What to correct", bn: "যা ঠিক করবেন" })}</h2>
          <Corrections lang={lang} list={score.feedback.corrections} />
        </section>
      )}

      {score && score.feedback.sounds.length > 0 && (
        <section className="max-w-3xl">
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Words that were hard to understand", bn: "যে শব্দগুলো বুঝতে কষ্ট হয়েছে" })}</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {score.feedback.sounds.map((sound) => (
              <li key={sound.word} className="py-3">
                <span lang="en" className="font-bold">
                  {sound.word}
                </span>{" "}
                <Bi lang={lang} text={sound.tip} />
              </li>
            ))}
          </ul>
          <Link href="/pronunciation" className="button button-plain mt-4">
            {pick(lang, { en: "Practise the sounds", bn: "উচ্চারণ practice করুন" })}
          </Link>
        </section>
      )}

      {recordings.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Your answers", bn: "আপনার উত্তর" })}</h2>
          <ol className="mt-4 grid gap-8">
            {recordings.map((one) => (
              <li key={one.id} className="grid max-w-3xl gap-2 border-t border-line pt-4">
                <h3 lang="en" className="font-semibold">
                  <span className="text-soft">Part {one.part}.</span> {one.question}
                </h3>
                {one.here && <audio controls preload="none" src={`/api/recordings/${one.id}`} className="w-full max-w-md" />}
                {one.transcript !== null && (
                  <p lang="en" className="reading">
                    {one.transcript || "(no words)"}
                  </p>
                )}
                <p className="text-soft">
                  {clock(one.seconds)}
                  {one.pauses > 0 &&
                    pick(lang, {
                      en: `, ${one.pauses === 1 ? "1 long silence" : `${one.pauses} long silences`}`,
                      bn: `, ${num("bn", one.pauses)}বার লম্বা থামা`,
                    })}
                </p>
                {better.has(one.no) && (
                  <details className="rounded-xl border border-line bg-sheet p-4">
                    <summary className="link">{pick(lang, { en: "The same answer, one band higher", bn: "একই উত্তর, এক band ওপরে" })}</summary>
                    <p lang="en" className="reading mt-2">
                      {better.get(one.no)}
                    </p>
                  </details>
                )}
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            {score && <ModelName lang={lang} score={score} />}
            {recordings.some((one) => one.here) && work.state === "done" && (
              <form action={deleteSound}>
                <input type="hidden" name="attempt" value={attempt.id} />
                <SubmitButton className="link">
                  {pick(lang, { en: "Delete the sound, keep the words", bn: "শব্দ মুছুন, লেখাটা থাকুক" })}
                </SubmitButton>
              </form>
            )}
          </div>
        </section>
      )}
    </>
  );
}

function Count({ lang, name, value }: { lang: Lang; name: { en: string; bn: string }; value: number }) {
  return (
    <div>
      <dt className="text-soft">{pick(lang, name)}</dt>
      <dd className="text-3xl font-bold tabular-nums">{num(lang, value)}</dd>
    </div>
  );
}
