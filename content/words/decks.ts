import { ACADEMIC_ADJECTIVES, ACADEMIC_ADJECTIVES_2 } from "./deck-adjectives";
import { CAMPUS, WEATHER } from "./deck-campus";
import { BODY, SERVICES } from "./deck-daily";
import { EXACT, TASK_ONE } from "./deck-exact";
import { ADVERBS, LINKERS } from "./deck-linking";
import { ACADEMIC_NOUNS, ACADEMIC_NOUNS_2 } from "./deck-nouns";
import { MIND, PAST } from "./deck-past";
import { HOME, PEOPLE } from "./deck-people";
import { MEASURES, PLACES } from "./deck-places";
import { LIFE, PLANET } from "./deck-science";
import { BUSINESS, SOCIETY } from "./deck-society";
import { MATERIALS, NATURAL, PHRASAL_VERBS } from "./deck-talking";
import { ACADEMIC_VERBS, ACADEMIC_VERBS_2 } from "./deck-verbs";

/** The words of each deck in src/features/words/decks.ts, in three sets of twenty. */
export const DECK_TEXTS: Record<string, string> = {
  people: PEOPLE,
  home: HOME,
  places: PLACES,
  measures: MEASURES,
  services: SERVICES,
  body: BODY,
  campus: CAMPUS,
  weather: WEATHER,
  linkers: LINKERS,
  adverbs: ADVERBS,
  phrasal: PHRASAL_VERBS,
  "verbs-1": ACADEMIC_VERBS,
  "nouns-1": ACADEMIC_NOUNS,
  "adjectives-1": ACADEMIC_ADJECTIVES,
  "task-one": TASK_ONE,
  business: BUSINESS,
  society: SOCIETY,
  planet: PLANET,
  life: LIFE,
  past: PAST,
  mind: MIND,
  materials: MATERIALS,
  natural: NATURAL,
  exact: EXACT,
  "verbs-2": ACADEMIC_VERBS_2,
  "nouns-2": ACADEMIC_NOUNS_2,
  "adjectives-2": ACADEMIC_ADJECTIVES_2,
};
