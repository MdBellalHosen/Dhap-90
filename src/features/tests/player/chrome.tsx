"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import { type Lang, pick } from "@/lib/i18n";

import { clock as show } from "../timing";
import type { Handing } from "./use-sitting";

/* The bar around every paper: time, display, leaving and handing in. */

export const SIZES = [1, 1.15, 1.3];
const SIZE_KEY = "dhap-text-size";

export function readSize(): number {
  try {
    const size = Number(localStorage.getItem(SIZE_KEY));
    return SIZES.includes(size) ? size : 1;
  } catch {
    return 1;
  }
}

export function keepSize(size: number): void {
  try {
    localStorage.setItem(SIZE_KEY, String(size));
  } catch {}
}

const SPOKEN = [600, 300, 60];
/** A paper shorter than this needs no warning at ten minutes. */
const SHOWN = [600, 300];
const SHOWN_SECONDS = 8;

/** The clock turns into a line across the page at ten and at five minutes, as on the exam computer. */
export function TimeWarning({ seconds, allowed }: { seconds: number; allowed: number }) {
  const mark = SHOWN.find((limit) => allowed > limit * 1.5 && seconds <= limit && seconds > limit - SHOWN_SECONDS);
  if (!mark) return null;
  return (
    <p className="bg-accent px-5 py-2 text-center font-semibold text-on-accent" aria-hidden="true">
      {mark / 60} minutes left
    </p>
  );
}

/** Covers the test, as the button "Hide" does in the exam. The clock goes on. */
export function HideButton() {
  const cover = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="min-h-10 shrink-0 rounded px-2 font-semibold text-brand max-sm:hidden" onClick={() => cover.current?.showModal()}>
        Hide
      </button>
      <dialog ref={cover} aria-label="The test is hidden" className="m-0 h-dvh max-h-none w-dvw max-w-none bg-cloth p-6 text-on-cloth">
        <div className="grid h-full place-content-center gap-5 text-center">
          <p className="text-2xl font-semibold">Your screen is hidden</p>
          <p>Your answers are kept. The clock is still running.</p>
          <form method="dialog">
            <button type="submit" autoFocus className="button bg-accent text-on-accent">
              Resume test
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}

export function TimeLeft({ seconds, ui }: { seconds: number; ui: Lang }) {
  const late = seconds <= 300;
  // Read out only at 10, 5 and 1 minutes.
  const mark = SPOKEN.find((limit) => seconds <= limit && seconds > limit - 5);
  return (
    <p className={`shrink-0 tabular-nums ${late ? "font-bold text-wrong" : ""}`}>
      <span className="text-[1.3em] font-semibold">{show(seconds)}</span>{" "}
      <span>{pick(ui, { en: "left", bn: "বাকি" })}</span>
      <span role="status" className="sr-only">
        {mark ? `${mark / 60} minutes left` : ""}
      </span>
    </p>
  );
}

export function Menu({ label, text, children }: { label: string; text: string; children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        // "Aa" says nothing when it is read out.
        aria-label={text === "Aa" ? `Aa, ${label}` : undefined}
        className="min-h-11 min-w-10 shrink-0 rounded px-2 font-semibold text-brand"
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
export function CloseButton({ children }: { children: React.ReactNode }) {
  return (
    <form method="dialog">
      <button type="submit" className="button button-main">
        {children}
      </button>
    </form>
  );
}

export function DisplayMenu({ ui, size, onSize }: { ui: Lang; size: number; onSize: (size: number) => void }) {
  const names = [
    { en: "Normal", bn: "সাধারণ" },
    { en: "Large", bn: "বড়" },
    { en: "Largest", bn: "সবচেয়ে বড়" },
  ];
  function colours(theme: "light" | "dark" | "contrast") {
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
                className="button button-plain aria-pressed:bg-brand aria-pressed:text-on-brand"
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
            <button type="button" className="button button-plain" onClick={() => colours("contrast")}>
              {pick(ui, { en: "Yellow text on black", bn: "কালোতে হলুদ লেখা" })}
            </button>
          </div>
        </fieldset>
        <CloseButton>{pick(ui, { en: "Done", bn: "হয়েছে" })}</CloseButton>
      </div>
    </Menu>
  );
}

export function ExitMenu({ ui, timed, leave = "/tests" }: { ui: Lang; timed: boolean; /** Where the learner goes. */ leave?: string }) {
  return (
    <Menu
      label={pick(ui, { en: "Leave the test?", bn: "Test ছেড়ে যাবেন?" })}
      text={pick(ui, { en: "Exit", bn: "বের হন" })}
    >
      <p className="mt-3 max-w-prose">
        {timed
          ? pick(ui, {
              en: "The clock keeps running while you are away. You can come back until the time is up.",
              bn: "বাইরে গেলেও সময় চলতে থাকবে। সময় শেষ হওয়ার আগে ফিরতে পারবেন।",
            })
          : pick(ui, {
              en: "Your answers are saved. You can carry on later.",
              bn: "উত্তর save আছে। পরে আবার চালিয়ে যেতে পারবেন।",
            })}
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <CloseButton>{pick(ui, { en: "Stay", bn: "থাকি" })}</CloseButton>
        <Link href={leave} className="button button-plain">
          {pick(ui, { en: "Leave", bn: "বের হই" })}
        </Link>
      </div>
    </Menu>
  );
}

/** The last button, and the question before the work goes off. */
export function HandIn({
  ui,
  name,
  question,
  working,
  handing,
  ended,
  disabled = false,
  onHandIn,
  children,
}: {
  ui: Lang;
  name: string;
  /** What the learner should know before handing in. */
  question: string;
  working: string;
  handing: Handing;
  ended: boolean;
  disabled?: boolean;
  onHandIn: () => void;
  /** Buttons of type "submit" in here close the question. */
  children?: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const sending = handing !== "no";
  useEffect(() => {
    if (sending && !dialog.current?.open) dialog.current?.showModal();
  }, [sending]);

  return (
    <>
      <button
        type="button"
        className="button button-main shrink-0"
        disabled={disabled}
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
          {sending ? (ended ? pick(ui, { en: "Time is up", bn: "সময় শেষ" }) : name) : question}
        </h2>
        {sending ? (
          <p role="status" className="mt-3 max-w-prose">
            {handing === "sending" && working}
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
                <a href="/login" target="_blank" rel="noreferrer" className="font-semibold text-brand underline">
                  {pick(ui, { en: "Sign in", bn: "Sign in করুন" })}
                </a>
              </>
            )}
          </p>
        ) : (
          <>
            {children && <form method="dialog">{children}</form>}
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
