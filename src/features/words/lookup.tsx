"use client";

import { useEffect, useRef, useState } from "react";

import { ClipButton } from "@/components/clip-button";
import { type Lang, pick } from "@/lib/i18n";

import { addFromText, type Looked, lookUp, startWord } from "./actions";

type Panel = {
  asked: string;
  sentence: string;
  state: "looking" | "failed" | "added" | Looked;
};

/** The sentence around the chosen word, to keep as its example. */
function sentenceAround(node: Node | null, word: string): string {
  const text = node?.parentElement?.closest("p, li, dd, blockquote")?.textContent ?? "";
  const sentence = text.split(/(?<=[.!?])\s+/).find((one) => one.includes(word)) ?? "";
  return sentence.length <= 300 ? sentence.trim() : "";
}

/** Inside this, choosing an English word shows what it means. */
export function WordLookup({ lang, source, children }: { lang: Lang; source: string; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [bn, setBn] = useState("");
  const latest = useRef("");
  const panelBox = useRef<HTMLElement>(null);

  function close() {
    latest.current = "";
    setPanel(null);
  }

  useEffect(() => {
    let timer = 0;
    const look = () => {
      const selection = window.getSelection();
      const text = selection?.toString().trim().replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "") ?? "";
      const node = selection?.anchorNode ?? null;
      if (!node || !text) return;
      if (!box.current?.contains(node)) {
        // A word was chosen somewhere else: this panel makes room, unless the word is in the panel.
        if (!panelBox.current?.contains(node)) close();
        return;
      }
      if (!/^[A-Za-z][A-Za-z'’-]*( [A-Za-z'’-]+){0,2}$/.test(text) || text === latest.current) return;
      latest.current = text;
      const sentence = sentenceAround(node, text);
      // "However, ..." is the word "however". A name keeps its capital.
      const asked = sentence.startsWith(text) ? text[0]!.toLowerCase() + text.slice(1) : text;
      setBn("");
      setPanel({ asked, sentence, state: "looking" });
      const show = (state: Panel["state"]) => {
        if (latest.current === text) setPanel({ asked, sentence, state });
      };
      lookUp(text).then(show, () => show("failed"));
    };
    const changed = () => {
      window.clearTimeout(timer);
      // Wait until the finger or the mouse has stopped.
      timer = window.setTimeout(look, 350);
    };
    document.addEventListener("selectionchange", changed);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("selectionchange", changed);
    };
  }, []);

  function keep(work: Promise<void>) {
    const asked = panel!;
    work.then(
      () => setPanel({ ...asked, state: "added" }),
      () => setPanel({ ...asked, state: "failed" }),
    );
  }

  const state = panel?.state;
  const found = typeof state === "object" ? state : null;

  return (
    <div>
      <p className="mb-3 text-soft">
        {pick(lang, {
          en: "Double-click a word, or hold your finger on it, to see its meaning.",
          bn: "অর্থ দেখতে শব্দে double-click করুন, বা আঙুল চেপে ধরুন।",
        })}
      </p>
      <div ref={box}>{children}</div>
      {panel && (
        <section
          ref={panelBox}
          role="dialog"
          aria-label={pick(lang, { en: "Meaning", bn: "অর্থ" })}
          onKeyDown={(event) => event.key === "Escape" && close()}
          className="fixed inset-x-3 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-20 mx-auto max-w-md rounded-xl border border-line bg-sheet p-4 shadow-lg md:right-6 md:bottom-6 md:left-auto md:mx-0 md:w-96"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              {found?.word && <ClipButton audio={found.word.audio} clip={found.word.clip} label={`Hear "${found.word.en}"`} />}
              <p>
                <strong lang="en" className="text-xl">
                  {found?.word?.en ?? panel.asked}
                </strong>
                {found?.word?.ipa && (
                  <span lang="en" className="block text-soft">
                    /{found.word.ipa}/
                  </span>
                )}
              </p>
            </div>
            <button type="button" onClick={close} className="link min-h-9">
              {pick(lang, { en: "Close", bn: "বন্ধ" })}
            </button>
          </div>
          <div role="status" className="mt-2">
            {state === "looking" && <p className="text-soft">{pick(lang, { en: "Looking it up", bn: "খুঁজছি" })}</p>}
            {state === "failed" && (
              <p className="font-semibold text-brick">
                {pick(lang, { en: "That did not work. Check your connection and choose the word again.", bn: "কাজ হয়নি। Internet দেখে শব্দটা আবার বাছুন।" })}
              </p>
            )}
            {state === "added" && (
              <p className="font-semibold text-petrol">
                {pick(lang, { en: "In your list. It comes up for review tomorrow.", bn: "তালিকায় আছে। কাল review-তে আসবে।" })}
              </p>
            )}
            {found?.word && (
              <>
                <p lang="bn" className="text-xl font-semibold text-petrol">
                  {found.word.bn}
                </p>
                <p lang="en">{found.word.meaning}</p>
              </>
            )}
          </div>
          {found?.word &&
            (found.learning ? (
              <p className="mt-2 text-soft">{pick(lang, { en: "You are learning this word.", bn: "শব্দটা আপনি শিখছেন।" })}</p>
            ) : (
              <button type="button" className="button button-plain mt-3" onClick={() => keep(startWord(found.word!.id))}>
                {pick(lang, { en: "Learn this word", bn: "শব্দটা শিখব" })}
              </button>
            ))}
          {found && !found.word && (
            <form
              className="mt-1 grid gap-3"
              onSubmit={(event) => {
                event.preventDefault();
                if (bn.trim()) keep(addFromText({ en: panel.asked, bn: bn.trim(), source, example: panel.sentence }));
              }}
            >
              <p>
                {pick(lang, {
                  en: "Not in the word list. Look it up in a dictionary, then keep it here.",
                  bn: "শব্দের তালিকায় নেই। Dictionary-তে দেখে এখানে রেখে দিন।",
                })}
              </p>
              <input
                value={bn}
                onChange={(event) => setBn(event.target.value)}
                maxLength={120}
                lang="bn"
                aria-label={pick(lang, { en: "Bangla meaning", bn: "বাংলা অর্থ" })}
                placeholder={pick(lang, { en: "Bangla meaning", bn: "বাংলা অর্থ" })}
                className="field"
              />
              <button type="submit" disabled={!bn.trim()} className="button button-plain">
                {pick(lang, { en: "Add to my words", bn: "আমার শব্দে যোগ করুন" })}
              </button>
            </form>
          )}
        </section>
      )}
    </div>
  );
}
