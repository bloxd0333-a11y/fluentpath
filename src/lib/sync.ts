// Persistence adapters. Local mode keeps the whole state in localStorage.
// Cloud mode (Supabase) stores the snapshot in user_state and writes the
// normalized event rows (answers, XP, lesson progress, SRS, achievements…)
// to their own tables, which power statistics and leaderboards.

import type { SupabaseClient } from "@supabase/supabase-js";
import { levelFromXp, weekKey } from "./gamification";
import { mergeStates, same } from "./merge";
import { migrate, rollover, type DbEvent, type ProgressState } from "./progress";

const LOCAL_KEY = "fluentpath:progress:v1";
const QUEUE_KEY = "fluentpath:queue:v1";
const LINK_KEY = "fluentpath:account:v1";

/** How this device's progress relates to the account it was last synced with. */
export interface AccountLink {
  userId: string;
  /** Snapshot this device and the account last agreed on. */
  base: ProgressState | null;
  /** A write whose reply has not arrived. It may or may not have reached the account. */
  inflight: { id: string; state: ProgressState } | null;
}

export function loadLocal(): ProgressState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    return raw ? migrate(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

export function loadLink(): AccountLink | null {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(localStorage.getItem(LINK_KEY) ?? "null");
  } catch {
    return null;
  }
}

/** The progress and its link are always written together: a link only makes sense next to its state. */
export function saveLocal(s: ProgressState, link: AccountLink | null) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(s));
    if (link) localStorage.setItem(LINK_KEY, JSON.stringify(link));
    else localStorage.removeItem(LINK_KEY);
  } catch {
    /* storage full or blocked: state stays in memory */
  }
}

export function clearLocal() {
  try {
    localStorage.removeItem(LOCAL_KEY);
    localStorage.removeItem(LINK_KEY);
    localStorage.removeItem(QUEUE_KEY);
  } catch {
    /* storage blocked: nothing to clear */
  }
}

// ── Cloud ─────────────────────────────────────────────────────────────────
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

/** Log tables: the same event sent twice is stored once. */
const ONCE_KEYS: Partial<Record<DbEvent["table"], string>> = {
  xp_transactions: "user_id,created_at,reason",
  user_answers: "user_id,exercise_id,answered_at",
  purchases: "user_id,item_id,purchased_at",
};

/** XP a guest earned this week, so it counts in the league once they sign in. */
function guestXpEvents(s: ProgressState): DbEvent[] {
  return s.xpLog
    .filter((x) => weekKey(new Date(x.at)) === s.weekly.week)
    .map((x) => ({ table: "xp_transactions", row: { amount: x.amount, reason: x.reason, created_at: new Date(x.at).toISOString(), week: s.weekly.week } }));
}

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

/** What the store exposes to a sync run. `set` must save state and link in one go. */
export interface SyncTarget {
  get: () => { state: ProgressState; link: AccountLink };
  set: (state: ProgressState, link: AccountLink) => void;
}

/**
 * Bring this device and the account to the same progress. Throws on failure; nothing
 * is lost then, because the local state, its link and the event queue are kept.
 */
export async function syncAccount(sb: SupabaseClient, target: SyncTarget): Promise<void> {
  const { userId } = target.get().link;
  for (let attempt = 0; ; attempt++) {
    const res = await sb.from("user_state").select("state, updated_at, sync_ids").eq("user_id", userId).maybeSingle();
    if (res.error) throw res.error;
    const row = res.data as { state: unknown; updated_at: string; sync_ids: string[] } | null;
    const remote = row ? rollover(migrate(row.state)) : null;

    // Take the local side only now: it may have changed while the request was running.
    const { state: local, link } = target.get();
    const arrived = link.inflight && row?.sync_ids.includes(link.inflight.id);
    const base = arrived ? link.inflight!.state : link.base;
    if (!base) enqueue(guestXpEvents(local));

    const merged = remote ? mergeStates(base, local, remote) : local;
    if (remote && same(merged, remote)) {
      target.set(merged, { userId, base: merged, inflight: null });
      break;
    }

    const id = crypto.randomUUID();
    target.set(local, { userId, base, inflight: { id, state: local } });
    // Millisecond clock, but always later than the version being replaced.
    const stamp = new Date(Math.max(Date.now(), row ? Date.parse(row.updated_at) + 1 : 0)).toISOString();
    const next = { user_id: userId, state: merged, updated_at: stamp, sync_ids: [...(row?.sync_ids ?? []), id].slice(-50) };
    const write = row
      ? await sb.from("user_state").update(next).eq("user_id", userId).eq("updated_at", row.updated_at).select("user_id")
      : await sb.from("user_state").upsert(next, { onConflict: "user_id", ignoreDuplicates: true }).select("user_id");
    if (write.error) throw write.error;
    if (write.data.length) {
      // Keep what the learner did during the request on top of the merged result.
      const now = target.get().state;
      target.set(mergeStates(local, now, merged), { userId, base: merged, inflight: null });
      break;
    }
    // Another device wrote in between: start again from its version.
    if (attempt >= 4) throw new Error("sync_conflict");
  }
  await pushSummary(sb, userId, target.get().link.base!);
  await pushQueue(sb, userId);
}

/** Profile row and daily statistics, derived from the synced snapshot. */
async function pushSummary(sb: SupabaseClient, userId: string, s: ProgressState): Promise<void> {
  const now = new Date().toISOString();
  const today = s.activity[s.daily.day];
  const results = await Promise.all([
    sb.from("profiles").update({
      display_name: s.profile.displayName.slice(0, 40) || "Learner",
      cefr_level: s.profile.cefr,
      total_xp: s.xp,
      level: levelFromXp(s.xp).level,
      avatar: s.inventory.equipped.avatar,
      leaderboard_private: s.profile.leaderboardPrivate,
      updated_at: now,
    }).eq("id", userId),
    sb.from("streaks").upsert({
      user_id: userId, current: s.streak.current, longest: s.streak.longest,
      last_active: s.streak.lastActive, freezes: s.streak.freezes, updated_at: now,
    }),
    ...(today ? [sb.from("learning_stats").upsert(
      { user_id: userId, day: s.daily.day, xp: today.xp, seconds: today.seconds, lessons: today.lessons, correct: today.correct, total: today.total },
      { onConflict: "user_id,day" },
    )] : []),
  ]);
  for (const r of results) if (r.error) throw r.error;
}

async function pushQueue(sb: SupabaseClient, userId: string): Promise<void> {
  const queue = pendingQueue();
  if (!queue.length) return;
  const byTable = new Map<DbEvent["table"], Record<string, unknown>[]>();
  for (const e of queue) {
    const list = byTable.get(e.table) ?? [];
    list.push(toRow(e, userId));
    byTable.set(e.table, list);
  }
  for (const [table, rows] of byTable) {
    const once = ONCE_KEYS[table];
    const conflict = once ?? UPSERT_KEYS[table]!;
    // Keep only the latest row per conflict key inside one batch.
    const dedup = [...new Map(rows.map((r) => [conflict.split(",").map((k) => String(r[k])).join("|"), r])).values()];
    const res = await sb.from(table).upsert(dedup, { onConflict: conflict, ignoreDuplicates: Boolean(once) });
    if (res.error) throw res.error;
  }
  // Remove only what was sent: more events may have been queued meanwhile.
  const sent = new Set(queue.map((e) => JSON.stringify(e)));
  localStorage.setItem(QUEUE_KEY, JSON.stringify(pendingQueue().filter((e) => !sent.has(JSON.stringify(e)))));
}
