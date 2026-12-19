import type { GrammarTopic, Lesson, PronunciationTopic, VocabEntry } from "./types";
import { units } from "./units";

/** Content for units written after B2 Unit 10: each unit file carries its lessons and the topics they teach. */
export interface UnitContent {
  lessons: Lesson[];
  grammar: GrammarTopic[];
  pron: PronunciationTopic[];
  vocab: VocabEntry[];
}

export const extraLessons: Lesson[] = units.flatMap((u) => u.lessons);
export const extraGrammar: GrammarTopic[] = units.flatMap((u) => u.grammar);
export const extraPron: PronunciationTopic[] = units.flatMap((u) => u.pron);
export const extraVocab: VocabEntry[] = units.flatMap((u) => u.vocab);
