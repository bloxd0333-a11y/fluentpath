import type { Feedback } from "../types";

/** Compact constructor for the feedback block every exercise carries. */
export function fb(explain: string, rule: string, tip: string, en: string, ko: string): Feedback {
  return { explain, rule, tip, extra: { en, ko } };
}
