"use client";

import { useState } from "react";

/**
 * Saving a result draws the page again, with the questions of the next round in it. This keeps the questions of the
 * round that was just finished until the learner asks for new ones.
 */
export function useHeld<T>(fresh: T): [held: T, renew: () => void] {
  const [held, setHeld] = useState(fresh);
  return [held, () => setHeld(fresh)];
}
