import type { CEFR, Exercise, Feedback, Lesson, LessonGuide, LessonKind, Unit } from "../types";

/**
 * Compact authoring helpers for the extra courses (test prep, conversations, work, …).
 *
 * Ids follow from position: unit "x-toeic-u1", lesson "x-toeic-u1-l1", exercise "x-toeic-u1-l1-e1".
 * Append to a list rather than inserting into it, or saved progress moves to another lesson.
 *
 * Choice questions list the correct option first; the app mixes the order on screen.
 */

export type CourseGroup = "test" | "life" | "stories";

export interface ExtraCourse {
  id: string;
  group: CourseGroup;
  title: string;
  titleKo: string;
  description: string;
  units: Unit[];
}

type Draft<T = Exercise> = T extends Exercise ? Omit<T, "id" | "tags"> & { skill?: string } : never;
type Req = [pattern: string, label: string];
type Opt = [text: string, why: string];

/** Feedback: why it is right · the rule · what to do next time · one more example (English, Korean). */
export const f = (explain: string, rule: string, tip: string, en: string, ko: string): Feedback => ({ explain, rule, tip, extra: { en, ko } });

const reqs = (r: Req[]) => r.map(([pattern, label]) => ({ pattern, label }));
const opts = (o: Opt[]) => o.map(([text, why]) => ({ text, why }));

/** Multiple choice. */
export const mc = (prompt: string, options: Opt[], feedback: Feedback): Draft => ({ type: "mcq", prompt, options: opts(options), answer: 0, feedback });
/** Gap fill: one "___" in the sentence. Traps explain likely wrong answers. */
export const fill = (sentence: string, answers: string[], feedback: Feedback, traps?: Record<string, string>, hint?: string): Draft => ({ type: "fill", sentence, answers, traps, hint, feedback });
/** Put the words in order. Use " / " to keep words together: "Could I / have / the bill?" */
export const ord = (ko: string, en: string, feedback: Feedback): Draft => {
  const chunks = en.includes(" / ") ? en.split(" / ") : en.split(" ");
  return { type: "order", ko, words: chunks, answers: [chunks.join(" ")], feedback };
};
/** Korean → English. */
export const ke = (source: string, answers: string[], feedback: Feedback): Draft => ({ type: "translate", direction: "ko-en", source, answers, feedback });
/** Correct the sentence. */
export const fix = (sentence: string, answers: string[], feedback: Feedback): Draft => ({ type: "correct", sentence, answers, feedback });
/** Rewrite the sentence as instructed. */
export const tf = (instruction: string, source: string, answers: string[], feedback: Feedback): Draft => ({ type: "transform", instruction, source, answers, feedback });
/** Listen and choose. Put each speaker on a new line ("M: …\nW: …") to get two voices. */
export const ln = (audio: string, question: string, options: string[], feedback: Feedback): Draft => ({ type: "listen", mode: "choose", audio, question, options, answers: [options[0]], skill: "listening", feedback });
/** Listen and type. */
export const lt = (audio: string, feedback: Feedback, more: string[] = []): Draft => ({ type: "listen", mode: "type", audio, answers: [audio, ...more], skill: "listening", feedback });
/** Listen and repeat aloud. */
export const sr = (target: string, feedback: Feedback): Draft => ({ type: "speak", mode: "repeat", target, skill: "speaking", feedback });
/** Answer a spoken question. The model answer is the extra example in the feedback. */
export const sp = (target: string, promptKo: string, requirements: Req[], feedback: Feedback): Draft => ({ type: "speak", mode: "respond", target, promptKo, requirements: reqs(requirements), skill: "speaking", feedback });
/** Read a passage and choose. */
export const rd = (passage: string, question: string, options: Opt[], feedback: Feedback): Draft => ({ type: "read", passage, question, options: opts(options), answer: 0, skill: "reading", feedback });
/** Write a text. */
export const wr = (prompt: string, promptKo: string, minWords: number, requirements: Req[], sample: string, feedback: Feedback): Draft => ({ type: "write", prompt, promptKo, minWords, requirements: reqs(requirements), sample, skill: "writing", feedback });

/** What to read before the exercises: a few points, then phrases to listen to. */
export const guide = (points: [heading: string, body: string][], phrases: [en: string, ko: string][]): LessonGuide => ({
  points: points.map(([heading, body]) => ({ heading, body })),
  phrases: phrases.map(([en, ko]) => ({ en, ko })),
});

interface LessonDraft {
  kind: LessonKind;
  title: string;
  titleKo: string;
  objective: string;
  guide: LessonGuide;
  exercises: Draft[];
}
export const les = (kind: LessonKind, title: string, titleKo: string, objective: string, g: LessonGuide, exercises: Draft[]): LessonDraft => ({ kind, title, titleKo, objective, guide: g, exercises });

interface UnitDraft {
  title: string;
  titleKo: string;
  objective: string;
  level: CEFR;
  lessons: LessonDraft[];
}
export const unit = (level: CEFR, title: string, titleKo: string, objective: string, lessons: LessonDraft[]): UnitDraft => ({ level, title, titleKo, objective, lessons });

const DIFFICULTY: Record<CEFR, Lesson["difficulty"]> = { A0: 1, A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 5 };

export function course(id: string, group: CourseGroup, title: string, titleKo: string, description: string, units: UnitDraft[]): { course: ExtraCourse; lessons: Lesson[] } {
  const lessons: Lesson[] = [];
  const built = units.map((u, ui): Unit => {
    const unitId = `x-${id}-u${ui + 1}`;
    const own = u.lessons.map((l, li): Lesson => {
      const lessonId = `${unitId}-l${li + 1}`;
      return {
        id: lessonId, unitId, kind: l.kind, title: l.title, titleKo: l.titleKo, objective: l.objective, guide: l.guide,
        difficulty: DIFFICULTY[u.level], passAccuracy: 0.6,
        exercises: l.exercises.map(({ skill, ...e }, ei) => ({ ...e, id: `${lessonId}-e${ei + 1}`, tags: [`course:${unitId}`, ...(skill ? [skill] : [])] }) as Exercise),
      };
    });
    lessons.push(...own);
    return {
      id: unitId, level: u.level, index: ui + 1, title: u.title, titleKo: u.titleKo, objective: u.objective,
      lessonIds: own.map((l) => l.id),
      planned: own.map((l, li) => ({ id: l.id, unitId, slot: `l${li + 1}`, kind: l.kind, title: l.title, titleKo: l.titleKo })),
    };
  });
  return { course: { id, group, title, titleKo, description, units: built }, lessons };
}
