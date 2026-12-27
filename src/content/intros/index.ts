import type { Lesson, LessonGuide } from "../types";
import { a1 } from "./a1";
import { a2 } from "./a2";
import { b1 } from "./b1";
import { b2 } from "./b2";
import { c1 } from "./c1";
import { c2 } from "./c2";
import { extra } from "./extra";
import { parseIntros } from "./parse";

const intros: Record<string, LessonGuide> = Object.assign({}, ...[a1, a2, b1, b2, c1, c2, extra].map(parseIntros));
export const introIds = Object.keys(intros);

/** Adds each lesson's explanation. A lesson that already has a guide keeps it, with the new points after its own. */
export function withIntros(lessons: Lesson[]): Lesson[] {
  return lessons.map((l) => {
    const i = intros[l.id];
    if (!i) return l;
    if (!l.guide) return { ...l, guide: i };
    return {
      ...l,
      guide: {
        points: [...l.guide.points, ...i.points],
        phrases: [...l.guide.phrases, ...i.phrases],
        mistakes: [...(l.guide.mistakes ?? []), ...(i.mistakes ?? [])],
      },
    };
  });
}
