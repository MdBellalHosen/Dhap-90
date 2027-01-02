/** One way to get an answer. Gives null when it did not work out, and stops when the signal says so. */
export type Try<T> = (signal: AbortSignal) => Promise<T | null>;

/**
 * `tries` may still grow while this runs: a try that wants another turn puts itself at the end.
 * Asks one after another, but never sits waiting for a slow one. A failure starts the next at once, and after `patience`
 * ms of silence the next starts beside it. The first good answer wins, and the others are stopped.
 */
export function relay<T>(tries: Try<T>[], patience: number, whole: number): Promise<T | null> {
  return new Promise((resolve) => {
    const stop = new AbortController();
    const running = new Set<Promise<void>>();
    let next = 0;
    let over = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const finish = (value: T | null) => {
      if (over) return;
      over = true;
      clearTimeout(timer);
      clearTimeout(end);
      stop.abort();
      // The stopped ones still write down that they were asked.
      void Promise.allSettled(running).then(() => resolve(value));
    };
    const end = setTimeout(() => finish(null), whole);

    const start = () => {
      clearTimeout(timer);
      const one = tries[next++];
      if (!one) {
        if (running.size === 0) finish(null);
        return;
      }
      const run: Promise<void> = one(stop.signal)
        .catch(() => null)
        .then((value) => {
          running.delete(run);
          if (over) return;
          if (value !== null) finish(value);
          else start();
        });
      running.add(run);
      if (next < tries.length) timer = setTimeout(start, patience);
    };
    start();
  });
}

/** A pause that ends early when nobody needs it any more. */
export const pause = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve) => {
    if (signal.aborted) return resolve();
    const done = () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", done);
      resolve();
    };
    const timer = setTimeout(done, ms);
    signal.addEventListener("abort", done);
  });
