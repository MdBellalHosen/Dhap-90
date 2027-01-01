"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { Bi } from "@/components/bi";
import { type Lang, pick } from "@/lib/i18n";

import type { AttemptState, ReceivedState } from "../api";
import type { PlayerSection } from "../queries";
import { clock as show, recordingAt } from "../timing";
import type { Mode, Paper } from "../types";
import { Passage } from "./passage";
import { clearLocal } from "./progress";
import { rangeOf, QuestionGroupView } from "./question-group";
import {
  OnceRecording,
  PracticeRecording,
  SoundCheck,
  useRecordings,
  useTimedRecording,
  VolumeSlider,
} from "./recordings";
import { useSitting } from "./use-sitting";

type Props = {
  id: number;
  lang: Lang;
  paper: Paper;
  mode: Mode;
  title: string;
  sections: PlayerSection[];
  /** Seconds on the clock, or null without one. */
  allowed: number | null;
};

const NAMES: Record<PlayerSection["skill"], string> = {
  listening: "Listening",
  reading: "Reading",
  language: "Language",
};

/** Asks the server for the time and the saved answers first, then shows the test. */
export function Player(props: Props) {
  const { id, lang } = props;
  const router = useRouter();
  const [state, setState] = useState<ReceivedState | "failed" | null>(null);
  const [round, setRound] = useState(0);

  useEffect(() => {
    let stopped = false;
    (async () => {
      try {
        const asked = Date.now();
        const response = await fetch(`/api/attempts/${id}`, { cache: "no-store" });
        if (response.status === 401) return router.replace("/login");
        if (!response.ok) throw new Error(String(response.status));
        const next = (await response.json()) as AttemptState;
        if (stopped) return;
        if (next.submitted) {
          clearLocal(id);
          return router.replace(`/attempts/${id}/result`);
        }
        setState({ ...next, received: (asked + Date.now()) / 2 });
      } catch {
        if (!stopped) setState("failed");
      }
    })();
    return () => {
      stopped = true;
    };
  }, [id, round, router]);

  if (state === null) {
    return <p className="p-6">{pick(lang, { en: "Opening the test", bn: "Test খোলা হচ্ছে" })}</p>;
  }
  if (state === "failed") {
    return (
      <div className="p-6">
        <p role="alert" className="mb-4">
          {pick(lang, {
            en: "The test did not open. Your saved answers are safe. Check your connection and try again.",
            bn: "Test খোলেনি। Save করা উত্তর ঠিক আছে। Internet দেখে আবার চেষ্টা করুন।",
          })}
        </p>
        <button
          type="button"
          className="button button-main"
          onClick={() => {
            setState(null);
            setRound((n) => n + 1);
          }}
        >
          {pick(lang, { en: "Try again", bn: "আবার চেষ্টা করুন" })}
        </button>
      </div>
    );
  }
  return <Sitting {...props} first={state} />;
}

const SIZES = [1, 1.15, 1.3];
const SIZE_KEY = "dhap-text-size";

function readSize(): number {
  try {
    const size = Number(localStorage.getItem(SIZE_KEY));
    return SIZES.includes(size) ? size : 1;
  } catch {
    return 1;
  }
}

function Sitting({
  id,
  lang,
  paper,
  mode,
  title,
  sections,
  allowed,
  first,
}: Props & { first: ReceivedState }) {
  const router = useRouter();
  const timed = allowed !== null;
  // No Bangla while a real test is running.
  const ui: Lang = paper === "listening" || paper === "reading" ? (mode === "test" ? "en" : lang) : lang;
  const help = ui === "en" && mode === "test" ? null : lang;

  const onDone = useCallback(() => router.replace(`/attempts/${id}/result`), [router, id]);
  const sitting = useSitting(id, first, onDone);
  const { progress, change, keep, clock, now, handing, handIn } = sitting;
  const running = clock.startedAt !== null;

  const [part, setPart] = useState(0);
  const [current, setCurrent] = useState(sections[0]!.groups[0]!.questions[0]!.number);
  const [pane, setPane] = useState<"passage" | "questions">("passage");
  const [size, setSize] = useState(readSize);
  const [volume, setVolume] = useState(1);
  const [, tick] = useState(0);
  const [starting, setStarting] = useState<"no" | "asking" | "failed">("no");
  const jump = useRef<number | null>(null);
  const body = useRef<HTMLDivElement>(null);

  const section = sections[part]!;
  const numbersOf = (one: PlayerSection) =>
    one.groups.flatMap((group) => group.questions.map((question) => question.number));
  const all = sections.flatMap(numbersOf);
  const open = all.filter((number) => !progress.responses[number]?.trim());

  /* The recording of a real listening test */

  const followsClock = paper === "listening" && mode === "test";
  const files = useMemo(
    () => (followsClock ? sections.map((one) => one.audio!) : []),
    [followsClock, sections],
  );
  const lengths = useMemo(() => sections.map((one) => one.audioSeconds ?? 0), [sections]);
  const { loading, retry } = useRecordings(files);
  const audio = useRef<HTMLAudioElement>(null);
  const practiceAudio = useRef<HTMLAudioElement>(null);
  const elapsed = useCallback(
    () => (clock.startedAt === null ? 0 : (now() - clock.startedAt) / 1000),
    [clock.startedAt, now],
  );
  const left = clock.deadlineAt === null ? null : (clock.deadlineAt - now()) / 1000;
  const ended = left !== null && left <= 0;
  const onPart = useCallback((next: number) => setPart(next), []);
  const recording = useTimedRecording({
    audioRef: audio,
    urls: loading.state === "ready" ? loading.urls : null,
    lengths,
    elapsed,
    running: followsClock && running && !ended && handing === "no",
    onPart,
  });
  useEffect(() => {
    if (audio.current) audio.current.volume = volume;
  }, [volume]);

  /* The clock */

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      tick((n) => n + 1);
      if (document.visibilityState === "visible") {
        const key = String(section.partNo);
        keep(({ partSeconds }) => ({ partSeconds: { ...partSeconds, [key]: (partSeconds[key] ?? 0) + 1 } }));
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, keep, section.partNo]);

  useEffect(() => {
    if (ended) handIn();
  }, [ended, handIn]);

  /* Moving about */

  function goTo(number: number) {
    jump.current = number;
    setCurrent(number);
    setPart(sections.findIndex((one) => numbersOf(one).includes(number)));
    setPane("questions");
    // When nothing else changes, no effect runs: do it here as well.
    requestAnimationFrame(land);
  }

  const land = () => {
    if (jump.current === null) return;
    const target = document.getElementById(`q-${jump.current}`);
    if (!target) return;
    jump.current = null;
    target.scrollIntoView({ block: "center" });
    const field = target.matches("input, select")
      ? target
      : target.querySelector<HTMLElement>("input:checked, input");
    (field as HTMLElement | null)?.focus({ preventScroll: true });
  };
  useEffect(land, [part, pane]);

  useEffect(() => {
    if (jump.current === null)
      body.current?.querySelectorAll("[data-pane]").forEach((element) => element.scrollTo(0, 0));
  }, [part]);

  // Keep the number of the current question in sight on a narrow screen.
  const numbersBar = useRef<HTMLElement>(null);
  useEffect(() => {
    numbersBar.current
      ?.querySelector(".question-button[aria-current]")
      ?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [current, part]);

  async function start() {
    setStarting("asking");
    // Touch the player inside the click, so the browser lets it make sound later.
    const player = audio.current;
    if (player && loading.state === "ready") {
      player.muted = true;
      player.src = loading.urls[0]!;
      await player.play().catch(() => undefined);
      player.pause();
      player.muted = false;
    }
    setStarting((await sitting.begin()) ? "no" : "failed");
  }

  const shell = { fontSize: `${size * 1.0625}rem` };
  const player = followsClock && <audio ref={audio} />;

  if (!running) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8">
        {player}
        <Ready
          paper={paper}
          lang={help}
          ui={ui}
          title={title}
          sections={sections}
          allowed={allowed}
          questions={all.length}
        />
        {followsClock && (
          <section className="mt-6 border-t border-line pt-5">
            <h2 className="mb-3 text-xl font-bold">Sound</h2>
            <SoundCheck volume={volume} onVolume={setVolume} />
          </section>
        )}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            className="button button-main"
            disabled={starting === "asking" || (followsClock && loading.state !== "ready")}
            onClick={start}
          >
            {pick(ui, {
              en: `Start ${paper === "placement" ? "the test" : NAMES[section.skill]}`,
              bn: "Test শুরু করুন",
            })}
          </button>
          <Link href="/tests" className="button button-plain">
            {pick(ui, { en: "Not now", bn: "এখন না" })}
          </Link>
          <div role="status">
            {followsClock &&
              loading.state === "loading" &&
              `Loading the recording: ${loading.done} of ${files.length} parts`}
            {followsClock && loading.state === "failed" && (
              <span className="text-brick">
                The recording did not load.{" "}
                <button type="button" className="underline" onClick={retry}>
                  Load it again
                </button>
              </span>
            )}
            {starting === "failed" && (
              <span className="font-semibold text-brick">
                {pick(ui, {
                  en: "The test did not start. Check your connection and press Start again.",
                  bn: "Test শুরু হয়নি। Internet দেখে আবার চাপুন।",
                })}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  const reading = section.skill === "reading" && section.passage;
  const flagged = progress.flags.includes(current);
  const isPracticeAudio = section.skill === "listening" && mode === "practice";

  return (
    <div className="flex h-dvh flex-col" style={shell} lang="en">
      {player}
      <header className="flex items-center gap-3 border-b border-line bg-sheet px-3 py-2 text-[1.0625rem] sm:gap-5 sm:px-5">
        <h1 className="min-w-0 grow truncate">
          <span className="font-bold">{NAMES[section.skill]}</span>{" "}
          <span className="hidden text-soft sm:inline">{title}</span>
        </h1>
        {left !== null && <TimeLeft seconds={left} ui={ui} />}
        {followsClock && (
          <div className="hidden sm:block">
            <VolumeSlider volume={volume} onVolume={setVolume} />
          </div>
        )}
        <DisplayMenu
          ui={ui}
          size={size}
          onSize={(next) => {
            setSize(next);
            try {
              localStorage.setItem(SIZE_KEY, String(next));
            } catch {}
          }}
        />
        <HelpMenu
          ui={ui}
          timed={timed}
          followsClock={followsClock}
          reading={paper === "reading" || Boolean(reading)}
        />
        <ExitMenu ui={ui} timed={timed} />
      </header>

      {recording.blocked && (
        <div className="flex flex-wrap items-center gap-4 border-b border-line bg-petrol-wash px-5 py-3">
          <p>The browser paused the sound. The clock is still running.</p>
          <button type="button" className="button button-main" onClick={recording.resume}>
            Continue the recording
          </button>
        </div>
      )}
      {followsClock && recordingAt(lengths, elapsed()) === null && !ended && (
        <p role="status" className="border-b border-line bg-petrol-wash px-5 py-2">
          The recording has finished. Use the time left to check your answers.
        </p>
      )}
      {!sitting.online && (
        <p role="status" className="border-b border-line bg-petrol-wash px-5 py-2">
          {pick(ui, {
            en: "No connection. Keep going: your answers are saved on this device.",
            bn: "Internet নেই। চালিয়ে যান, উত্তর এই device-এ save হচ্ছে।",
          })}
        </p>
      )}

      {reading && (
        <div
          role="group"
          aria-label="Show"
          className="grid grid-cols-2 border-b border-line bg-sheet lg:hidden"
        >
          {(["passage", "questions"] as const).map((one) => (
            <button
              key={one}
              type="button"
              aria-pressed={pane === one}
              onClick={() => setPane(one)}
              className="min-h-11 border-b-3 border-transparent aria-pressed:border-petrol aria-pressed:font-semibold"
            >
              {one === "passage" ? "Passage" : rangeOf(numbersOf(section))}
            </button>
          ))}
        </div>
      )}

      <div ref={body} className={`min-h-0 grow ${reading ? "lg:grid lg:grid-cols-2" : ""}`}>
        {reading && (
          <div
            data-pane
            tabIndex={0}
            role="region"
            aria-label="Passage"
            className={`h-full overflow-y-auto bg-sheet px-4 py-6 sm:px-8 lg:border-r lg:border-line ${pane === "passage" ? "" : "hidden lg:block"}`}
          >
            <Passage
              key={section.id}
              section={section.id}
              title={section.title}
              paragraphs={section.passage!}
              highlights={progress.highlights}
              onChange={(highlights) => keep(() => ({ highlights }))}
            />
          </div>
        )}
        <main
          data-pane
          className={`h-full overflow-y-auto px-4 py-6 sm:px-8 ${reading && pane === "passage" ? "hidden lg:block" : ""}`}
        >
          <div className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-8">
            {!reading && (
              <h2 className="text-[1.4em] leading-tight font-bold">
                {sections.length > 1 && `Part ${section.partNo}: `}
                {section.title}
              </h2>
            )}
            {isPracticeAudio && (
              <PracticeRecording
                key={section.id}
                lang={ui}
                audio={section.audio!}
                seconds={section.audioSeconds!}
                audioRef={practiceAudio}
              />
            )}
            {section.skill === "listening" && paper === "placement" && (
              <OnceRecording
                key={section.id}
                lang={ui}
                audio={section.audio!}
                seconds={section.audioSeconds!}
                played={progress.played[section.id] ?? 0}
                onPlayed={(seconds) =>
                  keep(({ played }) => ({
                    played: { ...played, [section.id]: Math.max(played[section.id] ?? 0, seconds) },
                  }))
                }
              />
            )}
            {section.groups.map((group) => (
              <QuestionGroupView
                key={group.id}
                group={group}
                responses={progress.responses}
                lang={help}
                onFocus={setCurrent}
                onAnswer={(answers) => {
                  if (!ended && handing === "no") {
                    change(({ responses }) => ({ responses: { ...responses, ...answers } }));
                  }
                }}
              />
            ))}
            <p className="flex flex-wrap justify-between gap-3">
              {part > 0 ? (
                <button type="button" className="button button-plain" onClick={() => setPart(part - 1)}>
                  {pick(ui, { en: "Previous part", bn: "আগের অংশ" })}
                </button>
              ) : (
                <span />
              )}
              {part < sections.length - 1 && (
                <button type="button" className="button button-plain" onClick={() => setPart(part + 1)}>
                  {pick(ui, { en: "Next part", bn: "পরের অংশ" })}
                </button>
              )}
            </p>
          </div>
        </main>
      </div>

      <footer className="flex items-center gap-2 border-t border-line bg-sheet px-2 py-2 text-base sm:gap-4 sm:px-5">
        <nav ref={numbersBar} aria-label="Questions" className="flex min-w-0 grow gap-4 overflow-x-auto p-1">
          {sections.map((one, i) => {
            const numbers = numbersOf(one);
            const answered = numbers.filter((number) => progress.responses[number]?.trim()).length;
            return (
              <div key={one.id} className="flex shrink-0 items-center gap-1">
                {sections.length > 1 && (
                  <button
                    type="button"
                    aria-current={i === part ? "true" : undefined}
                    onClick={() => setPart(i)}
                    className="min-h-9 rounded px-2 whitespace-nowrap aria-[current=true]:font-bold"
                  >
                    Part {one.partNo}
                    <span className={`ml-2 text-sm font-normal text-soft ${i === part ? "sr-only" : ""}`}>
                      {answered} of {numbers.length}
                    </span>
                  </button>
                )}
                <ol className={i === part ? "flex gap-1" : "hidden"}>
                  {numbers.map((number) => {
                    const isAnswered = Boolean(progress.responses[number]?.trim());
                    const isFlagged = progress.flags.includes(number);
                    return (
                      <li key={number}>
                        <button
                          type="button"
                          onClick={() => goTo(number)}
                          aria-current={number === current ? "true" : undefined}
                          aria-label={`Question ${number}, ${isAnswered ? "answered" : "not answered"}${isFlagged ? ", flagged" : ""}`}
                          className={`question-button ${isAnswered ? "question-answered" : ""} ${isFlagged ? "question-flagged" : ""}`}
                        >
                          {number}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            );
          })}
        </nav>
        <button
          type="button"
          aria-pressed={flagged}
          onClick={() =>
            keep(({ flags }) => ({
              flags: flags.includes(current) ? flags.filter((one) => one !== current) : [...flags, current],
            }))
          }
          className="button button-plain shrink-0 px-3"
        >
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            className={`size-4 stroke-current stroke-2 ${flagged ? "fill-current" : "fill-none"}`}
          >
            <path d="M3 15 V2 H13 L10.5 5.5 L13 9 H3" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
          <span className="hidden sm:inline">
            {flagged ? `Remove flag from ${current}` : `Flag ${current}`}
          </span>
          <span className="sr-only sm:hidden">
            {flagged ? `Remove flag from ${current}` : `Flag ${current}`}
          </span>
        </button>
        <HandIn
          ui={ui}
          open={open}
          mode={mode}
          handing={handing}
          ended={ended}
          onHandIn={handIn}
          onShow={goTo}
        />
      </footer>
    </div>
  );
}

function Ready({
  paper,
  lang,
  ui,
  title,
  sections,
  allowed,
  questions,
}: {
  paper: Paper;
  lang: Lang | null;
  ui: Lang;
  title: string;
  sections: PlayerSection[];
  allowed: number | null;
  questions: number;
}) {
  const minutes = allowed === null ? null : Math.round(allowed / 60);
  const name = paper === "placement" ? title : `${NAMES[sections[0]!.skill]}, ${title}`;
  const points =
    paper === "listening"
      ? [
          "The recording plays once. You cannot pause it or go back.",
          "You can read and answer the questions while you listen.",
          `After the recording you have ${sections.length * 30} seconds to check your answers.`,
          "Spelling counts. Write no more words than the instructions allow.",
        ]
      : paper === "reading"
        ? [
            "Select any words in the passage to highlight them or add a note.",
            "There is no extra time at the end to copy your answers.",
            "A wrong answer costs nothing, so never leave a question empty.",
          ]
        : [];

  return (
    <section>
      <h1 className="text-4xl font-bold">{name}</h1>
      <p className="mt-3 text-xl">
        {pick(ui, {
          en: `${questions} questions${minutes === null ? "" : `, ${minutes} minutes`}`,
          bn: `${questions}টা প্রশ্ন${minutes === null ? "" : `, ${minutes} মিনিট`}`,
        })}
      </p>
      {paper === "placement" && lang ? (
        <p className="mt-4 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "It starts easy and becomes hard. Nobody is expected to know everything. If you do not know an answer, leave it empty: guessing would put you in the wrong place.",
              bn: "শুরুটা সহজ, পরে কঠিন হয়। সব পারতে হবে এমন নয়। উত্তর জানা না থাকলে ফাঁকা রাখুন, আন্দাজ করলে ভুল জায়গা থেকে শুরু হবে।",
            }}
          />
        </p>
      ) : (
        <ul className="mt-5 grid max-w-prose list-disc gap-2 pl-5">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
          <li>The clock keeps running if you close the page. Your answers are kept.</li>
        </ul>
      )}
    </section>
  );
}

const SPOKEN = [600, 300, 60];

function TimeLeft({ seconds, ui }: { seconds: number; ui: Lang }) {
  const late = seconds <= 300;
  // Read out only at 10, 5 and 1 minutes.
  const mark = SPOKEN.find((limit) => seconds <= limit && seconds > limit - 5);
  return (
    <p className={`shrink-0 tabular-nums ${late ? "font-bold text-brick" : ""}`}>
      <span className="text-[1.3em] font-semibold">{show(seconds)}</span>{" "}
      <span>{pick(ui, { en: "left", bn: "বাকি" })}</span>
      <span role="status" className="sr-only">
        {mark ? `${mark / 60} minutes left` : ""}
      </span>
    </p>
  );
}

function Menu({ label, text, children }: { label: string; text: string; children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        // "Aa" says nothing when it is read out.
        aria-label={text === "Aa" ? `Aa, ${label}` : undefined}
        className="min-h-10 shrink-0 rounded px-2 font-semibold text-petrol"
        onClick={() => dialog.current?.showModal()}
      >
        {text}
      </button>
      <dialog
        ref={dialog}
        className="dialog"
        aria-label={label}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        <h2 className="text-xl font-bold">{label}</h2>
        {children}
      </dialog>
    </>
  );
}

/** Closes the dialog it is in. */
function CloseButton({ children }: { children: React.ReactNode }) {
  return (
    <form method="dialog">
      <button type="submit" className="button button-main">
        {children}
      </button>
    </form>
  );
}

function DisplayMenu({ ui, size, onSize }: { ui: Lang; size: number; onSize: (size: number) => void }) {
  const names = [
    { en: "Normal", bn: "সাধারণ" },
    { en: "Large", bn: "বড়" },
    { en: "Largest", bn: "সবচেয়ে বড়" },
  ];
  function colours(theme: "light" | "dark") {
    document.documentElement.dataset.theme = theme;
    document.cookie = `dhap_theme=${theme}; path=/; max-age=31536000; samesite=lax`;
  }
  return (
    <Menu label={pick(ui, { en: "Display", bn: "দেখার ধরন" })} text="Aa">
      <div className="mt-4 grid gap-5">
        <fieldset>
          <legend className="font-semibold">{pick(ui, { en: "Text size", bn: "লেখার মাপ" })}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {SIZES.map((value, i) => (
              <button
                key={value}
                type="button"
                aria-pressed={size === value}
                className="button button-plain aria-pressed:bg-petrol aria-pressed:text-on-petrol"
                onClick={() => onSize(value)}
              >
                {pick(ui, names[i]!)}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-semibold">{pick(ui, { en: "Colours", bn: "রং" })}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className="button button-plain" onClick={() => colours("light")}>
              {pick(ui, { en: "Dark text on light", bn: "হালকা পেছনে গাঢ় লেখা" })}
            </button>
            <button type="button" className="button button-plain" onClick={() => colours("dark")}>
              {pick(ui, { en: "Light text on dark", bn: "গাঢ় পেছনে হালকা লেখা" })}
            </button>
          </div>
        </fieldset>
        <CloseButton>{pick(ui, { en: "Done", bn: "হয়েছে" })}</CloseButton>
      </div>
    </Menu>
  );
}

function HelpMenu({
  ui,
  timed,
  followsClock,
  reading,
}: {
  ui: Lang;
  timed: boolean;
  followsClock: boolean;
  reading: boolean;
}) {
  return (
    <Menu label={pick(ui, { en: "Help", bn: "সাহায্য" })} text={pick(ui, { en: "Help", bn: "সাহায্য" })}>
      <ul className="mt-4 grid max-w-prose list-disc gap-2 pl-5">
        <li>
          {pick(ui, {
            en: "Press a number at the bottom to go to that question. A filled number is answered.",
            bn: "নিচের নম্বরে চাপলে সেই প্রশ্নে যাবেন। ভরা নম্বর মানে উত্তর দেওয়া।",
          })}
        </li>
        <li>
          {pick(ui, {
            en: "Flag marks the question you are on, so you can come back to it.",
            bn: "Flag দিলে এখনকার প্রশ্নে চিহ্ন থাকে, পরে ফিরে আসতে পারেন।",
          })}
        </li>
        {reading && (
          <li>
            {pick(ui, {
              en: "Select words in the passage to highlight them or write a note. Press a highlight to change it.",
              bn: "Passage-এর শব্দ select করলে highlight বা note দেওয়া যায়। Highlight-এ চাপলে বদলানো যায়।",
            })}
          </li>
        )}
        {followsClock && <li>The recording plays once and follows the clock.</li>}
        <li>
          {timed
            ? pick(ui, {
                en: "Your answers are saved as you work. When the time is up, the test is handed in for you.",
                bn: "উত্তর সাথে সাথে save হয়। সময় শেষ হলে নিজে থেকেই জমা হবে।",
              })
            : pick(ui, {
                en: "There is no clock here. Your answers are saved as you work.",
                bn: "এখানে সময়ের সীমা নেই। উত্তর সাথে সাথে save হয়।",
              })}
        </li>
      </ul>
      <div className="mt-5">
        <CloseButton>{pick(ui, { en: "Back to the test", bn: "Test-এ ফিরুন" })}</CloseButton>
      </div>
    </Menu>
  );
}

function ExitMenu({ ui, timed }: { ui: Lang; timed: boolean }) {
  return (
    <Menu
      label={pick(ui, { en: "Leave the test?", bn: "Test ছেড়ে যাবেন?" })}
      text={pick(ui, { en: "Exit", bn: "বের হন" })}
    >
      <p className="mt-3 max-w-prose">
        {timed
          ? pick(ui, {
              en: "The clock keeps running while you are away. You can come back from the Tests page until the time is up.",
              bn: "বাইরে গেলেও সময় চলতে থাকবে। সময় শেষ হওয়ার আগে Tests page থেকে ফিরতে পারবেন।",
            })
          : pick(ui, {
              en: "Your answers are saved. You can carry on from the Tests page.",
              bn: "উত্তর save আছে। Tests page থেকে আবার শুরু করতে পারবেন।",
            })}
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <CloseButton>{pick(ui, { en: "Stay", bn: "থাকি" })}</CloseButton>
        <Link href="/tests" className="button button-plain">
          {pick(ui, { en: "Leave", bn: "বের হই" })}
        </Link>
      </div>
    </Menu>
  );
}

function HandIn({
  ui,
  open,
  mode,
  handing,
  ended,
  onHandIn,
  onShow,
}: {
  ui: Lang;
  open: number[];
  mode: Mode;
  handing: "no" | "sending" | "waiting" | "signed_out";
  ended: boolean;
  onHandIn: () => void;
  onShow: (number: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const sending = handing !== "no";
  useEffect(() => {
    if (sending && !dialog.current?.open) dialog.current?.showModal();
  }, [sending]);

  const name =
    mode === "test"
      ? pick(ui, { en: "Submit test", bn: "Test জমা দিন" })
      : pick(ui, { en: "Check answers", bn: "উত্তর দেখুন" });

  return (
    <>
      <button
        type="button"
        className="button button-main shrink-0"
        onClick={() => dialog.current?.showModal()}
      >
        {name}
      </button>
      <dialog
        ref={dialog}
        className="dialog"
        aria-labelledby="hand-in"
        // Once it is on its way there is nothing to go back to.
        onCancel={(event) => sending && event.preventDefault()}
      >
        <h2 id="hand-in" className="text-xl font-bold">
          {sending
            ? ended
              ? pick(ui, { en: "Time is up", bn: "সময় শেষ" })
              : name
            : open.length === 0
              ? pick(ui, { en: "Every question is answered", bn: "সব প্রশ্নের উত্তর দেওয়া হয়েছে" })
              : pick(ui, {
                  en:
                    open.length === 1
                      ? `Question ${open[0]} has no answer`
                      : `${open.length} questions have no answer`,
                  bn: `${open.length}টা প্রশ্নের উত্তর দেওয়া হয়নি`,
                })}
        </h2>
        {sending ? (
          <p role="status" className="mt-3 max-w-prose">
            {handing === "sending" && pick(ui, { en: "Marking your answers.", bn: "উত্তর দেখা হচ্ছে।" })}
            {handing === "waiting" &&
              pick(ui, {
                en: "There is no connection. Your answers are safe on this device, and they will be sent as soon as it is back. Keep this page open.",
                bn: "Internet নেই। উত্তর এই device-এ নিরাপদে আছে, সংযোগ ফিরলেই পাঠানো হবে। এই page খোলা রাখুন।",
              })}
            {handing === "signed_out" && (
              <>
                {pick(ui, {
                  en: "You have been signed out. Your answers are safe on this device. Sign in again in a new tab, and they will be sent.",
                  bn: "আপনি sign out হয়ে গেছেন। উত্তর এই device-এ নিরাপদে আছে। নতুন tab-এ sign in করলেই পাঠানো হবে।",
                })}{" "}
                <a
                  href="/login"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-petrol underline"
                >
                  {pick(ui, { en: "Sign in", bn: "Sign in করুন" })}
                </a>
              </>
            )}
          </p>
        ) : (
          <>
            {open.length > 0 && (
              <p className="mt-3 flex flex-wrap gap-1">
                {open.map((number) => (
                  <button
                    key={number}
                    type="button"
                    className="question-button"
                    aria-label={`Go to question ${number}`}
                    onClick={() => {
                      dialog.current?.close();
                      onShow(number);
                    }}
                  >
                    {number}
                  </button>
                ))}
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" className="button button-main" onClick={onHandIn}>
                {name}
              </button>
              <button type="button" className="button button-plain" onClick={() => dialog.current?.close()}>
                {pick(ui, { en: "Keep working", bn: "আরও কাজ করি" })}
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
