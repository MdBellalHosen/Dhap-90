"use client";

import { useEffect, useRef, useState, useTransition } from "react";

import { Bi } from "@/components/bi";
import { clock } from "@/features/tests/timing";
import { type Lang, num, pick } from "@/lib/i18n";

import { finishTask, saveText } from "./actions";
import type { Task } from "./types";

/** Writing or speaking at the end of a lesson. The learner checks it against a list and a model. */
export function YourTurn({
  lang,
  lessonId,
  task,
  saved,
  onDone,
}: {
  lang: Lang;
  lessonId: string;
  task: Task;
  saved: string;
  onDone: () => void;
}) {
  const [text, setText] = useState(saved);
  const [spoken, setSpoken] = useState(false);
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const enough = task.mode === "speak" ? spoken : words >= (task.words ?? 1);

  function finish() {
    startTransition(async () => {
      try {
        if (task.mode === "write") await saveText(lessonId, text);
        await finishTask(lessonId);
        onDone();
      } catch {
        setFailed(true);
      }
    });
  }

  return (
    <div className="grid max-w-2xl gap-6">
      <p className="text-xl font-semibold">
        <Bi lang={lang} text={task.prompt} />
      </p>

      {task.mode === "write" ? (
        <WritingBox lang={lang} lessonId={lessonId} text={text} onText={setText} words={words} fewest={task.words ?? 1} />
      ) : (
        <SpeakingBox lang={lang} prepare={task.prepare ?? 30} speak={task.speak ?? 60} onSpoken={() => setSpoken(true)} />
      )}

      <section>
        <h3 className="text-xl font-bold">{pick(lang, { en: "Check it yourself", bn: "নিজে মিলিয়ে দেখুন" })}</h3>
        <ul className="mt-2 grid gap-1">
          {task.checklist.map((item) => (
            <li key={item.en}>
              <label className="flex min-h-11 items-start gap-3 py-1">
                <input type="checkbox" className="mt-1 size-5 shrink-0 accent-petrol" />
                <span>
                  <Bi lang={lang} text={item} />
                </span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <details className="rounded-xl border border-line bg-sheet p-5">
        <summary className="link">
          {pick(lang, { en: "Show a model answer", bn: "নমুনা উত্তর দেখুন" })}
        </summary>
        <p lang="en" className="reading mt-3">
          {task.model}
        </p>
        {lang !== "en" && (
          <p lang="bn" className="mt-2 text-soft">
            {task.modelBn}
          </p>
        )}
      </details>

      <div>
        {!enough && (
          <p className="mb-3 text-soft">
            {task.mode === "write"
              ? pick(lang, {
                  en: `Write at least ${task.words} words. Try it before you open the model answer.`,
                  bn: `কমপক্ষে ${num("bn", task.words ?? 1)}টা শব্দ লিখুন। নমুনা দেখার আগে নিজে চেষ্টা করুন।`,
                })
              : pick(lang, { en: "Speak first, then finish the lesson.", bn: "আগে বলুন, তারপর lesson শেষ করুন।" })}
          </p>
        )}
        <button type="button" disabled={!enough || pending} aria-busy={pending} onClick={finish} className="button button-main">
          {task.mode === "write"
            ? pick(lang, { en: "Save and finish", bn: "Save করে শেষ করুন" })
            : pick(lang, { en: "Finish", bn: "শেষ করুন" })}
        </button>
        {failed && (
          <p role="alert" className="mt-3 font-semibold text-brick">
            {pick(lang, {
              en: "It was not saved. Check your connection and press the button again.",
              bn: "Save হয়নি। Internet দেখে বোতামটা আবার চাপুন।",
            })}
          </p>
        )}
      </div>
    </div>
  );
}

const draftKey = (id: string) => `dhap-draft-${id}`;

function WritingBox({
  lang,
  lessonId,
  text,
  onText,
  words,
  fewest,
}: {
  lang: Lang;
  lessonId: string;
  text: string;
  onText: (text: string) => void;
  words: number;
  fewest: number;
}) {
  // A draft that was never saved comes back after a refresh.
  const first = useRef(text);
  useEffect(() => {
    try {
      const draft = localStorage.getItem(draftKey(lessonId));
      if (draft && !first.current) onText(draft);
    } catch {}
  }, [lessonId, onText]);

  return (
    <div>
      <textarea
        value={text}
        onChange={(event) => {
          onText(event.target.value);
          try {
            localStorage.setItem(draftKey(lessonId), event.target.value);
          } catch {}
        }}
        rows={10}
        maxLength={10_000}
        lang="en"
        // The exam has no spelling help either.
        spellCheck={false}
        autoCorrect="off"
        aria-label={pick(lang, { en: "Your text", bn: "আপনার লেখা" })}
        className="field min-h-56 leading-relaxed"
      />
      <p className="mt-1 tabular-nums">
        {pick(lang, {
          en: `${words} of at least ${fewest} words`,
          bn: `${num("bn", words)}টা শব্দ, লাগবে কমপক্ষে ${num("bn", fewest)}টা`,
        })}
      </p>
    </div>
  );
}

type Phase = "ready" | "preparing" | "speaking" | "done";

/** Time to think, then time to talk. The recording stays in this browser tab. */
function SpeakingBox({
  lang,
  prepare,
  speak,
  onSpoken,
}: {
  lang: Lang;
  prepare: number;
  speak: number;
  onSpoken: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("ready");
  const [left, setLeft] = useState(0);
  const [recording, setRecording] = useState<string | null>(null);
  const [silent, setSilent] = useState(false);
  const recorder = useRef<MediaRecorder | null>(null);
  const ends = useRef(0);

  useEffect(
    () => () => {
      recorder.current?.stream.getTracks().forEach((track) => track.stop());
    },
    [],
  );
  useEffect(
    () => () => {
      if (recording) URL.revokeObjectURL(recording);
    },
    [recording],
  );

  async function talk() {
    setRecording(null);
    setSilent(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const pieces: Blob[] = [];
      const machine = new MediaRecorder(stream);
      machine.ondataavailable = (event) => pieces.push(event.data);
      machine.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        setRecording(URL.createObjectURL(new Blob(pieces, { type: machine.mimeType })));
      };
      machine.start();
      recorder.current = machine;
    } catch {
      // No microphone, or no permission: speaking aloud with the clock still helps.
      recorder.current = null;
      setSilent(true);
    }
    ends.current = Date.now() + speak * 1000;
    setLeft(speak);
    setPhase("speaking");
  }

  function stop() {
    if (recorder.current?.state === "recording") recorder.current.stop();
    setPhase("done");
    onSpoken();
  }

  const onTime = useRef<() => void>(() => undefined);
  useEffect(() => {
    onTime.current = () => (phase === "preparing" ? void talk() : stop());
  });
  useEffect(() => {
    if (phase !== "preparing" && phase !== "speaking") return;
    const timer = window.setInterval(() => {
      const rest = (ends.current - Date.now()) / 1000;
      setLeft(rest);
      if (rest <= 0) {
        window.clearInterval(timer);
        onTime.current();
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [phase]);

  return (
    <div className="rounded-xl border border-line bg-sheet p-5">
      {phase === "ready" && (
        <div className="grid justify-items-start gap-3">
          <p>
            {pick(lang, {
              en: `You have ${prepare} seconds to think and up to ${speak} seconds to speak. The recording stays on this device and is not sent anywhere.`,
              bn: `ভাবার জন্য ${num("bn", prepare)} সেকেন্ড, বলার জন্য ${num("bn", speak)} সেকেন্ড পর্যন্ত। Recording এই device-এই থাকে, কোথাও পাঠানো হয় না।`,
            })}
          </p>
          <button
            type="button"
            className="button button-main"
            onClick={() => {
              ends.current = Date.now() + prepare * 1000;
              setLeft(prepare);
              setPhase("preparing");
            }}
          >
            {pick(lang, { en: "Start", bn: "শুরু করুন" })}
          </button>
        </div>
      )}
      {(phase === "preparing" || phase === "speaking") && (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <p role="status" className="text-xl font-semibold">
            {phase === "preparing"
              ? pick(lang, { en: "Think", bn: "ভাবুন" })
              : pick(lang, { en: "Speak now", bn: "এবার বলুন" })}
          </p>
          <p className="text-3xl font-bold tabular-nums">{clock(left)}</p>
          {phase === "preparing" ? (
            <button type="button" className="button button-plain" onClick={() => void talk()}>
              {pick(lang, { en: "I am ready to speak", bn: "আমি বলতে তৈরি" })}
            </button>
          ) : (
            <button type="button" className="button button-main" onClick={stop}>
              {pick(lang, { en: "Stop", bn: "থামুন" })}
            </button>
          )}
        </div>
      )}
      {phase === "done" && (
        <div className="grid justify-items-start gap-3">
          <p className="font-semibold">
            {recording
              ? pick(lang, { en: "Listen to yourself once.", bn: "নিজের কথা একবার শুনুন।" })
              : pick(lang, { en: "Well done for speaking aloud.", bn: "জোরে বলেছেন, ভালো করেছেন।" })}
          </p>
          {recording && <audio controls src={recording} className="w-full max-w-md" />}
          <button type="button" className="button button-plain" onClick={() => void talk()}>
            {pick(lang, { en: "Speak again", bn: "আবার বলুন" })}
          </button>
        </div>
      )}
      {silent && (
        <p className="mt-3 text-soft">
          {pick(lang, {
            en: "The microphone is not available, so nothing is recorded. To record, allow the microphone for this site.",
            bn: "Microphone পাওয়া যায়নি, তাই record হচ্ছে না। Record করতে এই site-কে microphone-এর অনুমতি দিন।",
          })}
        </p>
      )}
    </div>
  );
}
