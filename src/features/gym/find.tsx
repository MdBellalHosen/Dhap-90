"use client";

import { useEffect, useRef, useState } from "react";

import { useHeld } from "@/components/use-held";
import { type Lang, num, pick, type Text } from "@/lib/i18n";

import type { Cue } from "./cues";
import { Finish, Steps } from "./shell";

/** Seconds for one search. Long enough to look, too short to read. */
const LIMIT = 25;

/** Look for a name or a number and tap its paragraph, before the time is up. */
export function Find({ lang, id, paragraphs, cues: fresh, back }: { lang: Lang; id: string; paragraphs: string[]; cues: Cue[]; back: { href: string; text: Text } }) {
  const [cues, renew] = useHeld(fresh);
  const [round, setRound] = useState(0);
  const [at, setAt] = useState(-1);
  const [left, setLeft] = useState(LIMIT);
  const [marks, setMarks] = useState<{ right: boolean; seconds: number }[]>([]);
  const began = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  const cue = cues[at];

  useEffect(() => {
    if (!cue) return;
    began.current = Date.now();
    const timer = window.setInterval(() => {
      const rest = LIMIT - (Date.now() - began.current) / 1000;
      if (rest > 0) return setLeft(rest);
      setMarks((before) => (before.length > at ? before : [...before, { right: false, seconds: LIMIT }]));
      setAt((now) => (now === at ? at + 1 : now));
      setLeft(LIMIT);
    }, 200);
    return () => window.clearInterval(timer);
  }, [at, cue]);

  function begin() {
    setMarks([]);
    setLeft(LIMIT);
    setAt(0);
    box.current?.scrollIntoView({ block: "start" });
  }

  if (at === -1) {
    return (
      <div ref={box} className="max-w-2xl scroll-mt-4">
        <p>
          {pick(lang, {
            en: `${cues.length} names, numbers and key words, one at a time. Do not read: let your eyes run down the page, and tap the paragraph. You have ${LIMIT} seconds for each.`,
            bn: `${num("bn", cues.length)}টা নাম, সংখ্যা বা key word, একটা করে। পড়বেন না: চোখ নিচে নামিয়ে খুঁজুন, পেলে paragraph-এ চাপুন। প্রতিটার জন্য ${num("bn", LIMIT)} সেকেন্ড।`,
          })}
        </p>
        <button type="button" className="button button-main mt-4" onClick={begin}>
          {pick(lang, { en: "Start", bn: "শুরু" })}
        </button>
      </div>
    );
  }

  if (!cue) {
    const right = marks.filter((one) => one.right);
    const typical = right.map((one) => one.seconds).sort((a, b) => a - b)[Math.floor(right.length / 2)];
    return (
      <Finish
        key={round}
        lang={lang}
        kind="find"
        practiceKey={id}
        score={right.length}
        total={cues.length}
        speed={typical ? Math.max(1, Math.round(typical)) : undefined}
        say={
          typical
            ? { en: `Usually ${Math.round(typical)} seconds for one. Under 10 is exam speed.`, bn: `সাধারণত একটায় ${num("bn", Math.round(typical))} সেকেন্ড। ১০-এর নিচে হলে পরীক্ষার গতি।` }
            : { en: "Capitals and figures stand out from the other words. Look for their shape.", bn: "বড় হাতের অক্ষর আর সংখ্যা চোখে আলাদা লাগে। তাদের আকৃতি খুঁজুন।" }
        }
        back={back}
        onAgain={() => {
          renew();
          setRound(round + 1);
          begin();
        }}
      />
    );
  }

  return (
    <div ref={box} className="scroll-mt-4">
      <div className="sticky top-(--bar) z-5 -mx-4 mb-4 border-b border-line bg-ground px-4 pt-3 pb-3 md:mx-0 md:px-0">
        <Steps lang={lang} at={at} marks={marks.map((one) => one.right)} total={cues.length} />
        <div className="flex items-center justify-between gap-4">
          <p className="text-2xl font-bold" lang="en" role="status">
            {cue.text}
          </p>
          <span className={`font-wide text-2xl tabular-nums ${left < 6 ? "text-wrong" : ""}`}>{num(lang, Math.ceil(left))}</span>
        </div>
      </div>
      <div lang="en" className="reading grid max-w-3xl gap-3">
        {paragraphs.map((paragraph, i) => (
          <button
            key={i}
            type="button"
            className="rounded-md border border-line bg-sheet p-4 text-left hover:border-brand"
            onClick={() => {
              setMarks([...marks, { right: i === cue.paragraph, seconds: (Date.now() - began.current) / 1000 }]);
              setLeft(LIMIT);
              setAt(at + 1);
            }}
          >
            {paragraph}
          </button>
        ))}
      </div>
    </div>
  );
}
