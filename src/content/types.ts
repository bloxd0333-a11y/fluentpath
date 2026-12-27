import type { PlannedLesson } from "./blueprint";
// Content model for FluentPath. All teaching content is authored here as typed data,
// rendered by the app, and exported to the database by scripts/generate-seed.ts.

/** A0 is the starter level, before the CEFR scale: learners who have never met English. */
export type CEFR = "A0" | "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type Skill =
  | "grammar"
  | "vocabulary"
  | "pronunciation"
  | "reading"
  | "listening"
  | "writing"
  | "speaking";

export interface Example {
  en: string;
  ko: string;
  /** Why the target grammar is used here (Korean). */
  note: string;
}

export interface Mistake {
  wrong: string;
  right: string;
  why: string;
}

export interface GrammarTopic {
  id: string;
  level: CEFR;
  title: string;
  titleKo: string;
  /** A. 개념 소개 */
  concept: string;
  /** B. 문장 구조 */
  structure: {
    formulas: string[];
    parts: { label: string; ko: string }[];
    wordOrder: string;
  };
  /** C. 상세 설명 — sections of roughly 200–300+ Korean words in total. */
  explanation: { heading: string; body: string }[];
  /** D. 예문 (5+) */
  examples: Example[];
  /** E. 자주 하는 실수 (3+) */
  mistakes: Mistake[];
  /** F. 비교 */
  comparison: { title: string; rows: { a: string; b: string }[]; headers: [string, string]; summary: string };
}

export interface VocabEntry {
  id: string;
  word: string;
  ko: string;
  ipa: string;
  pos: string;
  level: CEFR;
  examples: { en: string; ko: string }[];
  synonyms: string[];
  antonyms: string[];
  collocations: string[];
  mistake?: string;
  usage: string;
  register?: string;
}

export interface PronunciationTopic {
  id: string;
  level: CEFR;
  title: string;
  titleKo: string;
  sounds: { symbol: string; label: string }[];
  mouth: string;
  voicing: string;
  koreanDifficulty: string;
  stress: string;
  linking: string;
  intonation: string;
  examples: { word: string; ipa: string; ko: string }[];
}

/** Feedback shown after every answer: never just "correct/incorrect". */
export interface Feedback {
  /** Why the correct answer is correct (Korean). */
  explain: string;
  /** Rule being tested (short). */
  rule: string;
  /** How to avoid the mistake next time (Korean). */
  tip: string;
  /** One additional example. */
  extra: { en: string; ko: string };
}

interface ExerciseBase {
  id: string;
  /** Skill / grammar-topic tag for weakness tracking, e.g. "grammar:present-perfect". */
  tags: string[];
  feedback: Feedback;
}

export interface McqExercise extends ExerciseBase {
  type: "mcq";
  prompt: string;
  promptKo?: string;
  options: { text: string; why: string }[];
  answer: number;
}

export interface FillExercise extends ExerciseBase {
  type: "fill";
  /** Sentence with a single "___" gap. */
  sentence: string;
  hint?: string;
  answers: string[];
  /** Specific explanations for frequent wrong answers. */
  traps?: Record<string, string>;
}

export interface OrderExercise extends ExerciseBase {
  type: "order";
  ko: string;
  words: string[];
  answers: string[];
  /** The tiles are the letters of one word. */
  spell?: true;
}

export interface TranslateExercise extends ExerciseBase {
  type: "translate";
  direction: "ko-en" | "en-ko";
  source: string;
  answers: string[];
}

export interface CorrectExercise extends ExerciseBase {
  type: "correct";
  sentence: string;
  answers: string[];
}

export interface TransformExercise extends ExerciseBase {
  type: "transform";
  instruction: string;
  source: string;
  answers: string[];
}

export interface ListenExercise extends ExerciseBase {
  type: "listen";
  /** Text spoken with text-to-speech. */
  audio: string;
  mode: "type" | "choose";
  /** What to listen for ("choose"). Without one, the learner picks what they heard. */
  question?: string;
  options?: string[];
  answers: string[];
  /** Why each wrong option is wrong. */
  notes?: Record<string, string>;
}

export interface SpeakExercise extends ExerciseBase {
  type: "speak";
  /** Pronunciation drill (repeat) or speaking prompt (respond). */
  mode: "repeat" | "respond";
  target: string;
  promptKo?: string;
  /** For "respond": words/patterns an acceptable answer must contain. */
  requirements?: { pattern: string; label: string }[];
}

export interface ReadExercise extends ExerciseBase {
  type: "read";
  passage: string;
  question: string;
  options: { text: string; why: string }[];
  answer: number;
}

export interface WriteExercise extends ExerciseBase {
  type: "write";
  prompt: string;
  promptKo: string;
  minWords: number;
  requirements: { pattern: string; label: string }[];
  sample: string;
}

export type Exercise =
  | McqExercise
  | FillExercise
  | OrderExercise
  | TranslateExercise
  | CorrectExercise
  | TransformExercise
  | ListenExercise
  | SpeakExercise
  | ReadExercise
  | WriteExercise;

export type LessonKind =
  | "grammar"
  | "vocabulary"
  | "pronunciation"
  | "reading"
  | "listening"
  | "writing"
  | "speaking"
  | "exam";

/** The teaching page shown before a lesson's exercises: explains in Korean what the exercises will ask for. */
export interface LessonGuide {
  /** The explanation, one idea per point. */
  points: { heading: string; body: string }[];
  /** English to know before starting, playable. `note` says when or why to use it. */
  phrases: { en: string; ko: string; note?: string }[];
  /** Mistakes Korean speakers often make with this lesson's content. */
  mistakes?: Mistake[];
}

export interface Lesson {
  id: string;
  unitId: string;
  kind: LessonKind;
  title: string;
  titleKo: string;
  objective: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  grammarTopicId?: string;
  vocabIds?: string[];
  pronunciationId?: string;
  guide?: LessonGuide;
  exercises: Exercise[];
  /** Completion criterion: minimum accuracy (0–1) to pass. */
  passAccuracy: number;
}

export interface Unit {
  id: string;
  level: CEFR;
  index: number;
  title: string;
  titleKo: string;
  objective: string;
  /** Lessons authored so far. Units with none are shown as "in preparation". */
  lessonIds: string[];
  /** Every lesson in the curriculum map for this unit, written or not. */
  planned: PlannedLesson[];
}

export interface Course {
  level: CEFR;
  name: string;
  nameKo: string;
  description: string;
  units: Unit[];
}
