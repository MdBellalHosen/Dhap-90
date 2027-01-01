"use client";

import { useActionState } from "react";

import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";
import { type Lang, pick } from "@/lib/i18n";

import { signIn } from "./actions";

export function LoginForm({ lang }: { lang: Lang }) {
  const [state, action] = useActionState(signIn, { email: "" });
  return (
    <form action={action} className="grid max-w-md gap-4">
      <label>
        <span className="mb-1 block font-semibold">Email</span>
        <input
          type="email"
          name="email"
          autoComplete="username"
          defaultValue={state.email}
          required
          className="field"
        />
      </label>
      <label>
        <span className="mb-1 block font-semibold">Password</span>
        <input type="password" name="password" autoComplete="current-password" required className="field" />
      </label>
      <FormMessage lang={lang} state={state} />
      <SubmitButton className="button button-main justify-self-start">
        {pick(lang, { en: "Sign in", bn: "Sign in করুন" })}
      </SubmitButton>
    </form>
  );
}
