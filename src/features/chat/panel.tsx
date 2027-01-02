"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";

import type { ChatState } from "@/app/api/chat/route";
import { type Lang, pick, type Text } from "@/lib/i18n";

import { ASK_EVENT, type AskDetail } from "./ask-button";
import type { ShownMessage } from "./answer";
import { clearChat, decide } from "./server-actions";

const IDEAS: Text[] = [
  { en: "What do I have to do today?", bn: "আজ আমার কী কী করতে হবে?" },
  { en: "Explain my last mistake.", bn: "আমার শেষ ভুলটা বুঝিয়ে দাও।" },
  { en: "Add 10 words about the environment.", bn: "Environment নিয়ে ১০টা নতুন শব্দ যোগ করো।" },
  { en: "Make 7 True, False, Not Given questions about bridges.", bn: "সেতু নিয়ে ৭টা True, False, Not Given প্রশ্ন বানাও।" },
  { en: "I cannot study tomorrow. Move the plan by one day.", bn: "কাল পড়তে পারব না। Plan এক দিন পিছিয়ে দাও।" },
];

/** The assistant: a panel beside the page, or the whole screen on a phone. */
export function ChatPanel({ lang }: { lang: Lang }) {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<ChatState | null>(null);
  const [text, setText] = useState("");
  const [asking, setAsking] = useState<string | null>(null);
  const [problem, setProblem] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [, startTransition] = useTransition();

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/chat", { cache: "no-store" });
      if (response.status === 401) return router.replace("/login");
      if (!response.ok) throw new Error(String(response.status));
      setState((await response.json()) as ChatState);
      setProblem(false);
    } catch {
      setProblem(true);
    }
  }, [router]);

  const send = useCallback(
    async (message: string, about?: AskDetail["about"]) => {
      const asked = message.trim();
      if (!asked) return;
      setAsking(asked);
      setText("");
      setProblem(false);
      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ text: asked, page: path, about }),
        });
        if (response.status === 401) return router.replace("/login");
        if (!response.ok) throw new Error(String(response.status));
        setState((await response.json()) as ChatState);
        // Something on this page may have changed.
        startTransition(() => router.refresh());
      } catch {
        setText(asked);
        setProblem(true);
      } finally {
        setAsking(null);
      }
    },
    [path, router],
  );

  useEffect(() => {
    const ask = (event: Event) => {
      const { text: asked, about } = (event as CustomEvent<AskDetail>).detail;
      setOpen(true);
      void load().then(() => send(asked, about));
    };
    window.addEventListener(ASK_EVENT, ask);
    return () => window.removeEventListener(ASK_EVENT, ask);
  }, [load, send]);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [state, asking, open]);

  function show() {
    setOpen(true);
    void load();
    requestAnimationFrame(() => field.current?.focus());
  }
  function hide() {
    setOpen(false);
    requestAnimationFrame(() => opener.current?.focus());
  }

  function update(id: number, index: number, action: ShownMessage["actions"][number]) {
    setState(
      (current) =>
        current && {
          ...current,
          messages: current.messages.map((message) =>
            message.id === id
              ? { ...message, actions: message.actions.map((one, i) => (i === index ? action : one)) }
              : message,
          ),
        },
    );
  }

  const blocked = state !== null && (!state.ready || state.testing);

  return (
    <>
      <button
        ref={opener}
        type="button"
        onClick={show}
        aria-expanded={open}
        aria-label={pick(lang, { en: "Ask: open the chat", bn: "জিজ্ঞেস করুন: chat খুলুন" })}
        className={`button button-main fixed right-3 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-10 size-12 p-0 shadow-md md:right-6 md:bottom-6 md:h-auto md:w-auto md:px-4 ${open ? "invisible" : ""}`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5" />
        </svg>
        <span className="max-md:sr-only">{pick(lang, { en: "Ask", bn: "জিজ্ঞেস করুন" })}</span>
      </button>

      {open && (
        <section
          role="dialog"
          aria-label={pick(lang, { en: "Chat", bn: "Chat" })}
          onKeyDown={(event) => event.key === "Escape" && hide()}
          className="fixed inset-0 z-30 flex flex-col bg-sheet md:left-auto md:w-[26rem] md:border-l md:border-line md:shadow-xl"
        >
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2">
            <h2 className="text-xl font-bold">{pick(lang, { en: "Ask", bn: "জিজ্ঞেস করুন" })}</h2>
            <div className="flex items-center gap-4">
              {state && state.messages.length > 0 && !asking && (
                <button
                  type="button"
                  className="link min-h-10"
                  onClick={() => {
                    setState({ ...state, messages: [] });
                    void clearChat();
                  }}
                >
                  {pick(lang, { en: "Clear", bn: "মুছুন" })}
                </button>
              )}
              <button type="button" className="link min-h-10" onClick={hide}>
                {pick(lang, { en: "Close", bn: "বন্ধ করুন" })}
              </button>
            </div>
          </div>

          <div ref={list} className="min-h-0 grow overflow-y-auto px-4 py-4" tabIndex={0} role="log" aria-live="polite" aria-label={pick(lang, { en: "Messages", bn: "কথাবার্তা" })}>
            {state === null && !problem && <p className="text-soft">{pick(lang, { en: "Opening", bn: "খোলা হচ্ছে" })}</p>}
            {state?.testing && (
              <p className="mb-4 rounded-lg bg-brand-wash p-3">
                {pick(lang, {
                  en: "A test is running, so the chat is off. It comes back when you have handed the test in.",
                  bn: "একটা test চলছে, তাই chat বন্ধ। Test জমা দিলে আবার চালু হবে।",
                })}
              </p>
            )}
            {state && !state.ready && (
              <p className="mb-4 rounded-lg bg-brand-wash p-3">
                {pick(lang, {
                  en: "The chat needs a free AI key. The README shows how to get one and where to put it.",
                  bn: "Chat চালাতে একটা free AI key লাগবে। কোথায় পাবেন আর কোথায় বসাবেন তা README-তে আছে।",
                })}
              </p>
            )}
            {state && !blocked && state.messages.length === 0 && !asking && (
              <div>
                <p className="max-w-prose">
                  {pick(lang, {
                    en: "Ask about your work, or tell me what to change. You can undo every change.",
                    bn: "পড়া নিয়ে জিজ্ঞেস করুন, বা কী বদলাতে হবে বলুন। প্রতিটা বদল ফিরিয়ে নেওয়া যায়।",
                  })}
                </p>
                <ul className="mt-4 grid gap-2">
                  {IDEAS.map((idea) => (
                    <li key={idea.en}>
                      <button type="button" className="link min-h-9" onClick={() => void send(pick(lang === "both" ? "bn" : lang, idea))}>
                        {pick(lang === "both" ? "bn" : lang, idea)}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <ol className="grid gap-4">
              {state?.messages.map((message) => (
                <li key={message.id} className={message.role === "user" ? "ml-10 justify-self-end" : "mr-4"}>
                  <span className="sr-only">{message.role === "user" ? pick(lang, { en: "You:", bn: "আপনি:" }) : pick(lang, { en: "Answer:", bn: "উত্তর:" })}</span>
                  <p className={`whitespace-pre-wrap ${message.role === "user" ? "rounded-xl bg-brand-wash px-3.5 py-2" : ""}`}>{message.content}</p>
                  {message.actions.length > 0 && (
                    <ul className="mt-3 grid gap-2">
                      {message.actions.map((action, i) => (
                        <ActionRow
                          key={i}
                          lang={lang}
                          action={action}
                          onDecide={async (what) => {
                            const next = await decide(message.id, i, what);
                            if (next) update(message.id, i, next);
                          }}
                          onOpen={() => window.innerWidth < 768 && setOpen(false)}
                        />
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              {asking && (
                <>
                  <li className="ml-10 justify-self-end">
                    <p className="rounded-xl bg-brand-wash px-3.5 py-2 whitespace-pre-wrap">{asking}</p>
                  </li>
                  <li className="text-soft">
                    <Waiting lang={lang} />
                  </li>
                </>
              )}
            </ol>
            {problem && (
              <p role="alert" className="mt-4 font-semibold text-wrong">
                {pick(lang, {
                  en: "The message did not get through. Check your connection and send it again.",
                  bn: "Message পৌঁছায়নি। Internet দেখে আবার পাঠান।",
                })}{" "}
                {state === null && (
                  <button type="button" className="underline" onClick={() => void load()}>
                    {pick(lang, { en: "Try again", bn: "আবার চেষ্টা করুন" })}
                  </button>
                )}
              </p>
            )}
          </div>

          <form
            className="border-t border-line p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
            onSubmit={(event) => {
              event.preventDefault();
              if (!asking) void send(text);
            }}
          >
            <div className="flex items-end gap-2">
              <textarea
                ref={field}
                value={text}
                disabled={blocked}
                onChange={(event) => setText(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                    event.preventDefault();
                    if (!asking) void send(text);
                  }
                }}
                rows={2}
                maxLength={4000}
                aria-label={pick(lang, { en: "Your message", bn: "আপনার message" })}
                placeholder={pick(lang, { en: "Write in Bangla or English", bn: "বাংলা বা English-এ লিখুন" })}
                className="field resize-none"
              />
              <button type="submit" className="button button-main shrink-0" disabled={blocked || asking !== null || !text.trim()}>
                {pick(lang, { en: "Send", bn: "পাঠান" })}
              </button>
            </div>
          </form>
        </section>
      )}
    </>
  );
}

/** Says what is going on, so that a slow answer does not look like a broken one. */
function Waiting({ lang }: { lang: Lang }) {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), 7_000);
    return () => window.clearTimeout(timer);
  }, []);
  return slow
    ? pick(lang, {
        en: "Still working. If one AI service is slow, the app asks another as well. A new lesson or test takes about a minute.",
        bn: "এখনও চলছে। একটা AI service ধীর হলে app আরেকটাকেও জিজ্ঞেস করে। নতুন lesson বা test বানাতে প্রায় এক মিনিট লাগে।",
      })
    : pick(lang, { en: "Thinking", bn: "ভাবছে" });
}

const STATES: Record<ShownMessage["actions"][number]["state"], Text> = {
  done: { en: "Done", bn: "হয়েছে" },
  saved: { en: "Saved", bn: "Save হয়েছে" },
  undone: { en: "Undone", bn: "ফিরিয়ে নেওয়া হয়েছে" },
  dropped: { en: "Not saved", bn: "Save করা হয়নি" },
  waiting: { en: "Not saved yet", bn: "এখনও save হয়নি" },
  failed: { en: "Did not work", bn: "কাজ করেনি" },
};

function ActionRow({
  lang,
  action,
  onDecide,
  onOpen,
}: {
  lang: Lang;
  action: ShownMessage["actions"][number];
  onDecide: (what: "save" | "drop" | "undo") => Promise<void>;
  onOpen: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  async function run(what: "save" | "drop" | "undo") {
    setBusy(true);
    setFailed(false);
    try {
      await onDecide(what);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }
  const going = action.name === "archive_item";
  return (
    <li className="rounded-lg border border-line p-3">
      <p>
        <span className={`font-semibold ${action.state === "failed" ? "text-wrong" : "text-brand"}`}>{pick(lang, STATES[action.state])}: </span>
        {pick(lang, action.label)}
      </p>
      {action.state === "waiting" && action.preview && action.preview.length > 0 && (
        <ul className="mt-2 grid max-h-64 gap-1.5 overflow-y-auto border-l-3 border-line pl-3 text-[0.95em]" tabIndex={0}>
          {action.preview.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      )}
      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
        {action.state === "waiting" && (
          <>
            <button type="button" className="button button-main" disabled={busy} onClick={() => void run("save")}>
              {going ? pick(lang, { en: "Yes, put it away", bn: "হ্যাঁ, সরিয়ে রাখুন" }) : pick(lang, { en: "Save", bn: "Save করুন" })}
            </button>
            <button type="button" className="button button-plain" disabled={busy} onClick={() => void run("drop")}>
              {pick(lang, { en: "No", bn: "না" })}
            </button>
          </>
        )}
        {(action.state === "done" || action.state === "saved") && (
          <>
            {action.href && (
              <Link href={action.href} className="link" onClick={onOpen}>
                {pick(lang, { en: "Open", bn: "খুলুন" })}
              </Link>
            )}
            <button type="button" className="link" disabled={busy} onClick={() => void run("undo")}>
              {pick(lang, { en: "Undo", bn: "ফিরিয়ে নিন" })}
            </button>
          </>
        )}
        {failed && (
          <span role="alert" className="font-semibold text-wrong">
            {pick(lang, { en: "That did not work. Try again.", bn: "কাজ করেনি। আবার চেষ্টা করুন।" })}
          </span>
        )}
      </div>
    </li>
  );
}
