// Spaced repetition: items return immediately, then after 1, 3, 7, 14 and 30 days.
// A wrong answer sends the item back to the start and raises its priority.

export const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30];
const DAY = 86_400_000;

export interface SrsItem {
  /** "vocab:<id>" or "ex:<exerciseId>" */
  key: string;
  stage: number;
  due: number;
  lapses: number;
  reviews: number;
  lastReviewed: number | null;
}

export function newItem(key: string, now = Date.now()): SrsItem {
  // "Immediately after learning": first review is due at once.
  return { key, stage: 0, due: now, lapses: 0, reviews: 0, lastReviewed: null };
}

export function review(item: SrsItem, correct: boolean, now = Date.now()): SrsItem {
  if (!correct) {
    return { ...item, stage: 0, due: now + 10 * 60 * 1000, lapses: item.lapses + 1, reviews: item.reviews + 1, lastReviewed: now };
  }
  const stage = Math.min(item.stage + 1, INTERVAL_DAYS.length - 1);
  const days = INTERVAL_DAYS[stage];
  return { ...item, stage, due: now + days * DAY, reviews: item.reviews + 1, lastReviewed: now };
}

/** Due items, most-missed first, then oldest due. */
export function dueItems(items: Record<string, SrsItem>, now = Date.now()): SrsItem[] {
  return Object.values(items)
    .filter((i) => i.due <= now)
    .sort((a, b) => b.lapses - a.lapses || a.due - b.due);
}

export function upcoming(items: Record<string, SrsItem>, now = Date.now()): { label: string; count: number }[] {
  const buckets = [
    { label: "지금", max: 0 },
    { label: "내일", max: 1 },
    { label: "3일 이내", max: 3 },
    { label: "1주 이내", max: 7 },
    { label: "1달 이내", max: 31 },
  ];
  const counts = buckets.map((b) => ({ label: b.label, count: 0 }));
  for (const i of Object.values(items)) {
    const d = Math.max(0, Math.ceil((i.due - now) / DAY));
    const idx = buckets.findIndex((b) => d <= b.max);
    if (idx >= 0) counts[idx].count++;
  }
  return counts;
}

export const isMastered = (i: SrsItem) => i.stage >= 4;
