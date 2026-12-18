import type { LessonKind } from "@/content/types";

// ── XP ────────────────────────────────────────────────────────────────────
export const XP = {
  lesson: 20,
  grammarLesson: 25,
  pronunciationLesson: 25,
  perfectBonus: 10,
  unitExam: 100,
  dailyGoals: 50,
  revision: 15,
} as const;

export function lessonXp(kind: LessonKind, perfect: boolean): number {
  const base = kind === "exam" ? XP.unitExam : kind === "grammar" ? XP.grammarLesson : kind === "pronunciation" ? XP.pronunciationLesson : XP.lesson;
  return base + (perfect ? XP.perfectBonus : 0);
}

// ── Fish Coins ────────────────────────────────────────────────────────────
export const COINS = { lesson: 5, perfect: 5, exam: 25, quest: 10, allQuests: 20, achievement: 25, revision: 3, streakMilestone: 50 } as const;

// ── Levels: each level needs progressively more XP ────────────────────────
/** XP required to go from `level` to `level + 1`. */
export const xpForNext = (level: number) => 100 + (level - 1) * 40;

export function levelFromXp(totalXp: number): { level: number; into: number; needed: number } {
  let level = 1;
  let rest = totalXp;
  while (rest >= xpForNext(level)) {
    rest -= xpForNext(level);
    level++;
  }
  return { level, into: rest, needed: xpForNext(level) };
}

// ── Dates (learner's local calendar day) ──────────────────────────────────
export function dayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function daysBetween(a: string, b: string): number {
  const [ay, am, ad] = a.split("-").map(Number);
  const [by, bm, bd] = b.split("-").map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86_400_000);
}

/** Monday-based week key, used for weekly leagues. */
export function weekKey(d: Date = new Date()): string {
  const x = new Date(d);
  const diff = (x.getDay() + 6) % 7;
  x.setDate(x.getDate() - diff);
  return dayKey(x);
}

// ── Streaks ───────────────────────────────────────────────────────────────
export interface Streak {
  current: number;
  longest: number;
  lastActive: string | null;
  freezes: number;
  /** Days that were covered by a streak freeze. */
  frozenDays: string[];
}

export const STREAK_MILESTONES = [7, 14, 30, 100, 365];

/**
 * Apply today's activity. Missed days are covered by streak freezes when available;
 * otherwise the streak restarts at 1.
 */
export function touchStreak(s: Streak, today: string): { streak: Streak; milestone?: number; usedFreezes: number } {
  if (s.lastActive === today) return { streak: s, usedFreezes: 0 };
  let current = s.current;
  let freezes = s.freezes;
  let usedFreezes = 0;
  const frozenDays = [...s.frozenDays];
  if (s.lastActive) {
    const gap = daysBetween(s.lastActive, today);
    const missed = gap - 1;
    if (missed <= 0) current += 1;
    else if (missed <= freezes) {
      for (let i = 1; i <= missed; i++) {
        const d = new Date(s.lastActive + "T12:00:00");
        d.setDate(d.getDate() + i);
        frozenDays.push(dayKey(d));
      }
      freezes -= missed;
      usedFreezes = missed;
      current += 1;
    } else current = 1;
  } else current = 1;
  const streak = { current, longest: Math.max(s.longest, current), lastActive: today, freezes, frozenDays: frozenDays.slice(-60) };
  return { streak, milestone: STREAK_MILESTONES.includes(current) ? current : undefined, usedFreezes };
}

/** Streak as it should be displayed now (0 if a day was missed without a freeze). */
export function displayStreak(s: Streak, today: string): { value: number; atRisk: boolean } {
  if (!s.lastActive) return { value: 0, atRisk: false };
  const gap = daysBetween(s.lastActive, today);
  if (gap === 0) return { value: s.current, atRisk: false };
  if (gap - 1 <= s.freezes) return { value: s.current, atRisk: true };
  return { value: 0, atRisk: false };
}

// ── Hearts ────────────────────────────────────────────────────────────────
export const MAX_HEARTS = 5;
export const HEART_REGEN_MS = 30 * 60 * 1000;

export interface Hearts {
  count: number;
  /** When the next regen timer started (ms epoch). */
  since: number;
}

export function currentHearts(h: Hearts, now = Date.now()): { count: number; nextInMs: number | null } {
  if (h.count >= MAX_HEARTS) return { count: MAX_HEARTS, nextInMs: null };
  const gained = Math.floor((now - h.since) / HEART_REGEN_MS);
  const count = Math.min(MAX_HEARTS, h.count + gained);
  if (count >= MAX_HEARTS) return { count, nextInMs: null };
  return { count, nextInMs: HEART_REGEN_MS - ((now - h.since) % HEART_REGEN_MS) };
}

export function settleHearts(h: Hearts, now = Date.now()): Hearts {
  const { count } = currentHearts(h, now);
  if (count >= MAX_HEARTS) return { count, since: now };
  const gained = Math.floor((now - h.since) / HEART_REGEN_MS);
  return { count, since: h.since + gained * HEART_REGEN_MS };
}

export function loseHeart(h: Hearts, now = Date.now()): Hearts {
  const s = settleHearts(h, now);
  if (s.count <= 0) return s;
  return { count: s.count - 1, since: s.count === MAX_HEARTS ? now : s.since };
}

export function gainHearts(h: Hearts, n: number, now = Date.now()): Hearts {
  const s = settleHearts(h, now);
  const count = Math.min(MAX_HEARTS, s.count + n);
  return { count, since: count >= MAX_HEARTS ? now : s.since };
}

// ── Daily quests ──────────────────────────────────────────────────────────
export type QuestMetric = "lessons" | "xp" | "perfect" | "pronunciation" | "reviews" | "words" | "minutes";

export interface QuestDef {
  id: string;
  metric: QuestMetric;
  target: number;
  label: string;
}

const QUEST_POOL: QuestDef[] = [
  { id: "lessons3", metric: "lessons", target: 3, label: "레슨 3개 완료하기" },
  { id: "lessons2", metric: "lessons", target: 2, label: "레슨 2개 완료하기" },
  { id: "xp100", metric: "xp", target: 100, label: "100 XP 얻기" },
  { id: "xp60", metric: "xp", target: 60, label: "60 XP 얻기" },
  { id: "perfect1", metric: "perfect", target: 1, label: "실수 없이 레슨 1개 완료하기" },
  { id: "pron1", metric: "pronunciation", target: 1, label: "발음 연습 1회 완료하기" },
  { id: "review10", metric: "reviews", target: 10, label: "복습 문제 10개 풀기" },
  { id: "words15", metric: "words", target: 15, label: "단어 15개 학습하기" },
  { id: "minutes10", metric: "minutes", target: 10, label: "10분 이상 공부하기" },
];

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Three quests per day, deterministic for (user, day), never two of the same metric. */
export function questsFor(day: string, seed = ""): QuestDef[] {
  const sorted = [...QUEST_POOL].sort((a, b) => hash(day + seed + a.id) - hash(day + seed + b.id));
  const picked: QuestDef[] = [];
  for (const q of sorted) {
    if (picked.length === 3) break;
    if (!picked.some((p) => p.metric === q.metric)) picked.push(q);
  }
  return picked;
}

// ── Leagues ───────────────────────────────────────────────────────────────
export const LEAGUES = ["Bronze", "Silver", "Gold", "Sapphire", "Ruby", "Emerald", "Diamond"] as const;
export const LEAGUE_KO = ["브론즈", "실버", "골드", "사파이어", "루비", "에메랄드", "다이아몬드"];
export const PROMOTE_TOP = 5;
export const DEMOTE_BOTTOM = 3;
