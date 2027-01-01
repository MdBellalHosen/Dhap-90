"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton({
  children,
  className = "button button-main",
  name,
  value,
}: {
  children: React.ReactNode;
  className?: string;
  /** Sent with the form when this is the button that was pressed. */
  name?: string;
  value?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" name={name} value={value} disabled={pending} aria-busy={pending} className={className}>
      {children}
    </button>
  );
}
