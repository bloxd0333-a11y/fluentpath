// The level test. Adaptive: after each answer it updates how likely every starting
// point is, then asks the question that tells the most about what is still open.

import { PLACEMENT_BANDS, UNITS_PER_BAND, placementItems, placementUnits, type PlacementItem } from "@/content/placement";
import type { Unit } from "@/content/types";

export interface PlacementAnswer {
  item: PlacementItem;
  correct: boolean;
  /** "I don't know": certain not to be a lucky guess. */
  unsure: boolean;
}

export const MIN_QUESTIONS = 10;
export const MAX_QUESTIONS = 22;
/** Stop once this much of the probability sits on neighbouring starting points. */
const CONFIDENT = 0.85;
/** Knowing something and still answering wrong (typos, slips). */
const SLIP = 0.06;

const BANDS = Array.from({ length: PLACEMENT_BANDS }, (_, i) => i);
/** Beginners are the most common newcomers, so the test starts out expecting lower levels. */
const PRIOR = normalize(BANDS.map((b) => (b === 0 ? 3 : Math.exp(-b / 12))));

function normalize(p: number[]): number[] {
  const sum = p.reduce((a, b) => a + b, 0);
  return p.map((x) => x / sum);
}

/** Chance that a learner who should start at band `start` knows an item from `band`. */
const knows = (start: number, band: number) => 1 / (1 + Math.exp(-1.3 * (start - band - 0.5)));

const guess = (item: PlacementItem) => (item.ex.type === "mcq" ? 1 / item.ex.options.length : 0.05);

function likelihood(start: number, item: PlacementItem, correct: boolean, unsure: boolean): number {
  const k = knows(start, item.band) * (1 - SLIP);
  if (unsure) return 1 - k;
  const right = k + (1 - k) * guess(item);
  return correct ? right : 1 - right;
}

const update = (p: number[], item: PlacementItem, correct: boolean, unsure: boolean) =>
  normalize(p.map((x, s) => x * likelihood(s, item, correct, unsure)));

export function posterior(answers: PlacementAnswer[]): number[] {
  return answers.reduce((p, a) => update(p, a.item, a.correct, a.unsure), PRIOR);
}

const entropy = (p: number[]) => -p.reduce((h, x) => h + (x > 0 ? x * Math.log(x) : 0), 0);

function hash(s: string) {
  let x = 0;
  for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0;
  return Math.imul(x ^ (x >>> 15), 2654435761) >>> 0;
}

/** The next question, or null when the test has its answer. `seed` varies the questions between attempts. */
export function nextQuestion(answers: PlacementAnswer[], seed: string): PlacementItem | null {
  if (answers.length >= MAX_QUESTIONS) return null;
  const p = posterior(answers);
  if (answers.length >= MIN_QUESTIONS && Math.max(...BANDS.map((b) => p[b] + (p[b + 1] ?? 0))) >= CONFIDENT) return null;

  const used = new Set(answers.map((a) => a.item.ex.id));
  const usedUnits = new Set(answers.map((a) => a.item.unitId));
  const left = placementItems.filter((i) => !used.has(i.ex.id));
  // Prefer units that have not come up yet, so one weak topic does not decide the result.
  const rank = (i: PlacementItem) => (usedUnits.has(i.unitId) ? 2 ** 32 : 0) + hash(i.ex.id + seed);
  const first: { item: PlacementItem; rank: number }[] = [];
  for (const item of left) {
    const r = rank(item);
    if (!first[item.band] || r < first[item.band].rank) first[item.band] = { item, rank: r };
  }
  let best: { item: PlacementItem; left: number } | null = null;
  for (const b of BANDS) {
    const item = first[b]?.item;
    if (!item) continue;
    const right = p.reduce((sum, x, s) => sum + x * likelihood(s, item, true, false), 0);
    const expected = right * entropy(update(p, item, true, false)) + (1 - right) * entropy(update(p, item, false, false));
    if (!best || expected < best.left - 1e-9) best = { item, left: expected };
  }
  return best?.item ?? null;
}

/** The unit to start from. Leans slightly low: a short refresher costs less than missing basics. */
export function startUnit(answers: PlacementAnswer[]): Unit {
  let sum = 0;
  const band = posterior(answers).findIndex((x) => (sum += x) >= 0.4);
  return placementUnits[Math.max(0, band) * UNITS_PER_BAND];
}
