import type { Prompt } from "@/features/prompts/types";

import { LETTERS } from "./letters";
import { TOPICS_1 } from "./speaking-1";
import { CARDS } from "./speaking-2";
import { TASK_1 } from "./writing-1";
import { TASK_2 } from "./writing-2";

/** Every Writing task, Speaking topic and cue card. */
export const PROMPTS: Prompt[] = [...TASK_1, ...LETTERS, ...TASK_2, ...TOPICS_1, ...CARDS];
