import type { FillExercise, McqExercise } from "./types";
import { courses, lessonById } from "./courses";
import { starterUnits } from "./starter";

/**
 * Level test questions, picked by hand from the unit exams: only ones that make sense
 * without having studied the unit and that have a single clear answer.
 * Written as unit id -> question numbers of that unit's exam.
 */
const PICKS: Record<string, number[]> = {
  // The starter exams are built with three questions that need no sound first.
  ...Object.fromEntries(starterUnits.map((u) => [u.id, [1, 2, 3]])),
  "a1-u1": [3, 8], "a1-u2": [1, 8], "a1-u3": [2, 6], "a1-u4": [1, 5],
  "a1-u5": [2, 4, 5], "a1-u6": [1, 2, 5], "a1-u7": [1, 2, 6], "a1-u8": [2, 5],
  "a1-u9": [1, 2, 5], "a1-u10": [2, 5, 6], "a1-u11": [2, 5], "a1-u12": [2, 5],
  "a1-u13": [1, 2, 5], "a1-u14": [1, 2, 5], "a1-u15": [1, 2, 5], "a1-u16": [1, 2, 5],
  "a2-u1": [1, 3, 5], "a2-u2": [2, 4], "a2-u3": [1, 2, 6], "a2-u4": [1, 2, 6],
  "a2-u5": [2, 4], "a2-u6": [1, 2, 5], "a2-u7": [2], "a2-u8": [1, 2],
  "a2-u9": [1, 2], "a2-u10": [1, 5], "a2-u11": [1, 2, 5], "a2-u12": [2, 4, 5],
  "a2-u13": [2, 4, 5], "a2-u14": [2, 5], "a2-u15": [2, 5], "a2-u16": [2, 5],
  "b1-u1": [1, 2, 5], "b1-u2": [2, 5], "b1-u3": [2, 5], "b1-u4": [1, 2, 4],
  "b1-u5": [2, 5], "b1-u6": [1, 5], "b1-u7": [1, 2, 5], "b1-u8": [2, 5],
  "b1-u9": [1, 2, 5], "b1-u10": [1, 2, 5], "b1-u11": [2, 5], "b1-u12": [1, 2, 5],
  "b1-u13": [1, 2, 5], "b1-u14": [1, 2, 5], "b1-u15": [1, 2, 5], "b1-u16": [1, 2, 5],
  "b2-u1": [1, 2, 5], "b2-u2": [1, 2, 5], "b2-u3": [1, 2, 5], "b2-u4": [1, 2, 4],
  "b2-u5": [2, 5], "b2-u6": [2, 5], "b2-u7": [2], "b2-u8": [1, 4],
  "b2-u9": [1, 2, 5], "b2-u10": [1, 2, 5], "b2-u11": [1, 4, 5, 6], "b2-u12": [1, 2, 5],
  "b2-u13": [1, 2, 5], "b2-u14": [1, 2, 4], "b2-u15": [1, 2, 4], "b2-u16": [1, 2, 4],
  "c1-u1": [1, 2, 4], "c1-u2": [1, 2, 4], "c1-u3": [1, 2, 4], "c1-u4": [1, 4],
  "c1-u5": [1, 4], "c1-u6": [1], "c1-u7": [1, 2, 4], "c1-u8": [2],
  "c1-u9": [1, 2, 4], "c1-u10": [1, 4], "c1-u11": [1, 2, 4], "c1-u12": [1, 2, 4],
  "c1-u13": [1, 4, 9], "c1-u14": [1, 2, 9], "c1-u15": [1, 5, 9], "c1-u16": [1, 5],
  "c2-u1": [1, 2], "c2-u2": [1, 5, 9], "c2-u3": [1, 2, 5], "c2-u4": [1, 2, 5],
  "c2-u5": [1, 5, 9], "c2-u6": [1, 2, 4], "c2-u7": [2, 4], "c2-u8": [1, 4],
  "c2-u9": [1, 4], "c2-u10": [1, 4], "c2-u11": [1, 2], "c2-u12": [1, 4],
  "c2-u13": [2, 4], "c2-u14": [1], "c2-u15": [1, 5], "c2-u16": [1, 5],
};

/** The level test places learners to the nearest group of four units. */
export const UNITS_PER_BAND = 4;

export interface PlacementItem {
  ex: McqExercise | FillExercise;
  unitId: string;
  /** Group of four units the question belongs to, counted from the first starter unit. */
  band: number;
}

export const placementUnits = courses.flatMap((c) => c.units);
export const PLACEMENT_BANDS = placementUnits.length / UNITS_PER_BAND;

export const placementItems: PlacementItem[] = placementUnits.flatMap((u, i) =>
  (PICKS[u.id] ?? []).map((n) => {
    const id = `${u.id}-ex-e${n}`;
    const ex = lessonById[`${u.id}-exam`].exercises.find((e) => e.id === id);
    if (ex?.type !== "mcq" && ex?.type !== "fill") throw new Error(`Level test question ${id} is missing`);
    return { ex, unitId: u.id, band: Math.floor(i / UNITS_PER_BAND) };
  }),
);
