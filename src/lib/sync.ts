// Persistence adapters. Local mode keeps the whole state in localStorage.
// Cloud mode (Supabase) stores the snapshot in user_state and writes the
// normalized event rows (answers, XP, lesson progress, SRS, achievements…)
// to their own tables, which power statistics and leaderboards.

import type { SupabaseClient } from "@supabase/supabase-js";
import { levelFromXp } from "./gamification";
import { migrate, type DbEvent, type ProgressState } from "./progress";

const LOCAL_KEY = "fluentpath:progress:v1";
const QUEUE_KEY = "fluentpath:queue:v1";

export function loadLocal(): ProgressState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    return raw ? migrate(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

export function saveLocal(s: ProgressState) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(s));
  } catch {
    /* storage full or blocked: state stays in memory */
  }
}

export function clearLocal() {
  try {
    localStorage.removeItem(LOCAL_KEY);
    localStorage.removeItem(QUEUE_KEY);
  } catch {
    /* storage blocked: nothing to clear */
  }
}

// ── Cloud ─────────────────────────────────────────────────────────────────
export async function loadRemote(sb: SupabaseClient, userId: string): Promise<ProgressState | null> {
  const { data, error } = await sb.from("user_state").select("state").eq("user_id", userId).maybeSingle();
  if (error) throw error;
  return data?.state ? migrate(data.state) : null;
}

function pendingQueue(): DbEvent[] {
  try {
    return JSON.parse(localStorage.getItem(QUEUE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

/** Events are queued locally first so nothing is lost while offline. */
export function enqueue(events: DbEvent[]) {
  if (!events.length) return;
  const q = pendingQueue();
  try {
    localStorage.setItem(QUEUE_KEY, JSON.stringify([...q, ...events].slice(-2000)));
  } catch {
    /* storage full or blocked: events are only needed for cloud sync */
  }
}

const UPSERT_KEYS: Partial<Record<DbEvent["table"], string>> = {
  lesson_progress: "user_id,lesson_id",
  srs_items: "user_id,key",
  user_achievements: "user_id,achievement_id",
  daily_quests: "user_id,day,quest_id",
};

function toRow(e: DbEvent, userId: string): Record<string, unknown> {
  switch (e.table) {
    case "lesson_progress":
      return {
        user_id: userId, lesson_id: e.row.lesson_id, attempts: e.row.attempts, completions: e.row.completions,
        best_accuracy: e.row.bestAccuracy, passed: e.row.passed,
        last_completed: e.row.lastCompleted ? new Date(e.row.lastCompleted).toISOString() : null,
      };
    case "srs_items":
      return {
        user_id: userId, key: e.row.key, stage: e.row.stage, due_at: new Date(e.row.due).toISOString(), lapses: e.row.lapses,
        reviews: e.row.reviews, last_reviewed: e.row.lastReviewed ? new Date(e.row.lastReviewed).toISOString() : null,
      };
    default:
      return { user_id: userId, ...e.row };
  }
}

/** Push the snapshot, the profile summary and all queued events. Throws on failure (queue kept). */
export async function pushRemote(sb: SupabaseClient, userId: string, s: ProgressState): Promise<void> {
  const now = new Date().toISOString();
  const lvl = levelFromXp(s.xp).level;
  const r1 = await sb.from("user_state").upsert({ user_id: userId, state: s, updated_at: now });
  if (r1.error) throw r1.error;
  const r2 = await sb.from("profiles").update({
    display_name: s.profile.displayName,
    cefr_level: s.profile.cefr,
    total_xp: s.xp,
    level: lvl,
    avatar: s.inventory.equipped.avatar,
    leaderboard_private: s.profile.leaderboardPrivate,
    updated_at: now,
  }).eq("id", userId);
  if (r2.error) throw r2.error;
  const r3 = await sb.from("streaks").upsert({
    user_id: userId, current: s.streak.current, longest: s.streak.longest,
    last_active: s.streak.lastActive, freezes: s.streak.freezes, updated_at: now,
  });
  if (r3.error) throw r3.error;
  const today = s.activity[s.daily.day];
  if (today) {
    const r4 = await sb.from("learning_stats").upsert(
      { user_id: userId, day: s.daily.day, xp: today.xp, seconds: today.seconds, lessons: today.lessons, correct: today.correct, total: today.total },
      { onConflict: "user_id,day" },
    );
    if (r4.error) throw r4.error;
  }

  const queue = pendingQueue();
  if (!queue.length) return;
  const byTable = new Map<DbEvent["table"], Record<string, unknown>[]>();
  for (const e of queue) {
    const list = byTable.get(e.table) ?? [];
    list.push(toRow(e, userId));
    byTable.set(e.table, list);
  }
  for (const [table, rows] of byTable) {
    const conflict = UPSERT_KEYS[table];
    // Keep only the latest row per conflict key inside one batch.
    const dedup = conflict
      ? [...new Map(rows.map((r) => [conflict.split(",").map((k) => String(r[k])).join("|"), r])).values()]
      : rows;
    const res = conflict ? await sb.from(table).upsert(dedup, { onConflict: conflict }) : await sb.from(table).insert(dedup);
    if (res.error) throw res.error;
  }
  localStorage.setItem(QUEUE_KEY, "[]");
}
