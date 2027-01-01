import type { Lesson } from "@/features/lessons/types";

import { GRAMMAR_01 } from "./grammar-01";
import { MODULE_0 } from "./module-0";
import { SKILLS_01 } from "./skills-01";

/** Every lesson, in the order it is taken. */
export const LESSONS: Lesson[] = [...MODULE_0, ...GRAMMAR_01, ...SKILLS_01];
