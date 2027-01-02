import Link from "next/link";

import { Bi } from "@/components/bi";
import { SubmitButton } from "@/components/submit-button";
import { Corrections } from "@/features/scoring/feedback-view";
import { type Lang, num, pick } from "@/lib/i18n";

import { deleteTalk, startTalk } from "./actions";
import { AskFeedback } from "./ask-feedback";
import { numbersOf } from "./numbers";
import type { Talk } from "./talk";
import { ENOUGH_WORDS } from "./types";

/** The finished talk: what can be counted, what to correct, and every word of it. */
export function TalkResult({ lang, talk }: { lang: Lang; talk: Talk }) {
  const numbers = numbersOf(talk.turns, talk.part);
  const { feedback } = talk;
  const speed = numbers.seconds >= 10 ? Math.round((numbers.words / numbers.seconds) * 60) : null;
  const facts = [
    { name: { en: "Answers", bn: "উত্তর" }, value: num(lang, numbers.answers) },
    { name: { en: "Words in an answer, on average", bn: "গড়ে এক উত্তরে শব্দ" }, value: num(lang, numbers.average) },
    ...(speed === null
      ? []
      : [
          { name: { en: "Words in a minute", bn: "মিনিটে শব্দ" }, value: num(lang, speed) },
          { name: { en: "Um, uh, you know", bn: "Um, uh, you know" }, value: num(lang, numbers.fillers) },
          { name: { en: "Silences of a second or more", bn: "এক সেকেন্ড বা বেশি চুপ থাকা" }, value: num(lang, numbers.pauses) },
        ]),
  ];

  return (
    <div className="grid gap-10">
      <dl className="flex flex-wrap gap-x-10 gap-y-4">
        {facts.map((fact) => (
          <div key={fact.name.en} className="flex flex-col-reverse">
            <dt className="text-soft">{pick(lang, fact.name)}</dt>
            <dd className="text-2xl font-bold tabular-nums">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {numbers.short.length > 0 && (
        <p className="max-w-prose border-l-4 border-marigold pl-4">
          <Bi
            lang={lang}
            text={{
              en: `Short answers, under ${ENOUGH_WORDS[talk.part]} words: question ${numbers.short.join(", ")}. Add a reason, then an example.`,
              bn: `${num("bn", ENOUGH_WORDS[talk.part])} শব্দের কম উত্তর: প্রশ্ন ${numbers.short.map((no) => num("bn", no)).join(", ")}। আগে একটা কারণ যোগ করুন, তারপর একটা উদাহরণ।`,
            }}
          />
        </p>
      )}

      {feedback === null ? (
        <AskFeedback id={talk.id} lang={lang} />
      ) : (
        <>
          <p className="max-w-prose text-xl">
            <Bi lang={lang} text={feedback.summary} />
          </p>
          {feedback.corrections.length > 0 && (
            <section>
              <h2 className="mb-3 text-2xl font-bold">{pick(lang, { en: "Correct these first", bn: "আগে এগুলো ঠিক করুন" })}</h2>
              <Corrections lang={lang} list={feedback.corrections} />
            </section>
          )}
          {feedback.words.length > 0 && (
            <section>
              <h2 className="mb-3 text-2xl font-bold">{pick(lang, { en: "Say it more exactly", bn: "আরও ঠিকঠাক শব্দে বলুন" })}</h2>
              <ul className="divide-y divide-line border-y border-line">
                {feedback.words.map((one, i) => (
                  <li key={i} className="py-3">
                    <p lang="en" className="reading">
                      <span className="text-soft">{one.said}</span>
                      <span className="sr-only">, better: </span>
                      <strong className="mt-0.5 block">{one.better}</strong>
                    </p>
                    {lang !== "en" && (
                      <p lang="bn" className="text-soft">
                        {one.bn}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section className="grid gap-6">
            <h2 className="text-2xl font-bold">{pick(lang, { en: "Your answer, one band higher", bn: "আপনার উত্তরই, এক band ওপরে" })}</h2>
            {feedback.better.map((one) => (
              <div key={one.no} className="max-w-prose">
                <h3 lang="en" className="font-semibold">
                  {num(lang, one.no)}. {talk.turns[one.no - 1]?.question}
                </h3>
                <p lang="en" className="reading mt-2 whitespace-pre-wrap">
                  {one.text}
                </p>
              </div>
            ))}
            <p className="max-w-prose text-soft">
              {pick(lang, {
                en: "Read it aloud twice, close your eyes, and say it in your own way.",
                bn: "দুবার জোরে পড়ুন, তারপর চোখ বন্ধ করে নিজের মতো করে বলুন।",
              })}
            </p>
          </section>
        </>
      )}

      <section>
        <h2 className="mb-3 text-2xl font-bold">{pick(lang, { en: "The whole talk", bn: "পুরো কথোপকথন" })}</h2>
        <ol className="divide-y divide-line border-y border-line">
          {talk.turns.map((turn, i) => (
            <li key={i} className="grid gap-2 py-4">
              <p lang="en" className="font-semibold">
                {num(lang, i + 1)}. {turn.question}
              </p>
              <p lang="en" className="reading max-w-prose whitespace-pre-wrap">
                {turn.answer}
              </p>
            </li>
          ))}
        </ol>
        {numbers.seconds > 0 && (
          <p className="mt-2 text-soft">
            {pick(lang, { en: "This is what the AI heard. It can be wrong about a word.", bn: "AI যা শুনেছে তা-ই লেখা। দু-একটা শব্দে ভুল হতে পারে।" })}
          </p>
        )}
      </section>

      <p className="max-w-prose text-soft">
        <Bi
          lang={lang}
          text={{
            en: "A talk gets no band, because it is for practice. For a band, do a full interview.",
            bn: "এটা অনুশীলন, তাই band দেওয়া হয় না। Band জানতে পুরো interview দিন।",
          }}
        />{" "}
        <Link href="/speaking" className="link">
          {pick(lang, { en: "Go to Speaking", bn: "Speaking-এ যান" })}
        </Link>
      </p>

      <div className="flex flex-wrap items-center gap-4 border-t border-line pt-6">
        <form action={startTalk}>
          <input type="hidden" name="prompt" value={talk.promptId} />
          <input type="hidden" name="wanted" value={talk.wanted} />
          <SubmitButton>{pick(lang, { en: "Talk about this again", bn: "এটা নিয়ে আবার কথা বলুন" })}</SubmitButton>
        </form>
        <Link href="/talk" className="button button-plain">
          {pick(lang, { en: "Another theme", bn: "অন্য বিষয়" })}
        </Link>
        <form action={deleteTalk} className="ml-auto">
          <input type="hidden" name="id" value={talk.id} />
          <SubmitButton className="link py-2">{pick(lang, { en: "Delete this talk", bn: "এই কথোপকথন মুছুন" })}</SubmitButton>
        </form>
      </div>
    </div>
  );
}
