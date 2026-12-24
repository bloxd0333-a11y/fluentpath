import { describe, expect, it } from "vitest";
import { lessonById } from "@/content/courses";
import { mergeStates } from "./merge";
import { completeLesson, initialState, type ProgressState } from "./progress";

const NOW = new Date("2026-12-18T10:00:00").getTime();
const pass = (s: ProgressState, id: string, at = NOW) => completeLesson(s, lessonById[id], { correct: 5, total: 5 }, at).state;

describe("merging progress from two devices", () => {
  const base = pass(initialState(NOW), "a1-u1-l1");

  it("adds up what each device earned since the last sync", () => {
    const a = pass(base, "a1-u1-l2", NOW + 1000);
    const b = pass(base, "a1-u1-l3", NOW + 2000);
    const m = mergeStates(base, a, b);
    expect(Object.keys(m.lessons).sort()).toEqual(["a1-u1-l1", "a1-u1-l2", "a1-u1-l3"]);
    expect(m.xp).toBe(a.xp + b.xp - base.xp);
    expect(m.weekly.xp).toBe(a.weekly.xp + b.weekly.xp - base.weekly.xp);
    expect(m.daily.lessons).toBe(3);
    expect(m.streak.current).toBe(1);
    expect(m.lessons["a1-u1-l1"].completions).toBe(1);
  });

  it("changes nothing when only one side moved", () => {
    const a = pass(base, "a1-u1-l2", NOW + 1000);
    expect(mergeStates(base, a, base)).toEqual(a);
    expect(mergeStates(base, base, a)).toEqual(a);
  });

  it("adds guest progress to an existing account and keeps the account's settings", () => {
    const account = { ...base, profile: { ...base.profile, displayName: "Mina", onboarded: true } };
    const guest = pass(initialState(NOW), "a1-u1-l2", NOW + 1000);
    const m = mergeStates(null, guest, account);
    expect(m.profile.displayName).toBe("Mina");
    expect(m.xp).toBe(account.xp + guest.xp);
    expect(m.lessons["a1-u1-l1"].passed && m.lessons["a1-u1-l2"].passed).toBe(true);
  });

  it("carries a reset over to the account", () => {
    const reset = { ...initialState(NOW), profile: base.profile };
    // Something else changed remotely, so this is a real merge.
    const remote = { ...base, profile: { ...base.profile, dailyGoalXp: 100 } };
    const m = mergeStates(base, reset, remote);
    expect(m.xp).toBe(0);
    expect(m.lessons).toEqual({});
    expect(m.profile.dailyGoalXp).toBe(100);
  });
});
