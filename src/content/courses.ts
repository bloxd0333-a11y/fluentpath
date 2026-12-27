import type { CEFR, Course, Lesson, Unit } from "./types";
import { extraLessons } from "./extra";
import { extraCourses, extraCourseLessons } from "./extra-courses";
import type { ExtraCourse } from "./extra-courses/build";
import { withIntros } from "./intros";
import { starterLessons, starterUnits } from "./starter";
import { blueprint, plannedById, PLANNED_TOTAL } from "./blueprint";
import { a1Unit1 } from "./lessons/a1-unit1";
import { a1Unit2 } from "./lessons/a1-unit2";
import { b1Unit4 } from "./lessons/b1-unit4";
import { b1Unit4More } from "./lessons/b1-unit4-more";
import { a1Unit1More } from "./lessons/a1-unit1-more";
import { a1Unit2More } from "./lessons/a1-unit2-more";
import { a2Unit1 } from "./lessons/a2-unit1";
import { a2Unit2 } from "./lessons/a2-unit2";
import { a2Unit3 } from "./lessons/a2-unit3";
import { a2Unit4 } from "./lessons/a2-unit4";
import { a2Unit5 } from "./lessons/a2-unit5";
import { a2Unit6 } from "./lessons/a2-unit6";
import { a2Unit7 } from "./lessons/a2-unit7";
import { a2Unit8 } from "./lessons/a2-unit8";
import { a2Unit9 } from "./lessons/a2-unit9";
import { a2Unit10 } from "./lessons/a2-unit10";
import { a2Unit11 } from "./lessons/a2-unit11";
import { a2Unit12 } from "./lessons/a2-unit12";
import { a2Unit13 } from "./lessons/a2-unit13";
import { a2Unit14 } from "./lessons/a2-unit14";
import { a2Unit15 } from "./lessons/a2-unit15";
import { a2Unit16 } from "./lessons/a2-unit16";
import { a1Unit3 } from "./lessons/a1-unit3";
import { a1Unit4 } from "./lessons/a1-unit4";
import { a1Unit5 } from "./lessons/a1-unit5";
import { a1Unit6 } from "./lessons/a1-unit6";
import { a1Unit7 } from "./lessons/a1-unit7";
import { a1Unit8 } from "./lessons/a1-unit8";
import { a1Unit9 } from "./lessons/a1-unit9";
import { a1Unit10 } from "./lessons/a1-unit10";
import { a1Unit11 } from "./lessons/a1-unit11";
import { a1Unit12 } from "./lessons/a1-unit12";
import { a1Unit13 } from "./lessons/a1-unit13";
import { a1Unit14 } from "./lessons/a1-unit14";
import { a1Unit15 } from "./lessons/a1-unit15";
import { a1Unit16 } from "./lessons/a1-unit16";
import { b1Unit1 } from "./lessons/b1-unit1";
import { b1Unit2 } from "./lessons/b1-unit2";
import { b1Unit3 } from "./lessons/b1-unit3";
import { b1Unit5 } from "./lessons/b1-unit5";
import { b1Unit6 } from "./lessons/b1-unit6";
import { b1Unit7 } from "./lessons/b1-unit7";
import { b1Unit8 } from "./lessons/b1-unit8";
import { b1Unit9 } from "./lessons/b1-unit9";
import { b1Unit10 } from "./lessons/b1-unit10";
import { b1Unit11 } from "./lessons/b1-unit11";
import { b1Unit12 } from "./lessons/b1-unit12";
import { b1Unit13 } from "./lessons/b1-unit13";
import { b1Unit14 } from "./lessons/b1-unit14";
import { b1Unit15 } from "./lessons/b1-unit15";
import { b1Unit16 } from "./lessons/b1-unit16";
import { b2Unit1 } from "./lessons/b2-unit1";
import { b2Unit2 } from "./lessons/b2-unit2";
import { b2Unit3 } from "./lessons/b2-unit3";
import { b2Unit4 } from "./lessons/b2-unit4";
import { b2Unit5 } from "./lessons/b2-unit5";
import { b2Unit6 } from "./lessons/b2-unit6";
import { b2Unit7 } from "./lessons/b2-unit7";
import { b2Unit8 } from "./lessons/b2-unit8";
import { b2Unit9 } from "./lessons/b2-unit9";
import { b2Unit10 } from "./lessons/b2-unit10";

/** The A1–C2 curriculum. */
export const coreLessons: Lesson[] = [...a1Unit1, ...a1Unit1More, ...a1Unit2, ...a1Unit2More, ...a1Unit3, ...a1Unit4, ...a1Unit5, ...a1Unit6, ...a1Unit7, ...a1Unit8, ...a1Unit9, ...a1Unit10, ...a1Unit11, ...a1Unit12, ...a1Unit13, ...a1Unit14, ...a1Unit15, ...a1Unit16, ...a2Unit1, ...a2Unit2, ...a2Unit3, ...a2Unit4, ...a2Unit5, ...a2Unit6, ...a2Unit7, ...a2Unit8, ...a2Unit9, ...a2Unit10, ...a2Unit11, ...a2Unit12, ...a2Unit13, ...a2Unit14, ...a2Unit15, ...a2Unit16, ...b1Unit1, ...b1Unit2, ...b1Unit3, ...b1Unit4, ...b1Unit4More, ...b1Unit5, ...b1Unit6, ...b1Unit7, ...b1Unit8, ...b1Unit9, ...b1Unit10, ...b1Unit11, ...b1Unit12, ...b1Unit13, ...b1Unit14, ...b1Unit15, ...b1Unit16, ...b2Unit1, ...b2Unit2, ...b2Unit3, ...b2Unit4, ...b2Unit5, ...b2Unit6, ...b2Unit7, ...b2Unit8, ...b2Unit9, ...b2Unit10, ...extraLessons];
/** Every playable lesson: the starter level, the curriculum and the extra courses. */
export const lessons: Lesson[] = withIntros([...starterLessons, ...coreLessons, ...extraCourseLessons]);
export const lessonById: Record<string, Lesson> = Object.fromEntries(lessons.map((l) => [l.id, l]));

const LEVEL_META: Record<CEFR, { name: string; nameKo: string; description: string }> = {
  A0: { name: "Starter", nameKo: "왕초보", description: "영어가 처음이라면 여기서. 알파벳부터 첫 대화까지" },
  A1: { name: "Beginner", nameKo: "입문", description: "기초 어휘, 자기소개, 간단한 문장" },
  A2: { name: "Elementary", nameKo: "초급", description: "일상 대화, 과거와 미래, 기본 문법" },
  B1: { name: "Intermediate", nameKo: "중급", description: "복잡한 문장, 의견 표현, 실용적 의사소통" },
  B2: { name: "Upper Intermediate", nameKo: "중상급", description: "고급 문법, 유창한 토론, 학술적 글쓰기" },
  C1: { name: "Advanced", nameKo: "고급", description: "섬세한 어휘, 세련된 글쓰기와 의사소통" },
  C2: { name: "Mastery", nameKo: "최상급", description: "원어민 수준의 이해, 정밀하고 세련된 표현" },
};

export const LEVELS: CEFR[] = ["A0", "A1", "A2", "B1", "B2", "C1", "C2"];

export const courses: Course[] = LEVELS.map((level) => {
  const units: Unit[] = level === "A0" ? starterUnits : blueprint
    .filter((b) => b.level === level)
    .map((b) => ({
      id: b.id, level, index: b.index, title: b.title, titleKo: b.titleKo, objective: b.objective,
      // Authored lessons in slot order; unwritten slots stay out so they never block unlocking.
      lessonIds: b.lessons.filter((p) => lessonById[p.id]).map((p) => p.id),
      planned: b.lessons,
    }));
  return { level, ...LEVEL_META[level], units };
});

/** Authored curriculum lessons, counted against the 1,028-lesson map. */
export const AUTHORED_TOTAL = coreLessons.filter((l) => plannedById[l.id]).length;
export { PLANNED_TOTAL, extraCourses };

export const unitById: Record<string, Unit> = Object.fromEntries(
  [...courses, ...extraCourses].flatMap((c) => c.units).map((u) => [u.id, u]),
);

/** The extra course a unit belongs to, or undefined for units of the curriculum. */
export const extraCourseByUnit: Record<string, ExtraCourse | undefined> = Object.fromEntries(
  extraCourses.flatMap((c) => c.units.map((u) => [u.id, c])),
);
export type { ExtraCourse };

export function courseOf(level: CEFR): Course {
  return courses.find((c) => c.level === level)!;
}
