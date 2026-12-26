import { describe, expect, it } from "vitest";
import { grade, matchesAny, normalizeEn } from "./grading";
import { currentHearts, levelFromXp, loseHeart, questsFor, touchStreak, HEART_REGEN_MS } from "./gamification";
import { completeLesson, completeReview, initialState, isLessonUnlocked, recordAnswer, buyItem, nextLesson } from "./progress";
import { review, newItem } from "./srs";
import { lessonById, lessons, courses } from "@/content/courses";
import { grammarTopics } from "@/content/grammar";
import { pronunciationTopics } from "@/content/pronunciation";
import { vocabById, vocabulary } from "@/content/vocabulary";

const NOW = new Date("2026-12-18T10:00:00").getTime();
const DAY = 86_400_000;

describe("grading", () => {
  it("normalises contractions and punctuation", () => {
    expect(normalizeEn("I'm NOT hungry!")).toBe("i am not hungry");
    expect(matchesAny("He's not at home.", ["He is not at home"])).toBe(true);
    expect(matchesAny("she's lived", ["has lived", "'s lived"])).toBe(false);
    expect(matchesAny("'s lived", ["has lived", "'s lived"])).toBe(true);
    expect(matchesAny("He's gone to Busan", ["He has gone to Busan"])).toBe(true);
  });
  it("does not accept grammar errors as typos", () => {
    const ex = lessonById["a1-u2-l2"].exercises[2];
    expect(grade(ex, { kind: "text", value: "She doesn't likes spicy food" }).correct).toBe(false);
    expect(grade(ex, { kind: "text", value: "She doesn't like spicy food." }).correct).toBe(true);
  });
  it("explains trap answers", () => {
    const ex = lessonById["a1-u2-l2"].exercises[0];
    const r = grade(ex, { kind: "text", value: "watchs" });
    expect(r.correct).toBe(false);
    expect(r.note).toContain("-es");
  });
  it("grades Korean translations loosely on endings and spaces", () => {
    const ex = lessonById["a1-u1-exam"].exercises[5];
    expect(grade(ex, { kind: "text", value: "그녀는 내 가장 친한 친구예요" }).correct).toBe(true);
  });
  it("checks writing requirements", () => {
    const ex = lessonById["a1-u2-l9"].exercises[1];
    const ok = grade(ex, { kind: "text", value: "I usually get up at 7. I have rice for breakfast. Then I take the bus to my office in Seoul and work until six. In the evening I often cook dinner and read a book before bed." });
    expect(ok.correct).toBe(true);
    const bad = grade(ex, { kind: "text", value: "I like coffee." });
    expect(bad.correct).toBe(false);
  });
  it("scores speech by matched words", () => {
    const ex = lessonById["a1-u1-l3"].exercises[5];
    expect(grade(ex, { kind: "speech", transcript: "the road is long" }).correct).toBe(true);
    expect(grade(ex, { kind: "speech", transcript: "the load is wrong" }).correct).toBe(false);
  });
  it("every exercise's own answer is graded correct", () => {
    for (const l of lessons)
      for (const ex of l.exercises) {
        if (ex.type === "mcq" || ex.type === "read") expect(grade(ex, { kind: "choice", index: ex.answer }).correct, ex.id).toBe(true);
        else if (ex.type === "listen" && ex.mode === "choose") expect(grade(ex, { kind: "choice", index: ex.options!.indexOf(ex.answers[0]) }).correct, ex.id).toBe(true);
        else if (ex.type === "write") expect(grade(ex, { kind: "text", value: ex.sample }).correct, ex.id).toBe(true);
        else if (ex.type === "speak") {
          if (ex.mode === "repeat") expect(grade(ex, { kind: "speech", transcript: ex.target }).correct, ex.id).toBe(true);
        } else expect(grade(ex, { kind: "text", value: ex.answers[0] }).correct, ex.id).toBe(true);
      }
  });
  it("order exercises use exactly the given words", () => {
    for (const l of lessons)
      for (const ex of l.exercises)
        if (ex.type === "order") expect(ex.words.join(" ").split(" ").sort().join(" "), ex.id).toBe(ex.answers[0].split(" ").sort().join(" "));
  });
});

describe("content quality", () => {
  it("grammar topics meet the teaching format", () => {
    for (const g of grammarTopics) {
      expect(g.examples.length, g.id).toBeGreaterThanOrEqual(5);
      expect(g.mistakes.length, g.id).toBeGreaterThanOrEqual(3);
      const words = g.explanation.map((s) => s.body).join(" ").split(/\s+/).length;
      expect(words, g.id).toBeGreaterThanOrEqual(200);
    }
  });
  it("pronunciation topics have 10+ examples", () => {
    for (const p of pronunciationTopics) expect(p.examples.length, p.id).toBeGreaterThanOrEqual(10);
  });
  it("lesson references resolve and exercise ids are unique", () => {
    const ids = new Set<string>();
    for (const l of lessons) {
      for (const v of l.vocabIds ?? []) expect(vocabById[v], v).toBeTruthy();
      for (const e of l.exercises) {
        expect(ids.has(e.id), e.id).toBe(false);
        ids.add(e.id);
      }
    }
  });
  it("vocabulary, grammar and pronunciation ids are unique", () => {
    for (const list of [vocabulary, grammarTopics, pronunciationTopics]) {
      const ids = list.map((x) => x.id);
      expect(ids.filter((x, i) => ids.indexOf(x) !== i)).toEqual([]);
    }
  });
  it("no exercise marks a correct option as wrong", () => {
    for (const l of lessons)
      for (const ex of l.exercises)
        if (ex.type === "mcq" || ex.type === "read")
          ex.options.forEach((o, i) => {
            if (i !== ex.answer) expect(o.why, ex.id).not.toMatch(/틀린 (것|문장)은 아니지만|맞는 문장입니다/);
          });
  });
  it("each level has 10 units", () => {
    for (const c of courses) expect(c.units.length).toBeGreaterThanOrEqual(10);
  });
});

describe("gamification", () => {
  it("levels need progressively more XP", () => {
    expect(levelFromXp(0)).toEqual({ level: 1, into: 0, needed: 100 });
    expect(levelFromXp(100).level).toBe(2);
    expect(levelFromXp(239).level).toBe(2);
    expect(levelFromXp(240).level).toBe(3);
  });
  it("streak continues, breaks, and uses freezes", () => {
    const s0 = { current: 3, longest: 3, lastActive: "2026-12-17", freezes: 0, frozenDays: [] };
    expect(touchStreak(s0, "2026-12-18").streak.current).toBe(4);
    expect(touchStreak(s0, "2026-12-20").streak.current).toBe(1);
    const r = touchStreak({ ...s0, freezes: 2 }, "2026-12-20");
    expect(r.streak.current).toBe(4);
    expect(r.usedFreezes).toBe(2);
    expect(touchStreak({ ...s0, current: 6 }, "2026-12-18").milestone).toBe(7);
  });
  it("hearts regenerate over time", () => {
    let h = { count: 5, since: NOW };
    h = loseHeart(h, NOW);
    h = loseHeart(h, NOW);
    expect(currentHearts(h, NOW).count).toBe(3);
    expect(currentHearts(h, NOW + HEART_REGEN_MS).count).toBe(4);
    expect(currentHearts(h, NOW + 10 * HEART_REGEN_MS).count).toBe(5);
  });
  it("three distinct daily quests", () => {
    const q = questsFor("2026-12-18");
    expect(q).toHaveLength(3);
    expect(new Set(q.map((x) => x.metric)).size).toBe(3);
  });
});

describe("progress engine", () => {
  it("completing a grammar lesson awards XP, coins, streak and achievement", () => {
    const s = initialState(NOW);
    const lesson = lessonById["a1-u1-l1"];
    const r = completeLesson(s, lesson, { correct: lesson.exercises.length, total: lesson.exercises.length }, NOW);
    expect(r.summary.passed).toBe(true);
    expect(r.summary.xp).toBe(30);
    expect(r.state.streak.current).toBe(1);
    expect(r.summary.achievements).toContain("first-steps");
    expect(r.state.notebook).toContain("hello");
    expect(r.state.srs["vocab:hello"]).toBeTruthy();
    expect(r.events.some((e) => e.table === "xp_transactions")).toBe(true);
  });
  it("a failed lesson gives no XP and does not unlock the next", () => {
    const s = initialState(NOW);
    const r = completeLesson(s, lessonById["a1-u1-l1"], { correct: 1, total: 7 }, NOW);
    expect(r.summary.passed).toBe(false);
    expect(r.state.xp).toBe(0);
    expect(isLessonUnlocked(r.state, "a1-u1-l2")).toBe(false);
  });
  it("lessons unlock in order", () => {
    let s = initialState(NOW);
    expect(isLessonUnlocked(s, "a1-u1-l1")).toBe(true);
    expect(isLessonUnlocked(s, "a1-u1-l2")).toBe(false);
    s = completeLesson(s, lessonById["a1-u1-l1"], { correct: 7, total: 7 }, NOW).state;
    expect(isLessonUnlocked(s, "a1-u1-l2")).toBe(true);
    expect(nextLesson(s)?.id).toBe("a1-u1-l2");
  });
  it("wrong answers cost hearts only when hearts are on, and queue review", () => {
    const s = initialState(NOW);
    const ex = lessonById["a1-u1-l2"].exercises[0];
    const a = recordAnswer(s, ex, false, { mode: "lesson", lessonId: "a1-u1-l2", useHearts: true }, NOW);
    expect(a.state.hearts.count).toBe(4);
    expect(a.state.srs[`ex:${ex.id}`].lapses).toBe(1);
    const b = recordAnswer(s, ex, false, { mode: "practice", lessonId: null, useHearts: false }, NOW);
    expect(b.state.hearts.count).toBe(5);
  });
  it("revision earns a heart back", () => {
    let s = initialState(NOW);
    s = { ...s, hearts: { count: 2, since: NOW } };
    const r = completeReview(s, { correct: 4, total: 5 }, NOW);
    expect(r.state.hearts.count).toBe(3);
    expect(r.state.xp).toBe(15);
  });
  it("shop purchase deducts coins and caps freezes", () => {
    let s = { ...initialState(NOW), coins: 1000 };
    s = buyItem(s, "streak-freeze").state;
    s = buyItem(s, "streak-freeze").state;
    const third = buyItem(s, "streak-freeze");
    expect(third.error).toBeTruthy();
    expect(s.coins).toBe(760);
  });
});

describe("srs", () => {
  it("follows 1-3-7-14-30 day intervals and resets on error", () => {
    let i = newItem("vocab:x", NOW);
    const steps: number[] = [];
    let t = NOW;
    for (let k = 0; k < 5; k++) {
      i = review(i, true, t);
      steps.push(Math.round((i.due - t) / DAY));
      t = i.due;
    }
    expect(steps).toEqual([1, 3, 7, 14, 30]);
    i = review(i, false, t);
    expect(i.stage).toBe(0);
    expect(i.lapses).toBe(1);
  });
});

describe("curriculum blueprint", () => {
  it("plans exactly 1,028 lessons in 96 units", async () => {
    const { blueprint, PLANNED_TOTAL } = await import("@/content/blueprint");
    expect(blueprint.length).toBe(96);
    expect(PLANNED_TOTAL).toBe(1028);
    const ids = blueprint.flatMap((u) => u.lessons.map((l) => l.id));
    expect(new Set(ids).size).toBe(1028);
    for (const u of blueprint) expect(u.lessons.at(-1)!.kind).toBe("exam");
  });
  it("every authored lesson sits in a planned slot of the same kind", async () => {
    const { plannedById } = await import("@/content/blueprint");
    const { coreLessons } = await import("@/content/courses");
    for (const l of coreLessons) {
      expect(plannedById[l.id], l.id).toBeDefined();
      expect(plannedById[l.id].kind, l.id).toBe(l.kind);
    }
  });
  it("planned titles are unique within a level", async () => {
    const { blueprint } = await import("@/content/blueprint");
    for (const lv of ["A1", "A2", "B1", "B2", "C1", "C2"]) {
      const t = blueprint.filter((u) => u.level === lv).flatMap((u) => u.lessons.filter((l) => l.kind !== "exam").map((l) => l.title));
      const dup = t.filter((x, i) => t.indexOf(x) !== i);
      expect(dup, lv).toEqual([]);
    }
  });
});
