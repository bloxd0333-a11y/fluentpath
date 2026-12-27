// Pure progress engine. Every mutation returns the next state plus the database
// events it implies, so persistence (local or Supabase) stays separate from rules.

import type { CEFR, Exercise, Lesson } from "@/content/types";
import { LEVELS, courses, extraCourseByUnit, lessonById, unitById } from "@/content/courses";
import {
  COINS, XP, dayKey, weekKey, gainHearts, levelFromXp, lessonXp, loseHeart, questsFor, touchStreak,
  type Hearts, type QuestDef, type Streak, MAX_HEARTS,
} from "./gamification";
import { ACHIEVEMENTS, DEFAULT_OWNED, MAX_FREEZES, shopItemById, type AchievementStats } from "./catalog";
import { newItem, review, type SrsItem } from "./srs";
import { tr, type Lang } from "./i18n";

export interface LessonRecord {
  attempts: number;
  completions: number;
  bestAccuracy: number;
  passed: boolean;
  lastCompleted: number | null;
}

export interface DailyCounters {
  day: string;
  lessons: number;
  xp: number;
  perfect: number;
  pronunciation: number;
  reviews: number;
  words: number;
  seconds: number;
  claimed: string[];
  goalBonus: boolean;
}

export interface ProgressState {
  version: 1;
  profile: {
    displayName: string;
    cefr: CEFR;
    dailyGoalXp: number;
    theme: "light" | "dark" | "system";
    notifications: boolean;
    onboarded: boolean;
    leaderboardPrivate: boolean;
    /** Hearts are also used in normal lessons (exams always use them). */
    challengeMode: boolean;
    /** Interface language; unset until the learner picks one on first start. */
    uiLang?: Lang;
  };
  xp: number;
  coins: number;
  hearts: Hearts;
  streak: Streak;
  lessons: Record<string, LessonRecord>;
  skills: Record<string, { correct: number; total: number }>;
  missed: Record<string, number>;
  srs: Record<string, SrsItem>;
  notebook: string[];
  daily: DailyCounters;
  activity: Record<string, { xp: number; seconds: number; lessons: number; correct: number; total: number }>;
  achievements: Record<string, number>;
  inventory: { owned: string[]; equipped: { avatar: string; background: string; theme: string; accessory: string | null; animation: string } };
  counters: { pronunciationExercises: number; perfectLessons: number; reviews: number; grammarLessons: number; examsPassed: number };
  weekly: { week: string; xp: number };
  xpLog: { at: number; amount: number; reason: string }[];
  /** Latest level test result: every unit before `unitId` counts as known. */
  placement: Placement | null;
}

export interface Placement {
  unitId: string;
  at: number;
}

export type DbEvent =
  | { table: "user_answers"; row: { exercise_id: string; lesson_id: string | null; correct: boolean; answer: string | null; mode: string; tags: string[]; answered_at: string } }
  | { table: "xp_transactions"; row: { amount: number; reason: string; created_at: string; week: string } }
  | { table: "lesson_progress"; row: { lesson_id: string } & LessonRecord }
  | { table: "srs_items"; row: SrsItem }
  | { table: "user_achievements"; row: { achievement_id: string; unlocked_at: string } }
  | { table: "daily_quests"; row: { day: string; quest_id: string; completed_at: string } }
  | { table: "purchases"; row: { item_id: string; price: number; purchased_at: string } };

export interface Result {
  state: ProgressState;
  events: DbEvent[];
}

const iso = (ms: number) => new Date(ms).toISOString();

export function emptyDaily(day: string): DailyCounters {
  return { day, lessons: 0, xp: 0, perfect: 0, pronunciation: 0, reviews: 0, words: 0, seconds: 0, claimed: [], goalBonus: false };
}

export function initialState(now = Date.now()): ProgressState {
  return {
    version: 1,
    profile: { displayName: "Learner", cefr: "A1", dailyGoalXp: 50, theme: "system", notifications: false, onboarded: false, leaderboardPrivate: false, challengeMode: false },
    xp: 0,
    coins: 100,
    hearts: { count: MAX_HEARTS, since: now },
    streak: { current: 0, longest: 0, lastActive: null, freezes: 0, frozenDays: [] },
    lessons: {},
    skills: {},
    missed: {},
    srs: {},
    notebook: [],
    daily: emptyDaily(dayKey(new Date(now))),
    activity: {},
    achievements: {},
    inventory: { owned: [...DEFAULT_OWNED], equipped: { avatar: "avatar-fish", background: "bg-sky", theme: "theme-sky", accessory: null, animation: "anim-confetti" } },
    counters: { pronunciationExercises: 0, perfectLessons: 0, reviews: 0, grammarLessons: 0, examsPassed: 0 },
    weekly: { week: weekKey(new Date(now)), xp: 0 },
    xpLog: [],
    placement: null,
  };
}

/** Fill in fields added after a state was saved, so old saves keep working. */
export function migrate(raw: unknown, now = Date.now()): ProgressState {
  const base = initialState(now);
  if (!raw || typeof raw !== "object") return base;
  const s = raw as Partial<ProgressState>;
  return {
    ...base,
    ...s,
    profile: { ...base.profile, ...s.profile },
    inventory: { owned: s.inventory?.owned ?? base.inventory.owned, equipped: { ...base.inventory.equipped, ...s.inventory?.equipped } },
    counters: { ...base.counters, ...s.counters },
    streak: { ...base.streak, ...s.streak },
    version: 1,
  };
}

/** Reset per-day and per-week counters when the calendar moves on. */
export function rollover(s: ProgressState, now = Date.now()): ProgressState {
  const d = new Date(now);
  const today = dayKey(d);
  const week = weekKey(d);
  let next = s;
  if (s.daily.day !== today) next = { ...next, daily: emptyDaily(today) };
  if (s.weekly.week !== week) next = { ...next, weekly: { week, xp: 0 } };
  return next;
}

// ── Quests ────────────────────────────────────────────────────────────────
export function todaysQuests(s: ProgressState): (QuestDef & { progress: number; done: boolean })[] {
  return questsFor(s.daily.day, s.profile.displayName).map((q) => {
    const v = { lessons: s.daily.lessons, xp: s.daily.xp, perfect: s.daily.perfect, pronunciation: s.daily.pronunciation, reviews: s.daily.reviews, words: s.daily.words, minutes: Math.floor(s.daily.seconds / 60) }[q.metric];
    return { ...q, progress: Math.min(v, q.target), done: v >= q.target };
  });
}

function settleQuests(s: ProgressState, now: number, events: DbEvent[], notes: string[]): ProgressState {
  let next = s;
  for (const q of todaysQuests(next)) {
    if (q.done && !next.daily.claimed.includes(q.id)) {
      next = { ...next, coins: next.coins + COINS.quest, daily: { ...next.daily, claimed: [...next.daily.claimed, q.id] } };
      events.push({ table: "daily_quests", row: { day: next.daily.day, quest_id: q.id, completed_at: iso(now) } });
      notes.push(`${tr("퀘스트 완료")}: ${tr(q.label)} (+${COINS.quest} 🐟)`);
    }
  }
  const all = todaysQuests(next);
  if (all.every((q) => q.done) && !next.daily.goalBonus) {
    next = { ...next, daily: { ...next.daily, goalBonus: true }, coins: next.coins + COINS.allQuests };
    next = addXp(next, XP.dailyGoals, "daily-goals", now, events);
    notes.push(`${tr("오늘의 목표 모두 달성!")} +${XP.dailyGoals} XP, +${COINS.allQuests} 🐟`);
  }
  return next;
}

// ── XP ────────────────────────────────────────────────────────────────────
function addXp(s: ProgressState, amount: number, reason: string, now: number, events: DbEvent[]): ProgressState {
  const day = s.daily.day;
  const act = s.activity[day] ?? { xp: 0, seconds: 0, lessons: 0, correct: 0, total: 0 };
  events.push({ table: "xp_transactions", row: { amount, reason, created_at: iso(now), week: s.weekly.week } });
  return {
    ...s,
    xp: s.xp + amount,
    daily: { ...s.daily, xp: s.daily.xp + amount },
    weekly: { ...s.weekly, xp: s.weekly.xp + amount },
    activity: { ...s.activity, [day]: { ...act, xp: act.xp + amount } },
    xpLog: [...s.xpLog, { at: now, amount, reason }].slice(-200),
  };
}

// ── Answers ───────────────────────────────────────────────────────────────
export type AnswerMode = "lesson" | "practice" | "review";

export function recordAnswer(
  s: ProgressState,
  ex: Exercise,
  correct: boolean,
  opts: { mode: AnswerMode; lessonId: string | null; answer?: string; useHearts: boolean },
  now = Date.now(),
): Result {
  const events: DbEvent[] = [];
  const skills = { ...s.skills };
  for (const t of ex.tags) {
    const cur = skills[t] ?? { correct: 0, total: 0 };
    skills[t] = { correct: cur.correct + (correct ? 1 : 0), total: cur.total + 1 };
  }
  const missed = { ...s.missed };
  const srs = { ...s.srs };
  const key = `ex:${ex.id}`;
  if (!correct) {
    missed[ex.id] = (missed[ex.id] ?? 0) + 1;
    // Wrong answers are queued for review and prioritised.
    srs[key] = srs[key] ? review(srs[key], false, now) : { ...newItem(key, now), lapses: 1 };
    events.push({ table: "srs_items", row: srs[key] });
  } else if (opts.mode === "review" && srs[key]) {
    srs[key] = review(srs[key], true, now);
    events.push({ table: "srs_items", row: srs[key] });
  }
  const day = s.daily.day;
  const act = s.activity[day] ?? { xp: 0, seconds: 0, lessons: 0, correct: 0, total: 0 };
  const hearts = !correct && opts.useHearts ? loseHeart(s.hearts, now) : s.hearts;
  const isPron = ex.tags.some((t) => t.startsWith("pron:"));
  events.push({
    table: "user_answers",
    row: { exercise_id: ex.id, lesson_id: opts.lessonId, correct, answer: opts.answer ?? null, mode: opts.mode, tags: ex.tags, answered_at: iso(now) },
  });
  return {
    state: {
      ...s,
      skills,
      missed,
      srs,
      hearts,
      activity: { ...s.activity, [day]: { ...act, correct: act.correct + (correct ? 1 : 0), total: act.total + 1 } },
      counters: { ...s.counters, pronunciationExercises: s.counters.pronunciationExercises + (isPron && correct ? 1 : 0) },
    },
    events,
  };
}

/** Review an SRS item that is not an exercise (e.g. a vocabulary card). */
export function reviewKey(s: ProgressState, key: string, correct: boolean, now = Date.now()): Result {
  const item = review(s.srs[key] ?? newItem(key, now), correct, now);
  return { state: { ...s, srs: { ...s.srs, [key]: item } }, events: [{ table: "srs_items", row: item }] };
}

// ── Lessons ───────────────────────────────────────────────────────────────
export interface LessonSummary {
  accuracy: number;
  passed: boolean;
  perfect: boolean;
  xp: number;
  coins: number;
  levelUp: number | null;
  streak: number;
  streakMilestone?: number;
  achievements: string[];
  notes: string[];
}

export function completeLesson(
  s0: ProgressState,
  lesson: Lesson,
  tally: { correct: number; total: number },
  now = Date.now(),
): Result & { summary: LessonSummary } {
  const events: DbEvent[] = [];
  const notes: string[] = [];
  let s = rollover(s0, now);
  const accuracy = tally.total ? tally.correct / tally.total : 0;
  const passed = accuracy >= lesson.passAccuracy;
  const perfect = tally.total > 0 && tally.correct === tally.total;
  const prev = s.lessons[lesson.id] ?? { attempts: 0, completions: 0, bestAccuracy: 0, passed: false, lastCompleted: null };
  const rec: LessonRecord = {
    attempts: prev.attempts + 1,
    completions: prev.completions + (passed ? 1 : 0),
    bestAccuracy: Math.max(prev.bestAccuracy, accuracy),
    passed: prev.passed || passed,
    lastCompleted: passed ? now : prev.lastCompleted,
  };
  s = { ...s, lessons: { ...s.lessons, [lesson.id]: rec } };
  events.push({ table: "lesson_progress", row: { lesson_id: lesson.id, ...rec } });

  const levelBefore = levelFromXp(s.xp).level;
  let xp = 0;
  let coins = 0;
  let streakMilestone: number | undefined;
  if (passed) {
    // Replays still earn XP (practice is learning) but exam XP and coins are only paid once.
    const firstPass = !prev.passed;
    xp = lesson.kind === "exam" && !firstPass ? XP.lesson + (perfect ? XP.perfectBonus : 0) : lessonXp(lesson.kind, perfect);
    coins = COINS.lesson + (perfect ? COINS.perfect : 0) + (lesson.kind === "exam" && firstPass ? COINS.exam : 0);
    s = addXp(s, xp, `lesson:${lesson.id}`, now, events);
    s = { ...s, coins: s.coins + coins };

    const day = s.daily.day;
    const act = s.activity[day] ?? { xp: 0, seconds: 0, lessons: 0, correct: 0, total: 0 };
    const newWords = firstPass ? (lesson.vocabIds ?? []).filter((v) => !s.notebook.includes(v)) : [];
    const srs = { ...s.srs };
    for (const v of newWords) srs[`vocab:${v}`] = newItem(`vocab:${v}`, now);
    for (const v of newWords) events.push({ table: "srs_items", row: srs[`vocab:${v}`] });
    s = {
      ...s,
      srs,
      notebook: [...s.notebook, ...newWords],
      activity: { ...s.activity, [day]: { ...act, lessons: act.lessons + 1 } },
      daily: {
        ...s.daily,
        lessons: s.daily.lessons + 1,
        perfect: s.daily.perfect + (perfect ? 1 : 0),
        pronunciation: s.daily.pronunciation + (lesson.kind === "pronunciation" ? 1 : 0),
        words: s.daily.words + newWords.length,
      },
      counters: {
        ...s.counters,
        perfectLessons: s.counters.perfectLessons + (perfect ? 1 : 0),
        grammarLessons: s.counters.grammarLessons + (lesson.kind === "grammar" ? 1 : 0),
        examsPassed: s.counters.examsPassed + (lesson.kind === "exam" && firstPass ? 1 : 0),
      },
    };
    const st = touchStreak(s.streak, s.daily.day);
    s = { ...s, streak: st.streak };
    if (st.usedFreezes) notes.push(tr("스트릭 보호 {n}개가 사용되어 연속 기록이 유지되었습니다.", { n: st.usedFreezes }));
    if (st.milestone) {
      streakMilestone = st.milestone;
      s = { ...s, coins: s.coins + COINS.streakMilestone };
      notes.push(`${tr("{n}일 연속 학습 달성!", { n: st.milestone })} +${COINS.streakMilestone} 🐟`);
    }
    if (lesson.kind === "exam" && firstPass && unitSkip(s, lesson.unitId)) notes.push(tr("이 단원을 건너뛰었어요. 레슨은 언제든 다시 볼 수 있어요."));
    s = settleQuests(s, now, events, notes);
  }
  const ach = unlockAchievements(s, now, events);
  s = ach.state;
  const levelAfter = levelFromXp(s.xp).level;
  return {
    state: s,
    events,
    summary: {
      accuracy, passed, perfect, xp, coins,
      levelUp: levelAfter > levelBefore ? levelAfter : null,
      streak: s.streak.current, streakMilestone,
      achievements: ach.unlocked, notes,
    },
  };
}

/** Finish a revision session: XP, a heart back, quest progress. */
export function completeReview(s0: ProgressState, tally: { correct: number; total: number }, now = Date.now()): Result & { summary: LessonSummary } {
  const events: DbEvent[] = [];
  const notes: string[] = [];
  let s = rollover(s0, now);
  const accuracy = tally.total ? tally.correct / tally.total : 0;
  const levelBefore = levelFromXp(s.xp).level;
  s = addXp(s, XP.revision, "revision", now, events);
  const heartsBefore = s.hearts.count;
  s = { ...s, coins: s.coins + COINS.revision, hearts: gainHearts(s.hearts, 1, now) };
  if (s.hearts.count > heartsBefore) notes.push(tr("복습으로 하트 1개를 회복했습니다."));
  s = {
    ...s,
    daily: { ...s.daily, reviews: s.daily.reviews + tally.total },
    counters: { ...s.counters, reviews: s.counters.reviews + tally.total },
  };
  const st = touchStreak(s.streak, s.daily.day);
  s = { ...s, streak: st.streak };
  s = settleQuests(s, now, events, notes);
  const ach = unlockAchievements(s, now, events);
  s = ach.state;
  const levelAfter = levelFromXp(s.xp).level;
  return {
    state: s, events,
    summary: {
      accuracy, passed: true, perfect: accuracy === 1, xp: XP.revision, coins: COINS.revision,
      levelUp: levelAfter > levelBefore ? levelAfter : null, streak: s.streak.current,
      streakMilestone: st.milestone, achievements: ach.unlocked, notes,
    },
  };
}

export function addStudyTime(s0: ProgressState, seconds: number, now = Date.now()): Result {
  const events: DbEvent[] = [];
  let s = rollover(s0, now);
  const day = s.daily.day;
  const act = s.activity[day] ?? { xp: 0, seconds: 0, lessons: 0, correct: 0, total: 0 };
  s = { ...s, daily: { ...s.daily, seconds: s.daily.seconds + seconds }, activity: { ...s.activity, [day]: { ...act, seconds: act.seconds + seconds } } };
  s = settleQuests(s, now, events, []);
  return { state: s, events };
}

// ── Achievements ──────────────────────────────────────────────────────────
export function achievementStats(s: ProgressState): AchievementStats {
  const levelsCompleted = courses.filter((c) => {
    const ids = c.units.flatMap((u) => u.lessonIds);
    const fullyAuthored = c.units.every((u) => u.lessonIds.length === u.planned.length);
    return fullyAuthored && ids.length > 0 && ids.every((id) => s.lessons[id]?.passed);
  }).length;
  return {
    lessons: Object.values(s.lessons).filter((l) => l.passed).length,
    grammarLessons: s.counters.grammarLessons,
    pronunciationExercises: s.counters.pronunciationExercises,
    words: s.notebook.length,
    longestStreak: s.streak.longest,
    examsPassed: s.counters.examsPassed,
    perfectLessons: s.counters.perfectLessons,
    reviews: s.counters.reviews,
    levelsCompleted,
  };
}

function unlockAchievements(s: ProgressState, now: number, events: DbEvent[]): { state: ProgressState; unlocked: string[] } {
  const stats = achievementStats(s);
  const unlocked: string[] = [];
  const achievements = { ...s.achievements };
  let coins = s.coins;
  for (const a of ACHIEVEMENTS) {
    if (!achievements[a.id] && a.value(stats) >= a.target) {
      achievements[a.id] = now;
      coins += COINS.achievement;
      unlocked.push(a.id);
      events.push({ table: "user_achievements", row: { achievement_id: a.id, unlocked_at: iso(now) } });
    }
  }
  return { state: { ...s, achievements, coins }, unlocked };
}

// ── Shop ──────────────────────────────────────────────────────────────────
export function buyItem(s: ProgressState, itemId: string, now = Date.now()): Result & { error?: string } {
  const item = shopItemById[itemId];
  if (!item) return { state: s, events: [], error: tr("존재하지 않는 아이템입니다.") };
  if (s.coins < item.price) return { state: s, events: [], error: tr("Fish Coins가 부족합니다.") };
  if (item.category === "powerup") {
    if (s.streak.freezes >= MAX_FREEZES) return { state: s, events: [], error: tr("스트릭 보호는 최대 {n}개까지 보유할 수 있습니다.", { n: MAX_FREEZES }) };
    return {
      state: { ...s, coins: s.coins - item.price, streak: { ...s.streak, freezes: s.streak.freezes + 1 } },
      events: [{ table: "purchases", row: { item_id: itemId, price: item.price, purchased_at: iso(now) } }],
    };
  }
  if (s.inventory.owned.includes(itemId)) return { state: s, events: [], error: tr("이미 보유한 아이템입니다.") };
  return {
    state: { ...s, coins: s.coins - item.price, inventory: { ...s.inventory, owned: [...s.inventory.owned, itemId] } },
    events: [{ table: "purchases", row: { item_id: itemId, price: item.price, purchased_at: iso(now) } }],
  };
}

export function equipItem(s: ProgressState, itemId: string | null, slot: keyof ProgressState["inventory"]["equipped"]): ProgressState {
  if (itemId && !s.inventory.owned.includes(itemId)) return s;
  if (!itemId && slot !== "accessory") return s;
  return { ...s, inventory: { ...s.inventory, equipped: { ...s.inventory.equipped, [slot]: itemId } } };
}

// ── Course unlocking and skipping ─────────────────────────────────────────
const unitOrder: Record<string, number> = Object.fromEntries(courses.flatMap((c) => c.units).map((u, i) => [u.id, i]));

/** How a unit was skipped, or null when it was not (or all its lessons are passed anyway). */
export function unitSkip(s: ProgressState, unitId: string): "test" | "placement" | null {
  const unit = unitById[unitId];
  if (!unit || !(unitId in unitOrder) || unit.lessonIds.every((id) => s.lessons[id]?.passed)) return null;
  if (unit.lessonIds.some((id) => lessonById[id].kind === "exam" && s.lessons[id]?.passed)) return "test";
  return s.placement && unitOrder[unitId] < (unitOrder[s.placement.unitId] ?? 0) ? "placement" : null;
}

/** A unit is done when every lesson is passed, or when it was skipped. */
export function isUnitDone(s: ProgressState, unitId: string): boolean {
  return unitById[unitId].lessonIds.every((id) => s.lessons[id]?.passed) || unitSkip(s, unitId) !== null;
}

/** A unit is open when it is the first of its level, or once it or the unit before it is done. */
export function isUnitUnlocked(s: ProgressState, unitId: string): boolean {
  if (extraCourseByUnit[unitId]) return true;
  const units = courses.find((c) => c.units.some((u) => u.id === unitId))?.units;
  if (!units) return false;
  const i = units.findIndex((u) => u.id === unitId);
  return i === 0 || isUnitDone(s, unitId) || isUnitDone(s, units[i - 1].id);
}

/** Lessons inside a unit unlock in order. Its exam is always open: passing it early skips the unit. */
export function isLessonUnlocked(s: ProgressState, lessonId: string): boolean {
  const lesson = lessonById[lessonId];
  if (!lesson) return false;
  // Extra courses are open from the start: learners pick the test part or situation they need.
  if (extraCourseByUnit[lesson.unitId]) return true;
  if (lesson.kind === "exam" || isUnitDone(s, lesson.unitId)) return true;
  if (!isUnitUnlocked(s, lesson.unitId)) return false;
  const ids = unitById[lesson.unitId].lessonIds;
  const idx = ids.indexOf(lessonId);
  return idx === 0 || !!s.lessons[ids[idx - 1]]?.passed;
}

/** Whether this exam would be taken to skip its unit, before the unit's lessons are finished. */
export function isSkipTest(s: ProgressState, lesson: Lesson): boolean {
  return lesson.kind === "exam" && !extraCourseByUnit[lesson.unitId] && !s.lessons[lesson.id]?.passed
    && unitById[lesson.unitId].lessonIds.some((id) => id !== lesson.id && !s.lessons[id]?.passed);
}

/** Start from the unit the level test found; everything before it counts as known. */
export function applyPlacement(s: ProgressState, unitId: string, now = Date.now()): ProgressState {
  return { ...s, placement: { unitId, at: now }, profile: { ...s.profile, cefr: unitById[unitId].level } };
}

/** Pick a level by hand. Going below the level test result clears it, so those units are studied again. */
export function chooseLevel(s: ProgressState, cefr: CEFR): ProgressState {
  const below = s.placement && LEVELS.indexOf(cefr) < LEVELS.indexOf(unitById[s.placement.unitId]?.level ?? "A1");
  return { ...s, placement: below ? null : s.placement, profile: { ...s.profile, cefr } };
}

/** Next lesson to continue: first unlocked, unpassed lesson of an unfinished unit at the learner's level, then higher levels, then lower ones. */
export function nextLesson(s: ProgressState): Lesson | null {
  const own = LEVELS.indexOf(s.profile.cefr);
  const order = [...LEVELS.slice(own), ...LEVELS.slice(0, own)];
  for (const level of order) {
    const c = courses.find((x) => x.level === level)!;
    for (const u of c.units) if (!isUnitDone(s, u.id)) for (const id of u.lessonIds) if (!s.lessons[id]?.passed && isLessonUnlocked(s, id)) return lessonById[id];
  }
  return null;
}

/** Tags the learner gets wrong most often (min 3 attempts), weakest first. */
export function weakestTags(s: ProgressState, limit = 5): { tag: string; accuracy: number; total: number }[] {
  return Object.entries(s.skills)
    .filter(([, v]) => v.total >= 3)
    .map(([tag, v]) => ({ tag, accuracy: v.correct / v.total, total: v.total }))
    .filter((t) => t.accuracy < 0.8)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, limit);
}
