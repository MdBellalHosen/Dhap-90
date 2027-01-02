/* The 90 days as a strip of Jamdani cloth. Each motif stands on a grid of 9 by 9 squares. */

export type WovenDay = { dayNo: number; done: boolean; test: boolean };

/** A diamond in steps, with a small one left open in the middle. */
const DIAMOND =
  "M4 0h1v1h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1h1v-1h1v-1h1v-1h1zM4 3v1h-1v1h1v1h1v-1h1v-1h-1v-1z";
/** A star, for the days with a test. */
const STAR = "M3 3h3v3h-3zM4 0h1v2h-1zM4 7h1v2h-1zM0 4h2v1h-2zM7 4h2v1h-2zM1 1h2v2h-2zM6 1h2v2h-2zM1 6h2v2h-2zM6 6h2v2h-2z";
/** Not woven yet: only the crossing of the threads. */
const CROSS = "M4 3h1v1h1v1h-1v1h-1v-1h-1v-1h1z";

/** Decoration for a place that says the same in words. */
export function Weave({ days, today }: { days: WovenDay[]; today?: number | null }) {
  return (
    <span className="weave" aria-hidden="true">
      {days.map((day) => {
        const now = day.dayNo === today;
        return (
          <svg key={day.dayNo} viewBox="0 0 9 9" className={now ? "weave-today" : day.done ? "weave-done" : undefined}>
            <path fillRule="evenodd" d={day.test ? STAR : day.done || now ? DIAMOND : CROSS} />
          </svg>
        );
      })}
    </span>
  );
}

/** The mark of the app: one diamond. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 9 9" aria-hidden="true" className={className}>
      <path fillRule="evenodd" d={DIAMOND} className="fill-current" />
    </svg>
  );
}
