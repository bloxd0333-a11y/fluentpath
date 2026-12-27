// Three-way merge of progress snapshots, so two devices never overwrite each other.
//   base   = the snapshot this device and the account last agreed on (null: never synced)
//   local  = this device now
//   remote = the account now
// Counters add up what both sides earned since `base`; records keep the newest version.

import { unitById } from "@/content/courses";
import { initialState, type DailyCounters, type Placement, type ProgressState } from "./progress";

type Dict<T> = Record<string, T>;

/** Deep equality. The database returns object keys in its own order, so text comparison would not do. */
export function same(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (!a || !b || typeof a !== "object" || typeof b !== "object" || Array.isArray(a) !== Array.isArray(b)) return false;
  const x = a as Dict<unknown>, y = b as Dict<unknown>;
  return [...new Set([...Object.keys(x), ...Object.keys(y)])].every((k) => same(x[k], y[k]));
}
const add = (base = 0, local = 0, remote = 0) => Math.max(0, remote + local - base);

/** Merge maps key by key. A key that was in `base` and is gone from one side was deleted there. */
function mergeDict<T>(base: Dict<T>, local: Dict<T>, remote: Dict<T>, both: (b: T | undefined, l: T, r: T) => T): Dict<T> {
  const out: Dict<T> = {};
  for (const k of new Set([...Object.keys(remote), ...Object.keys(local)])) {
    const b = base[k], l = local[k], r = remote[k];
    if (l !== undefined && r !== undefined) out[k] = both(b, l, r);
    else if (b === undefined) out[k] = l ?? r;
    // Deleted on one side: keep it only if the other side has changed it since.
    else if (!same(l ?? r, b)) out[k] = l ?? r;
  }
  return out;
}

function mergeSet(base: string[], local: string[], remote: string[]): string[] {
  const inBase = new Set(base), inLocal = new Set(local), inRemote = new Set(remote);
  return [...new Set([...remote, ...local])].filter((x) => (inLocal.has(x) && inRemote.has(x)) || !inBase.has(x));
}

/** Adds up every numeric field of a counter record. */
function sumFields<T extends object>(base: T | undefined, local: T, remote: T): T {
  const out = { ...remote } as Dict<unknown>;
  const b = (base ?? {}) as Dict<number>, l = local as Dict<number>, r = remote as Dict<number>;
  for (const k of new Set([...Object.keys(l), ...Object.keys(r)])) out[k] = add(b[k], l[k], r[k]);
  return out as T;
}

/** Field by field: this device wins only where it changed something. */
function changedFields<T extends object>(base: T, local: T, remote: T): T {
  const out = { ...remote } as Dict<unknown>;
  for (const [k, v] of Object.entries(local)) if (!same(v, (base as Dict<unknown>)[k])) out[k] = v;
  return out as T;
}

function mergeDaily(base: DailyCounters | null, l: DailyCounters, r: DailyCounters): DailyCounters {
  if (l.day !== r.day) return l.day > r.day ? l : r;
  const b = base?.day === l.day ? base : null;
  const num = (k: "lessons" | "xp" | "perfect" | "pronunciation" | "reviews" | "words" | "seconds") => add(b?.[k], l[k], r[k]);
  return {
    day: l.day,
    lessons: num("lessons"), xp: num("xp"), perfect: num("perfect"), pronunciation: num("pronunciation"),
    reviews: num("reviews"), words: num("words"), seconds: num("seconds"),
    claimed: [...new Set([...r.claimed, ...l.claimed])],
    goalBonus: l.goalBonus || r.goalBonus,
  };
}

/** Level test results: the side that changed it wins, and the later test if both did. */
function mergePlacement(base: ProgressState | null, l: Placement | null, r: Placement | null): Placement | null {
  if (base) {
    if (same(l, base.placement)) return r;
    if (same(r, base.placement)) return l;
    return (l?.at ?? 0) > (r?.at ?? 0) ? l : r;
  }
  // First sign-in on this device: keep the further one, so the account never loses skipped units.
  const rank = (p: Placement | null) => (p && unitById[p.unitId] ? `${unitById[p.unitId].level}-${String(unitById[p.unitId].index).padStart(2, "0")}` : "");
  return rank(l) > rank(r) ? l : r;
}

export function mergeStates(base: ProgressState | null, local: ProgressState, remote: ProgressState): ProgressState {
  if (base && same(base, local)) return remote;
  if (base && same(base, remote)) return local;

  // A device that never synced holds guest progress: all of it is new to the account.
  const fresh = initialState();
  const b = base ?? fresh;

  const bs = b.streak, ls = local.streak, rs = remote.streak;
  const newer = same(ls, bs) ? rs : same(rs, bs) ? ls
    : (ls.lastActive ?? "") !== (rs.lastActive ?? "") ? ((ls.lastActive ?? "") > (rs.lastActive ?? "") ? ls : rs)
    : ls.current > rs.current ? ls : rs;

  const seen = new Set<string>();
  const xpLog = [...remote.xpLog, ...local.xpLog]
    .filter((x) => { const k = `${x.at}|${x.reason}`; return !seen.has(k) && seen.add(k); })
    .sort((x, y) => x.at - y.at)
    .slice(-200);

  // Settings and equipped items: the account's own win on a device that signs in for the first time.
  const profile = base ? changedFields(base.profile, local.profile, remote.profile) : { ...remote.profile, uiLang: remote.profile.uiLang ?? local.profile.uiLang };
  const equipped = base ? changedFields(base.inventory.equipped, local.inventory.equipped, remote.inventory.equipped) : remote.inventory.equipped;

  const placement = mergePlacement(base, local.placement, remote.placement);
  // A guest's level test counts when they sign in, along with the level it found.
  // If both devices took one, the level follows the test that won.
  const placedHere = !!placement && !same(placement, remote.placement);
  const placedThere = !!placement && !!base && same(placement, remote.placement) && !same(placement, base.placement) && !same(local.placement, base.placement);
  const cefr = placedHere ? local.profile.cefr : placedThere ? remote.profile.cefr : profile.cefr;

  return {
    ...remote,
    placement,
    profile: { ...profile, cefr },
    xp: add(b.xp, local.xp, remote.xp),
    coins: add(b.coins, local.coins, remote.coins),
    hearts: base && !same(local.hearts, base.hearts) ? local.hearts : remote.hearts,
    streak: {
      ...newer,
      longest: same(ls, bs) ? rs.longest : same(rs, bs) ? ls.longest : Math.max(ls.longest, rs.longest),
      freezes: add(bs.freezes, ls.freezes, rs.freezes),
    },
    lessons: mergeDict(b.lessons, local.lessons, remote.lessons, (x, l, r) => ({
      attempts: add(x?.attempts, l.attempts, r.attempts),
      completions: add(x?.completions, l.completions, r.completions),
      bestAccuracy: Math.max(l.bestAccuracy, r.bestAccuracy),
      passed: l.passed || r.passed,
      lastCompleted: Math.max(l.lastCompleted ?? 0, r.lastCompleted ?? 0) || null,
    })),
    skills: mergeDict(b.skills, local.skills, remote.skills, sumFields),
    missed: mergeDict(b.missed, local.missed, remote.missed, add),
    srs: mergeDict(b.srs, local.srs, remote.srs, (x, l, r) =>
      same(l, x) ? r : same(r, x) ? l : (l.lastReviewed ?? 0) > (r.lastReviewed ?? 0) ? l : r),
    notebook: mergeSet(b.notebook, local.notebook, remote.notebook),
    daily: mergeDaily(base?.daily ?? null, local.daily, remote.daily),
    activity: mergeDict(b.activity, local.activity, remote.activity, sumFields),
    achievements: mergeDict(b.achievements, local.achievements, remote.achievements, (_, l, r) => Math.min(l, r)),
    inventory: { owned: mergeSet(b.inventory.owned, local.inventory.owned, [...new Set([...remote.inventory.owned, ...fresh.inventory.owned])]), equipped },
    counters: sumFields(b.counters, local.counters, remote.counters),
    weekly: local.weekly.week !== remote.weekly.week
      ? (local.weekly.week > remote.weekly.week ? local.weekly : remote.weekly)
      : { week: local.weekly.week, xp: add(b.weekly.week === local.weekly.week ? b.weekly.xp : 0, local.weekly.xp, remote.weekly.xp) },
    xpLog,
  };
}
