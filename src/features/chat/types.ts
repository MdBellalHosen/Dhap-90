import type { Text } from "@/lib/i18n";

/** One thing the assistant did, or offers to do, shown under its message. */
export type ChatAction = {
  name: string;
  label: Text;
  /**
   * done: changed, and it can be undone. waiting: shown first, saved when the learner says so.
   * saved and dropped: what the learner decided. failed: it did not work.
   */
  state: "done" | "undone" | "waiting" | "saved" | "dropped" | "failed";
  /** In change_log, once something has changed. */
  change?: number;
  /** For a waiting action: what would be saved. */
  args?: unknown;
  /** Lines that show what it is before it is saved. */
  preview?: string[];
  href?: string;
};
