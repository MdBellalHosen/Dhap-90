import { SubmitButton } from "@/components/submit-button";

import { startAttempt } from "./actions";
import type { Mode, QuestionPaper } from "./types";

export function StartButton({
  testId,
  paper,
  mode,
  part,
  plain = false,
  children,
}: {
  testId: string;
  paper: QuestionPaper;
  mode: Mode;
  /** Leave out for the whole paper. */
  part?: number;
  plain?: boolean;
  children: React.ReactNode;
}) {
  return (
    <form action={startAttempt}>
      <input type="hidden" name="testId" value={testId} />
      <input type="hidden" name="paper" value={paper} />
      <input type="hidden" name="mode" value={mode} />
      {part !== undefined && <input type="hidden" name="part" value={part} />}
      <SubmitButton className={`button ${plain ? "button-plain" : "button-main"}`}>{children}</SubmitButton>
    </form>
  );
}
