import { describe, expect, it } from "vitest";
import { listenNotes } from "@/content/listen-notes";
import { lessons } from "@/content/courses";
import type { Exercise } from "@/content/types";
import { grade, matchesAny, type Response } from "@/lib/grading";
import { diagnose, diagnoseText } from ".";
import { proofread } from "./proofread";

const all: Exercise[] = Object.values(lessons).flatMap((l) => l.exercises);
const of = <T extends Exercise["type"]>(type: T) => all.filter((e): e is Extract<Exercise, { type: T }> => e.type === type);
const answer = (ex: Exercise, r: Response) => diagnose(ex, r, grade(ex, r));
const titles = (given: string, ...answers: string[]) => diagnoseText(given, answers).mistakes.map((m) => m.title).join(" / ");

describe("diagnoseText", () => {
  it("names the mistake", () => {
    expect(titles("She go to work.", "She goes to work.")).toMatch(/3인칭|-s/);
    expect(titles("I am interested on music.", "I am interested in music.")).toMatch(/전치사/);
    expect(titles("He is engineer.", "He is an engineer.")).toMatch(/관사/);
    expect(titles("I yesterday met him.", "I met him yesterday.")).toMatch(/어순/);
    expect(titles("I have been to Jeju last summer.", "I went to Jeju last summer.")).toMatch(/현재완료와 과거시제/);
    expect(titles("Tourism account for 10% of jobs.", "Tourism accounts for 10% of jobs.")).toMatch(/-s/);
    expect(titles("Could you do me a help?", "Could you do me a favor?")).not.toMatch(/품사/);
    expect(titles("She is a teach.", "She is a teacher.")).toMatch(/품사/);
  });
  it("compares with the nearest accepted answer", () => {
    const d = diagnoseText("I would like a cup of coffee pleas.", ["Can I have a coffee?", "I would like a cup of coffee, please."]);
    expect(d.compare?.right.map((p) => p.text).join(" ")).toContain("I would like");
    expect(d.compare?.given.filter((p) => p.mark).map((p) => p.text).join(" ")).toMatch(/pleas/);
  });
  it("does not list dozens of small mistakes when the sentence is different altogether", () => {
    const d = diagnoseText("Yesterday dog run", ["If I had known about the meeting, I would have come earlier."]);
    expect(d.farOff).toBe(true);
    expect(d.mistakes).toHaveLength(1);
  });
});

describe("diagnose on the course content", () => {
  it("has something to say, and how to fix it, for every sentence to correct", () => {
    const silent = of("correct")
      .filter((e) => !grade(e, { kind: "text", value: e.sentence }).correct)
      .filter((e) => !answer(e, { kind: "text", value: e.sentence })?.mistakes.some((m) => m.why && m.fix));
    expect(silent.map((e) => e.id)).toEqual([]);
  });
  it("explains every listed wrong answer to a gap", () => {
    const silent = of("fill").flatMap((e) => Object.keys(e.traps ?? {}).filter((t) => !answer(e, { kind: "text", value: t })?.mistakes.length).map((t) => `${e.id} ${t}`));
    expect(silent).toEqual([]);
  });
  it("explains every wrong choice when listening", () => {
    const silent = of("listen")
      .filter((e) => e.mode === "choose")
      .flatMap((e) => (e.options ?? []).map((text, index) => ({ e, text, index })))
      .filter(({ e, text }) => !matchesAny(text, e.answers))
      .filter(({ e, index }) => !answer(e, { kind: "choice", index } as Response)?.mistakes.length)
      .map(({ e, text }) => `${e.id} ${text}`);
    expect(silent).toEqual([]);
  });
  it("keeps listening notes in step with the exercises", () => {
    const byId = new Map(of("listen").map((e) => [e.id, e]));
    const stale = Object.entries(listenNotes).flatMap(([id, notes]) =>
      Object.keys(notes).filter((t) => !byId.get(id)?.options?.includes(t) || matchesAny(t, byId.get(id)!.answers)).map((t) => `${id} ${t}`));
    expect(stale).toEqual([]);
  });
  it("explains every wrong choice in more than a label", () => {
    const short = [...of("mcq"), ...of("read")].flatMap((e) => e.options.filter((o, i) => i !== e.answer && o.why.trim().length < 8).map((o) => `${e.id} ${o.text}: ${o.why}`));
    expect(short).toEqual([]);
  });
  it("never reports a mistake in the lessons' own correct English", () => {
    const hits = all.filter((e) => !(e.type === "order" && e.spell)).flatMap((e) => {
      const texts = [e.feedback.extra.en, "passage" in e && e.passage, "sample" in e && e.sample, e.type === "speak" && e.mode === "repeat" && e.target, ...(["correct", "transform", "translate", "order"].includes(e.type) && "answers" in e ? (e.answers ?? []) : [])];
      return texts.filter((t): t is string => !!t).flatMap((t) => proofread(t).map((m) => `${e.id} ${m.title}: ${m.why}`));
    });
    expect(hits).toEqual([]);
  });
});

describe("corrections that change only punctuation", () => {
  it("does not accept the sentence unchanged, and says what is different", () => {
    const e = all.find((x) => x.id === "b1-u1-l10-e4") as Extract<Exercise, { type: "correct" }>;
    expect(grade(e, { kind: "text", value: e.sentence }).correct).toBe(false);
    expect(grade(e, { kind: "text", value: e.answers[0] }).correct).toBe(true);
    expect(answer(e, { kind: "text", value: e.sentence })?.mistakes[0].title).toMatch(/부호/);
  });
});
