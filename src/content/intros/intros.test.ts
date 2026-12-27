import { describe, expect, it } from "vitest";
import { lessonById, lessons } from "../courses";
import { introIds } from "./index";
import { parseIntros } from "./parse";

const length = (id: string) => lessonById[id].guide!.points.reduce((n, p) => n + p.body.length, 0);

describe("teaching before every lesson", () => {
  it("every lesson teaches before its first question", () => {
    const missing = lessons.filter((l) => !l.guide && !l.grammarTopicId && !l.pronunciationId && l.kind !== "exam");
    expect(missing.map((l) => l.id)).toEqual([]);
  });

  it("every explanation belongs to a lesson and is long enough to teach something", () => {
    expect(introIds.filter((id) => !lessonById[id])).toEqual([]);
    expect(introIds.filter((id) => length(id) < 200)).toEqual([]);
  });

  it("no explanation has an empty point or repeats itself", () => {
    const bad = introIds.filter((id) => {
      const { points, phrases, mistakes = [] } = lessonById[id].guide!;
      const repeats = (list: string[]) => new Set(list).size !== list.length;
      return points.some((p) => !p.body) || repeats(points.map((p) => p.heading)) || repeats(phrases.map((p) => p.en)) || repeats(mistakes.map((m) => m.wrong));
    });
    expect(bad).toEqual([]);
  });
});

describe("parseIntros", () => {
  it("reads points, phrases and mistakes", () => {
    expect(parseIntros("@a\n# 제목\n첫 줄\n둘째 줄\n- Hi. | 안녕. | 메모\nx a | b | 이유")).toEqual({
      a: { points: [{ heading: "제목", body: "첫 줄 둘째 줄" }], phrases: [{ en: "Hi.", ko: "안녕.", note: "메모" }], mistakes: [{ wrong: "a", right: "b", why: "이유" }] },
    });
  });

  it("refuses two explanations for one lesson", () => {
    expect(() => parseIntros("@a\n# x\ny\n@a")).toThrow();
  });
});
