"use client";

import { useEffect, useRef, useState } from "react";

import { compareWords, type Piece } from "@/features/labs/compare";
import { type Lang, num, pick, type Text } from "@/lib/i18n";

import { Finish, Steps } from "./shell";

export type EarItem = {
  id: number;
  question: string;
  /** What the learner had written. */
  value: string;
  answer: string;
  /** The line of the recording, with the words that hold the answer between the two others. */
  before: string;
  key: string;
  after: string;
  audio: string;
  from: number;
  to: number;
};

type Finding = "ear" | "spelling" | "meaning";

/** Right words but a wrong answer: the ear is fine. Other words: the ear needs practice. */
function findingOf(pieces: Piece[]): Finding {
  if (pieces.every((piece) => piece.state === "right")) return "meaning";
  return pieces.every((piece) => piece.state === "right" || piece.state === "spelling") ? "spelling" : "ear";
}

const SAY: Record<Finding, Text> = {
  meaning: {
    en: "You hear every word now. So the mark was lost on meaning or place: another way of saying it, or you were still at the question before.",
    bn: "এখন সব শব্দই শুনতে পাচ্ছেন। তাহলে নম্বর গেছে অর্থে বা জায়গায়: কথাটা অন্যভাবে বলা, বা তখনও আগের প্রশ্নে ছিলেন।",
  },
  spelling: { en: "You heard it. Only the spelling is wrong.", bn: "ঠিকই শুনেছেন। শুধু বানান ভুল।" },
  ear: { en: "The sound was not clear to your ear. Listen again with the words in front of you.", bn: "শব্দটা কানে পরিষ্কার হয়নি। এবার লেখা সামনে রেখে আবার শুনুন।" },
};

/** The moments of old Listening tests where a mark was lost: hear them again and write what is said. */
export function Ear({ lang, items, back }: { lang: Lang; items: EarItem[]; back: { href: string; text: Text } }) {
  const [round, setRound] = useState(0);
  const [at, setAt] = useState(0);
  const [found, setFound] = useState<Finding[]>([]);
  const item = items[at];

  if (!item) {
    const many = (one: Finding) => found.filter((finding) => finding === one).length;
    const heard = found.length - many("ear");
    return (
      <Finish
        key={round}
        lang={lang}
        kind="ear"
        practiceKey="all"
        score={heard}
        total={found.length}
        say={
          many("ear") > found.length / 2
            ? { en: "Most of these marks are lost in the ear. Small words and dictation, ten minutes a day, are your shortest way up.", bn: "বেশির ভাগ নম্বর কানেই হারাচ্ছে। দিনে দশ মিনিট “ছোট শব্দ” আর dictation-ই সবচেয়ে ছোট পথ।" }
            : { en: "Your ear is not the main problem. Practise changed answers and other ways of saying the same.", bn: "মূল সমস্যা কানে নয়। “কোনটা টিকল” আর একই কথা অন্যভাবে বলা নিয়ে practice করুন।" }
        }
        back={back}
        onAgain={() => {
          setFound([]);
          setAt(0);
          setRound(round + 1);
        }}
      />
    );
  }
  return (
    <div className="max-w-2xl">
      <Steps lang={lang} at={at} marks={found.map((one) => one !== "ear")} total={items.length} />
      <Moment key={`${round}-${item.id}`} lang={lang} item={item} last={at + 1 === items.length} onFound={(one) => setFound([...found, one])} onNext={() => setAt(at + 1)} />
    </div>
  );
}

function Moment({ lang, item, last, onFound, onNext }: { lang: Lang; item: EarItem; last: boolean; onFound: (one: Finding) => void; onNext: () => void }) {
  const player = useRef<HTMLAudioElement | null>(null);
  const [plays, setPlays] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [value, setValue] = useState("");
  const [result, setResult] = useState<{ pieces: Piece[]; finding: Finding } | null>(null);
  useEffect(() => () => player.current?.pause(), []);

  async function play(speed = 1) {
    const audio = (player.current ??= new Audio(`/audio/${item.audio}.mp3`));
    audio.ontimeupdate = () => {
      if (audio.currentTime < item.to) return;
      audio.pause();
      setPlaying(false);
    };
    audio.onended = () => setPlaying(false);
    try {
      setFailed(false);
      setPlaying(true);
      audio.currentTime = item.from;
      audio.playbackRate = speed;
      await audio.play();
      setPlays((before) => before + 1);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      player.current = null;
      setPlaying(false);
      setFailed(true);
    }
  }

  return (
    <div>
      <p className="text-soft">{pick(lang, { en: "You lost a mark here:", bn: "এখানে একটা নম্বর গিয়েছিল:" })}</p>
      <p lang="en" className="text-lg font-semibold">
        {item.question}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" className="button button-main" disabled={playing || (plays >= 3 && !result)} onClick={() => void play()}>
          {playing
            ? pick(lang, { en: "Playing", bn: "চলছে" })
            : plays === 0
              ? pick(lang, { en: "Hear that moment", bn: "সেই মুহূর্তটা শুনুন" })
              : result
                ? pick(lang, { en: "Hear it again", bn: "আবার শুনুন" })
                : pick(lang, { en: `Again (${3 - plays} left)`, bn: `আবার (আর ${num("bn", 3 - plays)} বার)` })}
        </button>
        {result && (
          <button type="button" className="link min-h-10" disabled={playing} onClick={() => void play(0.75)}>
            {pick(lang, { en: "Slower", bn: "আস্তে" })}
          </button>
        )}
        {failed && (
          <span role="alert" className="font-semibold text-wrong">
            {pick(lang, { en: "The recording did not load. Press again.", bn: "Recording load হয়নি। আবার চাপুন।" })}
          </span>
        )}
      </div>

      <form
        className="mt-5"
        onSubmit={(event) => {
          event.preventDefault();
          if (result || !value.trim()) return;
          const { pieces } = compareWords(item.key, value);
          const finding = findingOf(pieces);
          setResult({ pieces, finding });
          onFound(finding);
        }}
      >
        <p lang="en" className="text-lg">
          {item.before}{" "}
          {result ? (
            <strong className="text-correct">{item.key}</strong>
          ) : (
            <span aria-label={pick(lang, { en: "missing words", bn: "বাদ দেওয়া শব্দ" })}>{item.key.split(/\s+/).map((word) => "_".repeat(Math.max(3, Math.min(word.length, 8)))).join(" ")}</span>
          )}{" "}
          {item.after}
        </p>
        {!result && (
          <div className="mt-3 flex flex-wrap gap-3">
            <input
              type="text"
              className="field max-w-md grow"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              aria-label={pick(lang, { en: "The missing words", bn: "বাদ দেওয়া শব্দগুলো" })}
              lang="en"
              maxLength={200}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
            />
            <button type="submit" disabled={plays === 0 || !value.trim()} className="button button-main">
              {pick(lang, { en: "Check", bn: "মিলিয়ে দেখুন" })}
            </button>
          </div>
        )}
      </form>

      {result && (
        <div className="mt-4 border-t border-line pt-4" role="status">
          <p lang="en" className="flex flex-wrap gap-x-2 text-lg">
            {result.pieces.map((piece, i) => (
              <span
                key={i}
                className={
                  piece.state === "right" ? "text-correct" : piece.state === "extra" ? "text-wrong line-through" : piece.state === "spelling" ? "font-semibold text-wrong underline decoration-dotted" : "font-semibold text-wrong underline"
                }
              >
                {piece.text}
              </span>
            ))}
          </p>
          <p className="mt-2">{pick(lang, SAY[result.finding])}</p>
          <p className="mt-2 text-soft">
            {pick(lang, { en: "In the test you wrote", bn: "Test-এ লিখেছিলেন" })} <span lang="en">“{item.value || "-"}”</span>, {pick(lang, { en: "the answer was", bn: "উত্তর ছিল" })}{" "}
            <strong lang="en">{item.answer}</strong>
          </p>
          <button type="button" autoFocus className="button button-main mt-4 max-sm:w-full" onClick={onNext}>
            {last ? pick(lang, { en: "See your result", bn: "ফল দেখুন" }) : pick(lang, { en: "Next moment", bn: "পরেরটা" })}
          </button>
        </div>
      )}
    </div>
  );
}
