import type { UserSettings } from "@/features/settings/types";

export type Check = NonNullable<UserSettings["checked"]>[string];

/** "old": somebody checked it, but the test has changed since. */
export type CheckState = "none" | "checked" | "old";

export function checkState(check: Check | undefined, code: string | undefined): CheckState {
  if (!check) return "none";
  return check.code === code ? "checked" : "old";
}

export function countChecked(checked: UserSettings["checked"], codes: Map<string, string>, ids: string[]): number {
  return ids.filter((id) => checkState(checked?.[id], codes.get(id)) === "checked").length;
}
