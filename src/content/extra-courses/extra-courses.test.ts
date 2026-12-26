import { describe, expect, it } from "vitest";
import { lessons } from "@/content/courses";
import { grade } from "@/lib/grading";
import { initialState, isLessonUnlocked } from "@/lib/progress";
import { extraCourseLessons, extraCourses } from "./index";

const exercises = extraCourseLessons.flatMap((l) => l.exercises);

describe("extra courses", () => {
  it("has unique ids and resolves every lesson", () => {
    expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length);
    const listed = extraCourses.flatMap((c) => c.units).flatMap((u) => u.lessonIds);
    expect(listed).toEqual(extraCourseLessons.map((l) => l.id));
  });
  it("teaches before it asks, and is open from the start", () => {
    const state = initialState(0);
    for (const l of extraCourseLessons) {
      expect(l.guide!.points.length, l.id).toBeGreaterThan(0);
      expect(l.guide!.phrases!.length, l.id).toBeGreaterThan(1);
      expect(l.exercises.length, l.id).toBeGreaterThanOrEqual(5);
      expect(isLessonUnlocked(state, l.id), l.id).toBe(true);
    }
  });
  it("model answers to spoken questions pass their own checks", () => {
    for (const ex of exercises)
      if (ex.type === "speak" && ex.mode === "respond") {
        const r = grade(ex, { kind: "speech", transcript: ex.feedback.extra!.en });
        expect(r.requirements!.filter((q) => !q.met).map((q) => q.label), ex.id).toEqual([]);
        expect(r.correct, ex.id).toBe(true);
      }
  });
  it("does not accept empty effort", () => {
    for (const ex of exercises)
      if ((ex.type === "speak" && ex.mode === "respond") || ex.type === "write")
        expect(grade(ex, ex.type === "write" ? { kind: "text", value: "yes" } : { kind: "speech", transcript: "yes" }).correct, ex.id).toBe(false);
  });
  it("has well-formed questions", () => {
    for (const ex of exercises) {
      if (ex.type === "fill") {
        expect(ex.sentence.split("___").length, ex.id).toBe(2);
        for (const trap of Object.keys(ex.traps ?? {})) expect(grade(ex, { kind: "text", value: trap }).correct, `${ex.id}: ${trap}`).toBe(false);
      }
      if (ex.type === "correct") expect(grade(ex, { kind: "text", value: ex.sentence }).correct, ex.id).toBe(false);
      const options = ex.type === "mcq" || ex.type === "read" ? ex.options.map((o) => o.text) : ex.type === "listen" ? (ex.options ?? []) : [];
      expect(new Set(options).size, ex.id).toBe(options.length);
      if (ex.type === "write") expect(ex.sample.split(/\s+/).length, ex.id).toBeGreaterThanOrEqual(ex.minWords);
    }
  });
});
