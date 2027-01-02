import type { Lesson } from "@/features/lessons/types";

import { ADVANCED } from "./advanced";
import { GRAMMAR_01 } from "./grammar-01";
import { GRAMMAR_02 } from "./grammar-02";
import { GRAMMAR_03 } from "./grammar-03";
import { GRAMMAR_04 } from "./grammar-04";
import { GRAMMAR_05 } from "./grammar-05";
import { GRAMMAR_06 } from "./grammar-06";
import { GRAMMAR_07 } from "./grammar-07";
import { GRAMMAR_08 } from "./grammar-08";
import { GRAMMAR_09 } from "./grammar-09";
import { GRAMMAR_10 } from "./grammar-10";
import { GRAMMAR_11 } from "./grammar-11";
import { GRAMMAR_12 } from "./grammar-12";
import { GRAMMAR_MORE_1 } from "./grammar-more-1";
import { GRAMMAR_MORE_2 } from "./grammar-more-2";
import { MODULE_0 } from "./module-0";
import { SKILLS_01 } from "./skills-01";
import { SKILLS_02 } from "./skills-02";
import { SKILLS_03 } from "./skills-03";
import { SKILLS_04 } from "./skills-04";
import { SKILLS_GT } from "./skills-gt";

const GRAMMAR = [GRAMMAR_01, GRAMMAR_02, GRAMMAR_03, GRAMMAR_04, GRAMMAR_05, GRAMMAR_06, GRAMMAR_07, GRAMMAR_08, GRAMMAR_09, GRAMMAR_10, GRAMMAR_11, GRAMMAR_12, GRAMMAR_MORE_1, GRAMMAR_MORE_2].flat();

/** Every lesson, in the order it is taken. */
export const LESSONS: Lesson[] = [...MODULE_0, ...GRAMMAR, ...SKILLS_01, ...SKILLS_02, ...SKILLS_03, ...SKILLS_04, ...SKILLS_GT, ...ADVANCED];
