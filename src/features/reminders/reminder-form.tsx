"use client";

import { useEffect, useState, useTransition } from "react";

import { Bi } from "@/components/bi";
import { type Lang, pick, type Text } from "@/lib/i18n";

import { forgetDevice, saveTimes, testDevice } from "./actions";
import { HOURS, hourName } from "./times";

export type DeviceInfo = { id: number; endpoint: string; name: string };

type Here =
  | { state: "looking" }
  /** An iPhone shows notifications only for an app on the home screen. */
  | { state: "needs_home_screen" }
  | { state: "cannot" }
  | { state: "blocked" }
  | { state: "off" }
  | { state: "on"; endpoint: string };

const fromBase64 = (text: string) => {
  const plain = atob(text.replaceAll("-", "+").replaceAll("_", "/"));
  return Uint8Array.from(plain, (sign) => sign.charCodeAt(0));
};

async function look(known: DeviceInfo[]): Promise<Here> {
  if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
    const apple = /iPhone|iPad/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    return { state: apple ? "needs_home_screen" : "cannot" };
  }
  if (Notification.permission === "denied") return { state: "blocked" };
  const worker = await navigator.serviceWorker.getRegistration("/");
  const found = await worker?.pushManager.getSubscription();
  return found && known.some((device) => device.endpoint === found.endpoint) ? { state: "on", endpoint: found.endpoint } : { state: "off" };
}

export function ReminderForm({
  lang,
  publicKey,
  times: saved,
  devices,
}: {
  lang: Lang;
  publicKey: string;
  times: number[];
  devices: DeviceInfo[];
}) {
  const [here, setHere] = useState<Here>({ state: "looking" });
  const [times, setTimes] = useState(saved);
  const [said, setSaid] = useState<{ text: Text; bad?: boolean } | null>(null);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    let current = true;
    look(devices)
      .then((found) => current && setHere(found))
      .catch(() => current && setHere({ state: "cannot" }));
    return () => {
      current = false;
    };
  }, [devices]);

  const failed: { text: Text; bad: true } = {
    bad: true,
    text: {
      en: "It did not work. Check your connection and try again.",
      bn: "হয়নি। Internet দেখে আবার চেষ্টা করুন।",
    },
  };

  function turnOn() {
    setSaid(null);
    startTransition(async () => {
      try {
        if ((await Notification.requestPermission()) !== "granted") {
          setHere({ state: Notification.permission === "denied" ? "blocked" : "off" });
          return;
        }
        await navigator.serviceWorker.register("/sw.js", { scope: "/" });
        const worker = await navigator.serviceWorker.ready;
        const key = fromBase64(publicKey);
        // A subscription that was made with another key would stay silent for ever.
        await (await worker.pushManager.getSubscription())?.unsubscribe();
        const made = await worker.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
        const response = await fetch("/api/reminders/device", {
          method: "PUT",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(made.toJSON()),
        });
        if (!response.ok) throw new Error(String(response.status));
        setHere({ state: "on", endpoint: made.endpoint });
        const sent = await testDevice(made.endpoint);
        // The list of devices below comes from the server.
        await saveTimes({ first: times[0]!, second: times[1] ?? "none" });
        setSaid(
          sent === "sent"
            ? { text: { en: "Turned on. A first message is on its way.", bn: "চালু হয়েছে। একটা পরীক্ষার message আসছে।" } }
            : { text: { en: "Turned on, but the test message did not go out. Press “Send a test”.", bn: "চালু হয়েছে, তবে পরীক্ষার message যায়নি। “পরীক্ষা করে দেখুন” চাপুন।" }, bad: true },
        );
      } catch {
        setSaid(failed);
      }
    });
  }

  function turnOff(endpoint: string, thisOne: boolean) {
    setSaid(null);
    startTransition(async () => {
      try {
        if (thisOne) {
          const worker = await navigator.serviceWorker.getRegistration("/");
          await (await worker?.pushManager.getSubscription())?.unsubscribe();
        }
        await forgetDevice(endpoint);
        if (thisOne) setHere({ state: "off" });
      } catch {
        setSaid(failed);
      }
    });
  }

  function test(endpoint: string) {
    setSaid(null);
    startTransition(async () => {
      try {
        const sent = await testDevice(endpoint);
        if (sent === "gone") setHere({ state: "off" });
        setSaid(
          sent === "sent"
            ? { text: { en: "Sent. It should be on the screen in a few seconds.", bn: "পাঠানো হয়েছে। কয়েক সেকেন্ডে screen-এ আসার কথা।" } }
            : sent === "gone"
              ? { text: { en: "This device had stopped taking messages. Turn reminders on again.", bn: "এই device আর message নিচ্ছিল না। Reminder আবার চালু করুন।" }, bad: true }
              : failed,
        );
      } catch {
        setSaid(failed);
      }
    });
  }

  function changeTimes(first: number, second: number | "none") {
    setSaid(null);
    // The same time twice is one time, and the earlier one comes first.
    setTimes(second === "none" ? [first] : [...new Set([first, second])].sort((a, b) => a - b));
    startTransition(async () => {
      try {
        await saveTimes({ first, second });
        setSaid({ text: { en: "Saved.", bn: "Save হয়েছে।" } });
      } catch {
        setSaid(failed);
      }
    });
  }

  const others = devices.filter((device) => here.state !== "on" || device.endpoint !== here.endpoint);
  const name = (hour: number) => pick(lang, hourName(hour));

  return (
    <div className="grid justify-items-start gap-5">
      <div className="grid w-full gap-4 sm:grid-cols-2">
        <label className="grid gap-1">
          <span className="font-semibold">{pick(lang, { en: "First time", bn: "প্রথম সময়" })}</span>
          <select className="field" value={times[0]} disabled={pending} onChange={(event) => changeTimes(Number(event.target.value), times[1] ?? "none")}>
            {HOURS.map((hour) => (
              <option key={hour} value={hour}>
                {name(hour)}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1">
          <span className="font-semibold">{pick(lang, { en: "Again, if something is left", bn: "কাজ বাকি থাকলে আবার" })}</span>
          <select
            className="field"
            value={times[1] ?? "none"}
            disabled={pending}
            onChange={(event) => changeTimes(times[0]!, event.target.value === "none" ? "none" : Number(event.target.value))}
          >
            <option value="none">{pick(lang, { en: "Not again", bn: "আর না" })}</option>
            {HOURS.map((hour) => (
              <option key={hour} value={hour}>
                {name(hour)}
              </option>
            ))}
          </select>
        </label>
      </div>

      {here.state === "off" && (
        <button type="button" className="button button-main" disabled={pending} aria-busy={pending} onClick={turnOn}>
          {pick(lang, { en: "Turn on for this device", bn: "এই device-এ চালু করুন" })}
        </button>
      )}
      {here.state === "on" && (
        <div className="flex flex-wrap items-center gap-4">
          <p className="w-full font-semibold">{pick(lang, { en: "Reminders are on for this device.", bn: "এই device-এ reminder চালু আছে।" })}</p>
          <button type="button" className="button button-plain" disabled={pending} onClick={() => test(here.endpoint)}>
            {pick(lang, { en: "Send a test", bn: "পরীক্ষা করে দেখুন" })}
          </button>
          <button type="button" className="link py-2" disabled={pending} onClick={() => turnOff(here.endpoint, true)}>
            {pick(lang, { en: "Turn off here", bn: "এখানে বন্ধ করুন" })}
          </button>
        </div>
      )}
      {here.state === "needs_home_screen" && (
        <p className="border-l-4 border-marigold pl-4">
          <Bi
            lang={lang}
            text={{
              en: "An iPhone shows reminders only for apps on the home screen. In Safari press Share, then Add to Home Screen. Open Dhap 90 from there and come back to this page.",
              bn: "iPhone শুধু home screen-এ রাখা app-এর reminder দেখায়। Safari-তে Share চাপুন, তারপর Add to Home Screen। সেখান থেকে Dhap 90 খুলে আবার এই page-এ আসুন।",
            }}
          />
        </p>
      )}
      {here.state === "blocked" && (
        <p className="border-l-4 border-marigold pl-4">
          <Bi
            lang={lang}
            text={{
              en: "This browser blocks notifications from this site. Press the lock beside the address, allow notifications, and load the page again.",
              bn: "এই browser এই site-এর notification আটকে রেখেছে। ঠিকানার পাশের তালায় চাপুন, notification-এর অনুমতি দিন, তারপর page আবার খুলুন।",
            }}
          />
        </p>
      )}
      {here.state === "cannot" && (
        <p className="text-soft">
          <Bi
            lang={lang}
            text={{
              en: "This browser cannot show reminders. The calendar file below works everywhere.",
              bn: "এই browser reminder দেখাতে পারে না। নিচের calendar file সব জায়গায় কাজ করে।",
            }}
          />
        </p>
      )}

      <p role="status" className={said?.bad ? "font-semibold text-brick" : "text-soft empty:hidden"}>
        {said && pick(lang, said.text)}
      </p>

      {others.length > 0 && here.state !== "looking" && (
        <div className="w-full">
          <h3 className="font-semibold">{pick(lang, { en: "Other devices", bn: "অন্য device" })}</h3>
          <ul className="mt-1 divide-y divide-line border-y border-line">
            {others.map((device) => (
              <li key={device.id} className="flex flex-wrap items-center justify-between gap-x-6">
                <span>{device.name}</span>
                <button type="button" className="link py-2" disabled={pending} onClick={() => turnOff(device.endpoint, false)}>
                  {pick(lang, { en: "Turn off", bn: "বন্ধ করুন" })}
                  <span className="sr-only">: {device.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="text-soft">
        <a href="/api/reminders/calendar" download className="link">
          {pick(lang, { en: "Put the times in your calendar instead", bn: "বা সময়গুলো calendar-এ বসান" })}
        </a>{" "}
        {pick(lang, {
          en: "An alarm every day, also without internet.",
          bn: "প্রতিদিন alarm বাজবে, internet ছাড়াও।",
        })}
      </p>
    </div>
  );
}
