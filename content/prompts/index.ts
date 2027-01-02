import type { Prompt } from "@/features/prompts/types";

import { FULL_CARDS, FULL_LETTERS, FULL_TASK_1, FULL_TASK_2, FULL_TOPICS } from "./full-5-8";
import { LETTERS } from "./letters";
import { TOPICS_1 } from "./speaking-1";
import { CARDS } from "./speaking-2";
import { TASK_1 } from "./writing-1";
import { TASK_2 } from "./writing-2";

/** Every Writing task, Speaking topic and cue card. */
export const PROMPTS: Prompt[] = [
  ...TASK_1, ...FULL_TASK_1, ...LETTERS, ...FULL_LETTERS, ...TASK_2, ...FULL_TASK_2, ...TOPICS_1, ...FULL_TOPICS, ...CARDS, ...FULL_CARDS,
];
