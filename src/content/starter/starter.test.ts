import { describe, expect, it } from "vitest";
import type { Exercise } from "../types";
import { checkRequirements, grade, matchesAny, speechScore, wordCount } from "@/lib/grading";
import { diagnose } from "@/lib/diagnose";
import { IPA } from "./ipa";
import { starterLessons, starterUnits, starterVocab } from ".";

const all = starterLessons.flatMap((l) => l.exercises);
const of = <T extends Exercise["type"]>(type: T) => all.filter((e): e is Extract<Exercise, { type: T }> => e.type === type);
const repeats = (list: string[]) => list.filter((x, i) => list.indexOf(x) !== i);

describe("starter level", () => {
  it("has 300 lessons in 20 units that each end with a review and an exam", () => {
    expect(starterLessons).toHaveLength(300);
    expect(starterUnits).toHaveLength(20);
    for (const u of starterUnits) {
      expect(u.lessonIds, u.id).toHaveLength(15);
      expect(u.lessonIds.at(-1)).toBe(`${u.id}-exam`);
    }
  });
  it("teaches every word once, with a pronunciation", () => {
    expect(repeats(starterVocab.map((v) => v.id))).toEqual([]);
    expect(starterVocab.filter((v) => !IPA[v.word]).map((v) => v.word)).toEqual([]);
  });
  it("explains every lesson before its questions", () => {
    for (const l of starterLessons) {
      const g = l.guide!;
      expect(g.points.length, l.id).toBeGreaterThanOrEqual(2);
      expect(g.phrases.length + (l.vocabIds?.length ?? 0), l.id).toBeGreaterThanOrEqual(4);
      expect(repeats(g.points.map((p) => p.heading)), l.id).toEqual([]);
      expect(repeats(g.phrases.map((p) => p.en)), l.id).toEqual([]);
      expect(repeats((g.mistakes ?? []).map((m) => m.wrong)), l.id).toEqual([]);
    }
  });
  it("offers different choices, only one of them right", () => {
    const bad = [
      ...[...of("mcq"), ...of("read")].filter((e) => e.options.length < 2 || repeats(e.options.map((o) => o.text)).length).map((e) => e.id),
      ...of("listen").filter((e) => e.mode === "choose" && (e.options!.length < 2 || repeats(e.options!).length || e.options!.filter((o) => matchesAny(o, e.answers)).length !== 1)).map((e) => e.id),
    ];
    expect(bad).toEqual([]);
  });
  it("keeps Korean out of the English that is read aloud, ordered or typed", () => {
    const mixed = all.flatMap((e) => [e.feedback.extra.en, ...(e.type === "order" ? e.answers : []), ...(e.type === "listen" ? [e.audio] : []), ...(e.type === "speak" ? [e.target] : [])]).filter((t) => /[가-힣]/.test(t));
    expect(mixed).toEqual([]);
  });
  it("does not ask the same question twice in a lesson", () => {
    const key = (e: Exercise) => JSON.stringify({ ...e, id: 0, tags: 0, feedback: 0 });
    expect(starterLessons.flatMap((l) => repeats(l.exercises.map(key)).map((k) => `${l.id} ${k}`))).toEqual([]);
  });
  it("accepts its own model answers and rejects its traps", () => {
    const refused = [
      ...of("speak").filter((e) => e.mode === "respond" && (checkRequirements(e.feedback.extra.en, e.requirements!).some((r) => !r.met) || wordCount(e.feedback.extra.en) < 3)).map((e) => `${e.id} ${e.feedback.extra.en}`),
      ...of("write").filter((e) => !grade(e, { kind: "text", value: e.sample }).correct).map((e) => `${e.id} ${e.sample}`),
    ];
    expect(refused).toEqual([]);
    expect(of("fill").flatMap((e) => Object.keys(e.traps ?? {}).filter((t) => matchesAny(t, e.answers)).map((t) => `${e.id} ${t}`))).toEqual([]);
    expect(of("correct").filter((e) => grade(e, { kind: "text", value: e.sentence }).correct).map((e) => e.id)).toEqual([]);
  });
  it("says which letter of a word is out of place", () => {
    const ex = of("order").find((e) => e.spell && e.words.join("") === "bus")!;
    const r = { kind: "text", value: "b s u" } as const;
    expect(diagnose(ex, r, grade(ex, r))!.mistakes[0].title).toBe("2번째 글자");
    const short = { kind: "text", value: "b u" } as const;
    expect(diagnose(ex, short, grade(ex, short))!.mistakes[0].title).toBe("글자가 남음");
  });
  it("hears numbers that speech recognition writes as digits", () => {
    expect(speechScore("I have 5 cats", "I have five cats.").score).toBe(1);
    expect(speechScore("it's $20", "It's twenty dollars.").score).toBe(1);
    expect(speechScore("it's 7:30", "It's seven thirty.").score).toBe(1);
  });
});
