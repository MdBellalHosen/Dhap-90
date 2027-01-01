import { SubmitButton } from "@/components/submit-button";
import type { Mode } from "@/features/tests/types";

import { startWork } from "./actions";

/** Starts Writing or Speaking: give a test, or the tasks themselves. */
export function StartWork({
  paper,
  mode,
  testId,
  prompts = [],
  parts = [],
  plain = false,
  children,
}: {
  paper: "writing" | "speaking";
  mode: Mode;
  testId?: string;
  prompts?: string[];
  parts?: number[];
  plain?: boolean;
  children: React.ReactNode;
}) {
  return (
    <form action={startWork}>
      <input type="hidden" name="paper" value={paper} />
      <input type="hidden" name="mode" value={mode} />
      {testId && <input type="hidden" name="testId" value={testId} />}
      {prompts.map((id) => (
        <input key={id} type="hidden" name="prompt" value={id} />
      ))}
      {parts.map((part) => (
        <input key={part} type="hidden" name="part" value={part} />
      ))}
      <SubmitButton className={`button ${plain ? "button-plain" : "button-main"}`}>{children}</SubmitButton>
    </form>
  );
}
