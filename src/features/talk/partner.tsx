"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { MicLevel } from "@/components/mic-level";
import { SubmitButton } from "@/components/submit-button";
import { type Take, useRecorder } from "@/components/use-recorder";
import { useSpeech } from "@/components/use-speech";
import type { AiError } from "@/features/ai/ask";
import { clock } from "@/features/tests/timing";
import { type Lang, num, pick, type Text } from "@/lib/i18n";

import { stopTalk } from "./actions";
import type { Step } from "./talk";
import { MOST_SECONDS, type TalkTurn } from "./types";

type Phase = "ready" | "asking" | "answering" | "writing" | "sending" | "trouble" | "over";
type Trouble = "silent" | "offline" | "signed_out" | AiError["reason"];

const TROUBLE: Record<Trouble, Text> = {
  silent: {
    en: "No words were heard. Check the microphone, and say your answer again.",
    bn: "কোনো কথা শোনা যায়নি। Microphone দেখে উত্তরটা আবার বলুন।",
  },
  offline: {
    en: "Your answer did not get through. It is still here: check your connection and send it again.",
    bn: "উত্তরটা পৌঁছায়নি, তবে এখানেই আছে। Internet দেখে আবার পাঠান।",
  },
  signed_out: {
    en: "You have been signed out. Sign in again in a new tab, come back here, and send your answer again.",
    bn: "আপনি sign out হয়ে গেছেন। নতুন tab-এ sign in করে এখানে ফিরে আসুন, তারপর উত্তরটা আবার পাঠান।",
  },
  no_key: {
    en: "No AI service that can listen is set up. Write your answers instead, or add a free Gemini key as the README says.",
    bn: "শুনতে পারে এমন কোনো AI service বসানো নেই। উত্তর লিখে দিন, বা README দেখে একটা free Gemini key বসান।",
  },
  busy: {
    en: "The free AI services are busy, or used up for today. Your answer is still here: send it again in a minute.",
    bn: "Free AI service-গুলো এখন ব্যস্ত, বা আজকের সীমা শেষ। আপনার উত্তর এখানেই আছে, এক মিনিট পর আবার পাঠান।",
  },
  refused: {
    en: "The AI services refused the request, usually because a key is wrong. Open “AI and changes” and press “Test the keys”.",
    bn: "AI service-গুলো অনুরোধ মানেনি, সাধারণত key ভুল হলে এমন হয়। “AI ও পরিবর্তন” খুলে “Key-গুলো পরীক্ষা করুন” চাপুন।",
  },
  broken: {
    en: "The AI sent something that could not be used. Send your answer again.",
    bn: "AI যা পাঠিয়েছে তা ব্যবহার করা যায়নি। উত্তরটা আবার পাঠান।",
  },
};

const GOODBYE = "Thank you. That is the end of our talk.";

export function Partner({
  id,
  lang,
  wanted,
  first,
  done,
}: {
  id: number;
  lang: Lang;
  wanted: number;
  first: TalkTurn[];
  done: number;
}) {
  const router = useRouter();
  const recorder = useRecorder();
  const { say, hush } = useSpeech();
  const [turns, setTurns] = useState(first);
  const [at, setAt] = useState(done);
  const [phase, setPhase] = useState<Phase>("ready");
  const [trouble, setTrouble] = useState<Trouble | null>(null);
  const [typing, setTyping] = useState(false);
  const [noMicrophone, setNoMicrophone] = useState(false);
  const [listenOnly, setListenOnly] = useState(false);
  const [shown, setShown] = useState(false);
  const [unheard, setUnheard] = useState(false);
  const [text, setText] = useState("");
  const [spent, setSpent] = useState(0);
  /** An answer that has not reached the server yet. */
  const held = useRef<Take | string | null>(null);
  const began = useRef(0);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const turn = turns[at];

  async function ask(one: TalkTurn, byHand = typing) {
    setTrouble(null);
    setShown(false);
    setPhase("asking");
    const heard = await say([one.reply, one.question].filter(Boolean).join(" "));
    if (!alive.current) return;
    setUnheard(!heard);
    if (byHand) return setPhase("writing");
    recorder.start();
    began.current = Date.now();
    setSpent(0);
    setPhase("answering");
  }

  async function begin(byHand: boolean) {
    let typed = byHand;
    if (!byHand && !(await recorder.open())) {
      setNoMicrophone(true);
      typed = true;
    }
    setTyping(typed);
    if (turn) await ask(turn, typed);
  }

  async function send(answer: Take | string) {
    held.current = answer;
    setTrouble(null);
    setPhase("sending");
    let step: Step;
    try {
      const response = await fetch(`/api/talks/${id}/answer?no=${at + 1}`, {
        method: "POST",
        headers:
          typeof answer === "string"
            ? { "content-type": "application/json" }
            : {
                "content-type": answer.blob.type || "audio/webm",
                "x-seconds": answer.seconds.toFixed(1),
                "x-pauses": String(answer.pauses),
              },
        body: typeof answer === "string" ? JSON.stringify({ text: answer }) : answer.blob,
      });
      if (!alive.current) return;
      if (response.status === 401) return stuck("signed_out");
      if (!response.ok && response.status !== 404) return stuck("offline");
      step = (await response.json()) as Step;
    } catch {
      if (alive.current) stuck("offline");
      return;
    }
    if (!alive.current) return;
    if (step.state === "silent") return stuck("silent");
    if (step.state === "failed") return stuck(step.reason);
    held.current = null;
    setText("");
    if (step.state === "next") {
      setTurns(step.turns);
      setAt(step.answered);
      await ask(step.turns[step.answered]!);
      return;
    }
    recorder.close();
    setPhase("over");
    if (step.state === "over") await say(`${step.reply} ${GOODBYE}`.trim());
    // The server now has the finished talk, and shows it.
    if (alive.current) router.refresh();
  }

  function stuck(why: Trouble) {
    setTrouble(why);
    setPhase("trouble");
  }

  async function stop() {
    if (phase !== "answering") return;
    setPhase("sending");
    const take = await recorder.stop();
    if (!alive.current) return;
    if (!take || take.seconds < 1) return stuck("silent");
    await send(take);
  }

  async function askAgain() {
    if (phase === "answering") await recorder.stop();
    if (turn) await ask(turn);
  }

  const onTime = useRef<() => void>(() => undefined);
  useEffect(() => {
    onTime.current = () => void stop();
  });
  useEffect(() => {
    if (phase !== "answering") return;
    const timer = window.setInterval(() => {
      const seconds = (Date.now() - began.current) / 1000;
      setSpent(seconds);
      if (seconds >= MOST_SECONDS) {
        window.clearInterval(timer);
        onTime.current();
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [phase]);

  const endForm = (
    <form action={stopTalk} onSubmit={hush}>
      <input type="hidden" name="id" value={id} />
      <SubmitButton className="link py-2">
        {at === 0
          ? pick(lang, { en: "Leave this talk", bn: "এই কথোপকথন বাদ দিন" })
          : pick(lang, { en: "End here and get feedback", bn: "এখানে শেষ করে feedback নিন" })}
      </SubmitButton>
    </form>
  );

  if (phase === "ready") {
    return (
      <div className="grid justify-items-start gap-5">
        <ul className="grid max-w-prose list-disc gap-2 pl-5">
          <li>
            {pick(lang, {
              en: "The voice asks, and when it stops, your answer is recorded. Press the button when you have finished.",
              bn: "কণ্ঠ প্রশ্ন করবে, থামলেই আপনার উত্তর record হবে। বলা শেষ হলে বোতাম চাপুন।",
            })}
          </li>
          <li>
            {pick(lang, {
              en: "The next question comes from what you said, after a few seconds.",
              bn: "আপনি যা বলেছেন, কয়েক সেকেন্ড পর তার থেকেই পরের প্রশ্ন আসবে।",
            })}
          </li>
          <li>
            {pick(lang, {
              en: "Nobody corrects you while you talk. The corrections come at the end.",
              bn: "কথার মাঝে কেউ ভুল ধরবে না। সংশোধন আসবে শেষে।",
            })}
          </li>
          <li>
            {pick(lang, {
              en: "Each recording is sent to the AI service you set up, and is not kept. Only the words stay.",
              bn: "প্রতিটা recording আপনার বসানো AI service-এ যায়, কোথাও রাখা হয় না। শুধু লেখাটা থাকে।",
            })}
          </li>
        </ul>
        {at > 0 && (
          <p className="font-semibold">
            {pick(lang, {
              en: `${at} of ${wanted} answers are saved. You go on with the next question.`,
              bn: `${num("bn", wanted)}টার মধ্যে ${num("bn", at)}টা উত্তর save আছে। পরের প্রশ্ন থেকে চলবে।`,
            })}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-4">
          <button type="button" className="button button-main" onClick={() => void begin(false)}>
            {at > 0 ? pick(lang, { en: "Go on", bn: "চালিয়ে যান" }) : pick(lang, { en: "Start talking", bn: "কথা শুরু করুন" })}
          </button>
          <button type="button" className="button button-plain" onClick={() => void begin(true)}>
            {pick(lang, { en: "Write the answers instead", bn: "বলার বদলে লিখে উত্তর দেব" })}
          </button>
        </div>
        {endForm}
      </div>
    );
  }

  const readable = !listenOnly || shown || unheard || typing;

  return (
    <div className="grid gap-8">
      <p className="text-soft">
        {pick(lang, {
          en: `Question ${Math.min(at + 1, wanted)} of ${wanted}`,
          bn: `${num("bn", wanted)}টার ${num("bn", Math.min(at + 1, wanted))} নম্বর প্রশ্ন`,
        })}
      </p>

      {turn && phase !== "over" && (
        <section className="min-h-32">
          {readable ? (
            <>
              {turn.reply && (
                <p lang="en" className="text-lg text-soft">
                  {turn.reply}
                </p>
              )}
              <h2 lang="en" className="text-2xl font-semibold text-balance sm:text-3xl">
                {turn.question}
              </h2>
              {lang !== "en" && (
                <p lang="bn" className="mt-2 text-soft">
                  {turn.questionBn}
                </p>
              )}
            </>
          ) : (
            <button type="button" className="link py-2" onClick={() => setShown(true)}>
              {pick(lang, { en: "Show the question", bn: "প্রশ্নটা দেখান" })}
            </button>
          )}
        </section>
      )}

      <div className="grid justify-items-start gap-4">
        <p role="status" className="text-xl font-semibold">
          {phase === "asking" && pick(lang, { en: "Listen", bn: "শুনুন" })}
          {phase === "answering" && pick(lang, { en: "Speak now", bn: "এবার বলুন" })}
          {phase === "writing" && pick(lang, { en: "Write your answer as you would say it", bn: "যেভাবে বলতেন, সেভাবে উত্তর লিখুন" })}
          {phase === "sending" && pick(lang, { en: "The examiner is thinking", bn: "Examiner ভাবছেন" })}
          {phase === "over" && pick(lang, { en: "That was the last question", bn: "এটাই শেষ প্রশ্ন ছিল" })}
        </p>

        {phase === "answering" && (
          <>
            <div className="flex items-center gap-5">
              <p className={`text-4xl font-bold tabular-nums ${spent > MOST_SECONDS - 15 ? "text-brick" : ""}`}>{clock(spent)}</p>
              <MicLevel value={recorder.level} lang={lang} />
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button type="button" className="button button-main" onClick={() => void stop()}>
                {pick(lang, { en: "I have finished", bn: "আমার বলা শেষ" })}
              </button>
              <button type="button" className="button button-plain" onClick={() => void askAgain()}>
                {pick(lang, { en: "Ask me again", bn: "প্রশ্নটা আবার করুন" })}
              </button>
            </div>
          </>
        )}

        {phase === "writing" && (
          <form
            className="grid w-full gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              if (text.trim()) void send(text.trim());
            }}
          >
            {noMicrophone && (
              <p className="max-w-prose text-soft">
                {pick(lang, {
                  en: "The browser gave no microphone, so you can write here. To speak, press the lock beside the address, allow the microphone, and load the page again.",
                  bn: "Browser microphone দেয়নি, তাই এখানে লিখতে পারেন। বলতে চাইলে ঠিকানার পাশের তালায় চাপুন, microphone-এর অনুমতি দিন, তারপর page আবার খুলুন।",
                })}
              </p>
            )}
            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={5}
              maxLength={4000}
              lang="en"
              spellCheck={false}
              autoFocus
              aria-label={pick(lang, { en: "Your answer", bn: "আপনার উত্তর" })}
              className="field min-h-32 leading-relaxed"
            />
            <div>
              <button type="submit" disabled={!text.trim()} className="button button-main">
                {pick(lang, { en: "Send", bn: "পাঠান" })}
              </button>
            </div>
          </form>
        )}

        {phase === "trouble" && trouble && (
          <div role="alert" className="grid gap-4">
            <p className="max-w-prose font-semibold text-brick">{pick(lang, TROUBLE[trouble])}</p>
            <div className="flex flex-wrap items-center gap-4">
              {trouble !== "silent" && (
                <button type="button" className="button button-main" onClick={() => held.current !== null && void send(held.current)}>
                  {pick(lang, { en: "Send it again", bn: "আবার পাঠান" })}
                </button>
              )}
              <button
                type="button"
                className={`button ${trouble === "silent" ? "button-main" : "button-plain"}`}
                onClick={() => void askAgain()}
              >
                {pick(lang, { en: "Answer again", bn: "আবার উত্তর দিন" })}
              </button>
              {!typing && (
                <button
                  type="button"
                  className="button button-plain"
                  onClick={() => {
                    recorder.close();
                    setTyping(true);
                    setTrouble(null);
                    setPhase("writing");
                  }}
                >
                  {pick(lang, { en: "Write it instead", bn: "লিখে দিই" })}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {phase !== "over" && (
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line pt-4">
          {!typing && (
            <label className="flex min-h-11 items-center gap-3">
              <input
                type="checkbox"
                checked={listenOnly}
                onChange={(event) => setListenOnly(event.target.checked)}
                className="size-5 accent-petrol"
              />
              {pick(lang, { en: "Only listen, as in the exam", bn: "পরীক্ষার মতো শুধু শুনব" })}
            </label>
          )}
          {endForm}
        </div>
      )}
    </div>
  );
}
