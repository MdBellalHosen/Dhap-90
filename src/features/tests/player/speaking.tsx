"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { useRecorder } from "@/components/use-recorder";
import type { Clip } from "@/features/lessons/types";
import { PREPARE, type Step } from "@/features/prompts/steps";
import { type Lang, num, pick } from "@/lib/i18n";

import type { ReceivedState } from "../api";
import { clock as show } from "../timing";
import type { Mode } from "../types";
import { ExitMenu } from "./chrome";
import { Opening } from "./opening";
import { useUploads } from "./uploads";
import { useSitting } from "./use-sitting";

/** What the examiner says between the questions. */
export type ExaminerLines = { audio: string; clips: Record<"hello" | "card" | "begin" | "thanks" | "more" | "end", Clip> };

type Props = {
  id: number;
  lang: Lang;
  mode: Mode;
  title: string;
  steps: Step[];
  /** Answers that arrived before the page was closed. */
  done: number[];
  examiner: ExaminerLines;
};

export function SpeakingPlayer(props: Props) {
  return (
    <Opening id={props.id} lang={props.lang}>
      {(first) => <Sitting {...props} first={first} />}
    </Opening>
  );
}

/** One player for the whole interview: a browser only allows sound in the one that was started by a press. */
function useVoice() {
  const element = useRef<HTMLAudioElement | null>(null);
  useEffect(() => () => element.current?.pause(), []);

  /** Resolves when the words are over, or at once when they cannot be played. */
  const say = useCallback(async (audio: string, [from, to]: Clip): Promise<boolean> => {
    const player = (element.current ??= new Audio());
    const url = `/audio/${audio}.mp3`;
    try {
      if (!player.src.endsWith(url)) {
        player.src = url;
        await new Promise<void>((resolve, reject) => {
          player.onloadedmetadata = () => resolve();
          player.onerror = () => reject(new Error("audio"));
          player.load();
        });
      }
      player.currentTime = from;
      await player.play();
      await new Promise<void>((resolve) => {
        const end = () => {
          window.clearInterval(timer);
          player.pause();
          resolve();
        };
        const timer = window.setInterval(() => (player.currentTime >= to + 0.05 || player.paused) && end(), 50);
      });
      return true;
    } catch {
      return false;
    }
  }, []);
  return say;
}

type Phase = "ready" | "asking" | "preparing" | "answering" | "finishing";

function Sitting({ id, lang, mode, title, steps, done, examiner, first }: Props & { first: ReceivedState }) {
  const router = useRouter();
  const ui: Lang = mode === "test" ? "en" : lang;
  const onDone = useCallback(() => router.replace(`/attempts/${id}/result`), [router, id]);
  const sitting = useSitting(id, first, onDone);
  const recorder = useRecorder();
  const uploads = useUploads(id);
  const say = useVoice();

  const firstOpen = steps.findIndex((step) => !done.includes(step.no));
  const [at, setAt] = useState(firstOpen < 0 ? steps.length : firstOpen);
  const [phase, setPhase] = useState<Phase>("ready");
  const [problem, setProblem] = useState<"no" | "microphone" | "connection">("no");
  const [shown, setShown] = useState(mode === "practice");
  const [unheard, setUnheard] = useState(false);
  const [left, setLeft] = useState(0);
  const [notes, setNotes] = useState("");
  const ends = useRef(0);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const step = steps[at];
  const total = steps.length;

  function countdown(seconds: number, next: Phase) {
    ends.current = Date.now() + seconds * 1000;
    setLeft(seconds);
    setPhase(next);
  }

  function answer(one: Step) {
    recorder.start();
    countdown(one.most, "answering");
  }

  async function ask(index: number) {
    const one = steps[index];
    const before = steps[index - 1];
    setAt(index);
    setShown(mode === "practice");
    setPhase("asking");
    if (!one) {
      await say(examiner.audio, examiner.clips.end);
      if (alive.current) setPhase("finishing");
      return;
    }
    const line = (name: keyof ExaminerLines["clips"]) => say(examiner.audio, examiner.clips[name]);
    if (index === 0 && one.part === 1) await line("hello");
    if (one.part === 2) await line("card");
    if (one.part === 3 && before?.part === 2) await line("more");
    if (!alive.current) return;
    if (one.kind === "talk") {
      setShown(true);
      countdown(PREPARE, "preparing");
      return;
    }
    const heard = one.audio && one.clip ? await say(one.audio, one.clip) : false;
    if (!alive.current) return;
    setUnheard(!heard);
    answer(one);
  }

  async function begin() {
    setProblem("no");
    if (!(await recorder.open())) return setProblem("microphone");
    if (sitting.clock.startedAt === null && !(await sitting.begin())) return setProblem("connection");
    await ask(at);
  }

  async function talk() {
    if (!step) return;
    setPhase("asking");
    await say(examiner.audio, examiner.clips.begin);
    if (alive.current) answer(step);
  }

  async function stop() {
    if (!step || phase !== "answering") return;
    setPhase("asking");
    const take = await recorder.stop();
    if (take) uploads.add(step.no, take);
    if (step.kind === "talk") await say(examiner.audio, examiner.clips.thanks);
    if (alive.current) await ask(at + 1);
  }

  const onTime = useRef<() => void>(() => undefined);
  useEffect(() => {
    onTime.current = () => (phase === "preparing" ? void talk() : void stop());
  });
  useEffect(() => {
    if (phase !== "preparing" && phase !== "answering") return;
    const timer = window.setInterval(() => {
      const rest = (ends.current - Date.now()) / 1000;
      setLeft(rest);
      if (rest <= 0) {
        window.clearInterval(timer);
        onTime.current();
      }
    }, 200);
    return () => window.clearInterval(timer);
  }, [phase]);

  // Everything has to be on the server before the test is handed in.
  const { handIn } = sitting;
  const { close } = recorder;
  useEffect(() => {
    if (phase !== "finishing" || uploads.left > 0) return;
    close();
    handIn();
  }, [phase, uploads.left, close, handIn]);

  if (phase === "ready") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="text-4xl font-bold">Speaking, {title}</h1>
        <p className="mt-3 text-xl">{aboutTime(steps, ui)}</p>
        <ul className="mt-5 grid max-w-prose list-disc gap-2 pl-5">
          <li>
            {pick(ui, {
              en: "The examiner asks each question once. Your answer is recorded when the voice stops.",
              bn: "Examiner প্রতিটা প্রশ্ন একবার করবেন। কণ্ঠ থামলেই আপনার উত্তর record শুরু হবে।",
            })}
          </li>
          {steps.some((one) => one.kind === "talk") && (
            <li>
              {pick(ui, {
                en: "In Part 2 you get a card, one minute to make notes, and up to two minutes to talk.",
                bn: "Part 2-এ একটা card পাবেন, note নেওয়ার জন্য এক মিনিট, আর বলার জন্য দুই মিনিট পর্যন্ত।",
              })}
            </li>
          )}
          <li>
            {pick(ui, {
              en: "Press the button when you have finished an answer. Find a quiet room, and use earphones if you have them.",
              bn: "উত্তর শেষ হলে বোতাম চাপুন। চুপচাপ ঘরে বসুন, earphone থাকলে ব্যবহার করুন।",
            })}
          </li>
          <li>
            {pick(ui, {
              en: "Your recordings are kept in your own database. To be scored, they are sent to the AI service you set up.",
              bn: "Recording আপনার নিজের database-এ থাকে। Score করতে সেগুলো আপনার বসানো AI service-এ পাঠানো হয়।",
            })}
          </li>
        </ul>
        {at > 0 && (
          <p className="mt-5 font-semibold">
            {at < total
              ? pick(ui, {
                  en: `${at} of ${total} answers are saved. You go on with the next one.`,
                  bn: `${num("bn", total)}টার মধ্যে ${num("bn", at)}টা উত্তর save আছে। পরেরটা থেকে শুরু হবে।`,
                })
              : pick(ui, { en: "All your answers are saved. Hand the test in.", bn: "সব উত্তর save আছে। এবার জমা দিন।" })}
          </p>
        )}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            className="button button-main"
            onClick={() => (at < total ? void begin() : setPhase("finishing"))}
          >
            {at < total
              ? pick(ui, { en: "Start Speaking", bn: "Speaking শুরু করুন" })
              : pick(ui, { en: "Hand it in", bn: "জমা দিন" })}
          </button>
          <Link href="/speaking" className="button button-plain">
            {pick(ui, { en: "Not now", bn: "এখন না" })}
          </Link>
        </div>
        <p role="alert" className="mt-4 max-w-prose font-semibold text-brick">
          {problem === "microphone" &&
            pick(ui, {
              en: "The browser gave no microphone. Press the lock or the camera sign beside the address, allow the microphone, and press Start again.",
              bn: "Browser microphone দেয়নি। ঠিকানার পাশের তালা বা camera চিহ্নে চাপুন, microphone-এর অনুমতি দিন, তারপর আবার শুরু করুন।",
            })}
          {problem === "connection" &&
            pick(ui, {
              en: "The test did not start. Check your connection and press Start again.",
              bn: "Test শুরু হয়নি। Internet দেখে আবার চাপুন।",
            })}
        </p>
      </div>
    );
  }

  const trouble = uploads.failing === "offline" || uploads.failing === "signed_out" || sitting.handing === "waiting";

  return (
    <div className="flex min-h-dvh flex-col" lang="en">
      <header className="flex items-center gap-3 border-b border-line bg-sheet px-3 py-2 sm:gap-5 sm:px-5">
        <h1 className="min-w-0 grow truncate">
          <span className="font-bold">Speaking</span> {step && `Part ${step.part}`}
        </h1>
        {step && (
          <p className="shrink-0 text-soft">
            {pick(ui, { en: `${step.no} of ${total}`, bn: `${num("bn", total)}-এর ${num("bn", step.no)}` })}
          </p>
        )}
        <ExitMenu ui={ui} timed={false} />
      </header>
      {trouble && (
        <p role="status" className="border-b border-line bg-petrol-wash px-5 py-2">
          {uploads.failing === "signed_out" || sitting.handing === "signed_out"
            ? pick(ui, {
                en: "You have been signed out. Sign in again in a new tab and keep this page open: your answers will be sent.",
                bn: "আপনি sign out হয়ে গেছেন। নতুন tab-এ sign in করুন আর এই page খোলা রাখুন, উত্তর পাঠানো হবে।",
              })
            : pick(ui, {
                en: "No connection. Go on, and keep this page open: your answers are sent when it is back.",
                bn: "Internet নেই। চালিয়ে যান আর এই page খোলা রাখুন, সংযোগ ফিরলে উত্তর পাঠানো হবে।",
              })}
        </p>
      )}

      <main className="mx-auto flex w-full max-w-2xl grow flex-col justify-center gap-8 px-4 py-8">
        {step?.kind === "talk" ? (
          <section className="rounded-lg border-2 border-ink bg-sheet p-5 text-lg">
            <h2 className="font-bold">{step.text}</h2>
            <p className="mt-3">You should say:</p>
            <ul className="mt-1 list-disc pl-8">
              {step.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {ui !== "en" && (
              <p lang="bn" className="mt-3 text-base text-soft">
                {step.textBn}
              </p>
            )}
          </section>
        ) : step ? (
          <section className="min-h-28 text-center">
            {shown || unheard ? (
              <h2 className="text-2xl font-semibold text-balance">{step.text}</h2>
            ) : (
              <button type="button" className="link" onClick={() => setShown(true)}>
                {pick(ui, { en: "Show the question", bn: "প্রশ্নটা দেখান" })}
              </button>
            )}
            {ui !== "en" && shown && (
              <p lang="bn" className="mt-2 text-soft">
                {step.textBn}
              </p>
            )}
          </section>
        ) : null}

        {phase === "preparing" && (
          <label className="grid gap-1">
            <span className="font-semibold">{pick(ui, { en: "Your notes", bn: "আপনার note" })}</span>
            <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={4} spellCheck={false} className="field" />
          </label>
        )}
        {phase === "answering" && step?.kind === "talk" && notes && (
          <p className="rounded-lg bg-petrol-wash p-4 whitespace-pre-wrap">{notes}</p>
        )}

        <div className="grid justify-items-center gap-4">
          <p role="status" className="text-xl font-semibold">
            {phase === "asking" && pick(ui, { en: "Listen", bn: "শুনুন" })}
            {phase === "preparing" && pick(ui, { en: "Prepare your talk", bn: "বলার প্রস্তুতি নিন" })}
            {phase === "answering" && pick(ui, { en: "Speak now", bn: "এবার বলুন" })}
            {phase === "finishing" &&
              (uploads.left > 0
                ? pick(ui, { en: "Sending your last answers", bn: "শেষ উত্তরগুলো পাঠানো হচ্ছে" })
                : pick(ui, { en: "Handing in", bn: "জমা দেওয়া হচ্ছে" }))}
          </p>
          {(phase === "preparing" || phase === "answering") && (
            <p className={`text-4xl font-bold tabular-nums ${phase === "answering" && left <= 10 ? "text-brick" : ""}`}>{show(left)}</p>
          )}
          {phase === "answering" && <Level value={recorder.level} ui={ui} />}
          {phase === "preparing" && (
            <button type="button" className="button button-main" onClick={() => void talk()}>
              {pick(ui, { en: "I am ready to speak", bn: "আমি বলতে তৈরি" })}
            </button>
          )}
          {phase === "answering" && (
            <button type="button" className="button button-main" onClick={() => void stop()}>
              {pick(ui, { en: "I have finished", bn: "আমার বলা শেষ" })}
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

/** Shows that the microphone hears something. */
function Level({ value, ui }: { value: number; ui: Lang }) {
  return (
    <div
      role="img"
      aria-label={pick(ui, { en: "Microphone is on", bn: "Microphone চালু" })}
      className="flex h-8 items-center gap-1"
    >
      {[0.35, 0.6, 0.85, 1, 0.85, 0.6, 0.35].map((share, i) => (
        <span key={i} className="w-1.5 rounded-full bg-petrol" style={{ height: `${Math.max(12, Math.min(1, value * share * 1.6) * 100)}%` }} />
      ))}
    </div>
  );
}

function aboutTime(steps: Step[], ui: Lang): string {
  const parts = [...new Set(steps.map((step) => step.part))];
  const minutes = { 1: [4, 5], 2: [3, 4], 3: [4, 5] } as const;
  const [low, high] = parts.reduce(([a, b], part) => [a + minutes[part][0], b + minutes[part][1]], [0, 0]);
  const name = parts.length === 1 ? `Part ${parts[0]}` : `Parts ${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}`;
  const nameBn = parts.map((part) => num("bn", part)).join(", ");
  return pick(ui, { en: `${name}, about ${low} to ${high} minutes`, bn: `Part ${nameBn}, প্রায় ${num("bn", low)} থেকে ${num("bn", high)} মিনিট` });
}
