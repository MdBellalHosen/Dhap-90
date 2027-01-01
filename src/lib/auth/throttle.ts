export const MAX_FAILURES = 5;
export const WINDOW_MS = 15 * 60_000;

/**
 * Five wrong passwords within 15 minutes lock sign-in for 15 minutes,
 * counted from the last one. `failures` is newest first.
 */
export function lockedUntil(failures: Date[], now: Date): Date | null {
  const newest = failures[0];
  const fifth = failures[MAX_FAILURES - 1];
  if (!newest || !fifth) return null;
  if (newest.getTime() - fifth.getTime() > WINDOW_MS) return null;
  const until = new Date(newest.getTime() + WINDOW_MS);
  return until > now ? until : null;
}
