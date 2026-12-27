import { describe, expect, it } from "vitest";
import { courses, lessonById, unitById } from "@/content/courses";
import { PLACEMENT_BANDS, UNITS_PER_BAND, placementItems, placementUnits } from "@/content/placement";
import { MAX_QUESTIONS, MIN_QUESTIONS, nextQuestion, startUnit, type PlacementAnswer } from "./placement";
import { applyPlacement, chooseLevel, completeLesson, initialState, isLessonUnlocked, isSkipTest, isUnitDone, isUnitUnlocked, migrate, nextLesson, unitSkip, type ProgressState } from "./progress";
import { mergeStates } from "./merge";
import { skipTestExercises } from "./practice";

const NOW = new Date("2026-12-27T10:00:00").getTime();

function take(seed: string, answer: (band: number, type: string) => { correct: boolean; unsure?: boolean }) {
  const answers: PlacementAnswer[] = [];
  for (let item = nextQuestion(answers, seed); item; item = nextQuestion(answers, seed)) {
    const a = answer(item.band, item.ex.type);
    answers.push({ item, correct: a.correct, unsure: a.unsure ?? false });
  }
  return { answers, band: placementUnits.indexOf(startUnit(answers)) / UNITS_PER_BAND };
}

describe("level test", () => {
  it("has enough questions for every group of units", () => {
    for (let b = 0; b < PLACEMENT_BANDS; b++) expect(placementItems.filter((i) => i.band === b).length, `band ${b}`).toBeGreaterThanOrEqual(6);
    expect(new Set(placementItems.map((i) => i.ex.id)).size).toBe(placementItems.length);
  });

  it("starts a complete beginner at the first unit and an expert at the last group", () => {
    expect(take("x", () => ({ correct: false, unsure: true })).band).toBe(0);
    expect(take("x", () => ({ correct: false })).band).toBe(0);
    expect(take("x", () => ({ correct: true })).band).toBe(PLACEMENT_BANDS - 1);
  });

  it("finds a steady learner's group, within one, in a short test without repeats", () => {
    for (let real = 0; real < PLACEMENT_BANDS; real++) {
      const { answers, band } = take(`s${real}`, (b) => ({ correct: b < real }));
      expect(Math.abs(band - real), `should be ${real}, got ${band}`).toBeLessThanOrEqual(1);
      expect(answers.length).toBeGreaterThanOrEqual(MIN_QUESTIONS);
      expect(answers.length).toBeLessThanOrEqual(MAX_QUESTIONS);
      expect(new Set(answers.map((a) => a.item.ex.id)).size).toBe(answers.length);
    }
  });

  it("stays close when learners guess and slip", () => {
    let x = 7;
    const rnd = () => (x = (x * 16807) % 2147483647) / 2147483647;
    let within = 0, far = 0, n = 0;
    for (let real = 0; real < PLACEMENT_BANDS; real++)
      for (let i = 0; i < 20; i++, n++) {
        const { band } = take(`r${i}`, (b, type) => ({ correct: rnd() < (b < real ? 0.9 : type === "mcq" ? 0.36 : 0.05) }));
        const off = Math.abs(band - real);
        if (off <= 2) within++;
        if (off > 4) far++;
      }
    expect(within / n).toBeGreaterThan(0.85);
    expect(far / n).toBeLessThan(0.03);
  });
});

describe("skipping units", () => {
  const pass = (s: ProgressState, id: string, correct = 10) => completeLesson(s, lessonById[id], { correct, total: 10 }, NOW);

  it("skips everything before the level test's starting unit", () => {
    const s = applyPlacement(initialState(NOW), "b1-u5", NOW);
    expect(s.profile.cefr).toBe("B1");
    expect(nextLesson(s)?.id).toBe(unitById["b1-u5"].lessonIds[0]);
    expect(unitSkip(s, "a1-u1")).toBe("placement");
    expect(unitSkip(s, "b1-u4")).toBe("placement");
    expect(unitSkip(s, "b1-u5")).toBeNull();
    expect(isLessonUnlocked(s, "a2-u7-l5")).toBe(true);
    expect(isUnitUnlocked(s, "b1-u6")).toBe(false);
    // Skipped is not studied: no lessons, XP or achievements are credited.
    expect(Object.keys(s.lessons)).toEqual([]);
    expect(s.xp).toBe(0);
  });

  it("moves on to the next level, not back to skipped ones", () => {
    let s = applyPlacement(initialState(NOW), "b1-u16", NOW);
    for (const id of unitById["b1-u16"].lessonIds) s = pass(s, id).state;
    expect(nextLesson(s)?.id).toBe(unitById["b2-u1"].lessonIds[0]);
  });

  it("skips a unit when its test is passed early, and opens the next one", () => {
    const s0 = initialState(NOW);
    const exam = lessonById["a1-u1-exam"];
    expect(isLessonUnlocked(s0, "a1-u9-exam")).toBe(true);
    expect(isSkipTest(s0, exam)).toBe(true);
    const failed = pass(s0, exam.id, 7);
    expect(failed.summary.passed).toBe(false);
    expect(isUnitDone(failed.state, "a1-u1")).toBe(false);
    const ok = pass(failed.state, exam.id, 8);
    expect(unitSkip(ok.state, "a1-u1")).toBe("test");
    expect(ok.summary.notes.length).toBeGreaterThan(0);
    expect(isUnitUnlocked(ok.state, "a1-u2")).toBe(true);
    expect(isLessonUnlocked(ok.state, "a1-u1-l7")).toBe(true);
    expect(nextLesson(ok.state)?.id).toBe(unitById["a1-u2"].lessonIds[0]);
  });

  it("does not call a normally finished unit skipped", () => {
    let s = initialState(NOW);
    for (const id of unitById["a1-u1"].lessonIds.slice(0, -1)) s = pass(s, id).state;
    expect(isSkipTest(s, lessonById["a1-u1-exam"])).toBe(false);
    s = pass(s, "a1-u1-exam").state;
    expect(unitSkip(s, "a1-u1")).toBeNull();
    expect(isUnitDone(s, "a1-u1")).toBe(true);
  });

  it("asks new questions on every retry", () => {
    for (const u of courses.flatMap((c) => c.units)) {
      const exam = lessonById[`${u.id}-exam`];
      const s = initialState(NOW);
      expect(skipTestExercises(s, exam)).toBe(exam.exercises);
      const tried = (attempts: number) => skipTestExercises({ ...s, lessons: { [exam.id]: { attempts, completions: 0, bestAccuracy: 0, passed: false, lastCompleted: null } } }, exam);
      const second = tried(1).map((e) => e.id);
      expect(new Set(second).size, u.id).toBe(exam.exercises.length);
      expect(second.some((id) => exam.exercises.some((e) => e.id === id))).toBe(false);
      expect(tried(2).map((e) => e.id)).not.toEqual(second);
    }
  });

  it("studies skipped units again after choosing a lower level by hand", () => {
    const s = applyPlacement(initialState(NOW), "b1-u5", NOW);
    expect(nextLesson(chooseLevel(s, "A2"))?.unitId).toBe("a2-u1");
    expect(chooseLevel(s, "B2").placement).toEqual(s.placement);
  });
});

describe("level test and sync", () => {
  const base = initialState(NOW);
  const placed = applyPlacement(base, "b1-u5", NOW + 1000);
  const studied = completeLesson(base, lessonById["a1-u1-l1"], { correct: 5, total: 5 }, NOW + 2000).state;

  it("keeps the result when another device was studying meanwhile", () => {
    for (const m of [mergeStates(base, placed, studied), mergeStates(base, studied, placed)]) {
      expect(m.placement?.unitId).toBe("b1-u5");
      expect(m.profile.cefr).toBe("B1");
      expect(m.lessons["a1-u1-l1"].passed).toBe(true);
    }
  });

  it("uses the later test when both devices took one, even if it is lower", () => {
    const later = applyPlacement(base, "a2-u1", NOW + 5000);
    for (const m of [mergeStates(base, placed, later), mergeStates(base, later, placed)]) {
      expect(m.placement?.unitId).toBe("a2-u1");
      expect(m.profile.cefr).toBe("A2");
    }
  });

  it("brings a guest's result into an account without lowering the account's own", () => {
    expect(mergeStates(null, placed, studied).placement?.unitId).toBe("b1-u5");
    expect(mergeStates(null, placed, studied).profile.cefr).toBe("B1");
    const higher = applyPlacement(studied, "b2-u9", NOW);
    expect(mergeStates(null, placed, higher).placement?.unitId).toBe("b2-u9");
    expect(mergeStates(null, placed, higher).profile.cefr).toBe("B2");
  });

  it("loads progress saved before the level test existed", () => {
    const { placement: _, ...old } = studied;
    expect(migrate(JSON.parse(JSON.stringify(old)), NOW).placement).toBeNull();
    expect(nextLesson(migrate(old, NOW))?.id).toBe("a1-u1-l2");
  });
});
