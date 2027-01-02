import { z } from "zod";

import { isDateString } from "@/lib/dates";
import type { Text } from "@/lib/i18n";

import { type SettingsInput, TARGET_BANDS } from "./types";

const schema = z.object({
  targetBand: z.coerce.number().refine((value) => TARGET_BANDS.includes(value)),
  dayLength: z.enum(["full", "short"]),
  exam: z.enum(["academic", "general"]),
  examDate: z
    .string()
    .refine((value) => value === "" || isDateString(value))
    .transform((value) => value || null),
});

export function readSettings(form: FormData): { value: SettingsInput } | { error: Text } {
  const result = schema.safeParse({
    targetBand: form.get("targetBand"),
    dayLength: form.get("dayLength"),
    exam: form.get("exam"),
    examDate: form.get("examDate") ?? "",
  });
  if (result.success) return { value: result.data };
  return {
    error: {
      en: "Choose the version of the exam, a target band and a day length. Leave the exam date empty if you have not booked.",
      bn: "পরীক্ষার ধরন, লক্ষ্যের band আর দিনের সময় বাছুন। পরীক্ষা book না করলে তারিখ খালি রাখুন।",
    },
  };
}
