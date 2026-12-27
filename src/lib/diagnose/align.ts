import { expandContractions } from "../grading";
import { PREPS, ARTICLES, MODALS, BE, DO, PRONOUN_ROOT, CONJ, POSSESSIVE, sharedVerb, pluralOf, gradeForms, confusion, verbReadings, SKIP_ADV, RELATIVE, SUBJECT, OBJECT } from "./lexicon";

/** One comparable word. A contraction gives two tokens that point at the same displayed word. */
export interface Token {
  w: string;
  /** Index of the word as typed, for highlighting. */
  at: number;
  /** As it should be shown when quoted: "I", "Busan". */
  show: string;
  /** Second reading of a contraction: 's is "is" or "has", 'd is "would" or "had". */
  alt?: string;
  /** A comma, full stop or other mark follows, so the next word belongs to another phrase. */
  end?: boolean;
}

export interface Tokens {
  shown: string[];
  tokens: Token[];
}

const ALT: [string, string, string][] = [["'s", "is", "has"], ["'d", "would", "had"]];

export function tokenize(text: string): Tokens {
  const shown = text.replace(/[’‘`]/g, "'").trim().split(/\s+/).filter(Boolean);
  const tokens: Token[] = [];
  shown.forEach((raw, at) => {
    const word = raw.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "").replace(/(\d)[:,](?=\d)/g, "$1");
    if (!word) return;
    const parts = expandContractions(word).split(/[^a-z0-9'.&]+/).filter(Boolean);
    const plain = raw.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, "");
    parts.forEach((w, i) => tokens.push({ w, at, show: w === "i" ? "I" : parts.length === 1 && tokens.length ? plain : w, alt: i === 1 ? ALT.find(([end, x]) => word.endsWith(end) && w === x)?.[2] : undefined, end: i === parts.length - 1 && /[.,;:!?]['"”)]*$/.test(raw) }));
  });
  // Read 's and 'd as "has" and "had" when a past participle follows.
  tokens.forEach((t, i) => {
    if (!t.alt) return;
    let k = i + 1;
    while (tokens[k] && SKIP_ADV.has(tokens[k].w)) k++;
    const next = tokens[k]?.w ?? "";
    const forms = verbReadings(next).flatMap((r) => r.forms);
    const perfect = next === "been" || next === "better" || (forms.includes("pp") && !forms.includes("base") && (t.w === "would" || next === "got"));
    if (perfect) [t.w, t.show, t.alt] = [t.alt, t.alt, t.w];
  });
  return { shown, tokens };
}

export const sameToken = (a: Token, b: Token) => a.w === b.w || a.alt === b.w || a.w === b.alt;

export function editDistance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)] as number[]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

/** Close enough to be a slip of spelling rather than another word. */
export const looksMisspelt = (a: string, b: string) => {
  const n = Math.max(a.length, b.length);
  return n >= 4 && editDistance(a, b) <= (n >= 8 ? 3 : n >= 5 ? 2 : 1);
};

export const sameNoun = (a: string, b: string) => pluralOf(a) === b || pluralOf(b) === a;
export const sameAdjective = (a: string, b: string) => {
  const forms = (x: string) => [x, ...gradeForms(x)];
  return forms(a).includes(b) || forms(b).includes(a);
};
export const sharedStem = (a: string, b: string) => {
  let n = 0;
  while (n < a.length && a[n] === b[n]) n++;
  return n >= 4 && n >= Math.min(a.length, b.length) * 0.6;
};

const CLASSES = [PREPS, ARTICLES, RELATIVE, new Set([...MODALS, ...DO, ...BE, "have", "has", "had"]), CONJ, new Set([...ARTICLES, ...POSSESSIVE, "some", "any"])];
export const isFunctionWord = (w: string) => CLASSES.some((c) => c.has(w)) || w in PRONOUN_ROOT || w === "not";

function swapCost(a: string, b: string): number {
  if (sharedVerb(a, b) || sameNoun(a, b) || sameAdjective(a, b)) return 0.4;
  if (a in PRONOUN_ROOT && PRONOUN_ROOT[a] === PRONOUN_ROOT[b]) return 0.4;
  if (confusion(a, b)) return 0.6;
  if ((SUBJECT.has(a) || OBJECT.has(a)) && ["which", "who", "whom", "that"].includes(b)) return 0.7;
  if (CLASSES.some((c) => c.has(a) && c.has(b))) return 0.7;
  if (isFunctionWord(a) !== isFunctionWord(b)) return looksMisspelt(a, b) ? 1 : 1.7;
  if (sharedStem(a, b)) return 0.5;
  if (looksMisspelt(a, b)) return 0.55;
  if (a in PRONOUN_ROOT && b in PRONOUN_ROOT) return 0.8;
  return 1.2;
}

export type Op =
  | { type: "same"; g: number; a: number }
  | { type: "swap"; g: number; a: number }
  | { type: "missing"; g: number; a: number }
  | { type: "extra"; g: number; a: number }
  /** The word is there but in another place. */
  | { type: "moved"; g: number; a: number };

export interface Alignment {
  ops: Op[];
  cost: number;
}

/** Word-by-word alignment. For "missing", g is the position where the word belongs. */
export function align(given: Token[], right: Token[]): Alignment {
  const n = given.length;
  const m = right.length;
  const GAP = 0.8;
  const d = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0) as number[]);
  for (let i = 1; i <= n; i++) d[i][0] = i * GAP;
  for (let j = 1; j <= m; j++) d[0][j] = j * GAP;
  const swap = (i: number, j: number) => (sameToken(given[i], right[j]) ? 0 : swapCost(given[i].w, right[j].w));
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++) d[i][j] = Math.min(d[i - 1][j] + GAP, d[i][j - 1] + GAP, d[i - 1][j - 1] + swap(i - 1, j - 1));
  const ops: Op[] = [];
  let i = n;
  let j = m;
  const eq = (x: number, y: number) => Math.abs(x - y) < 1e-9;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && eq(d[i][j], d[i - 1][j - 1] + swap(i - 1, j - 1))) {
      ops.push({ type: sameToken(given[i - 1], right[j - 1]) ? "same" : "swap", g: --i, a: --j });
    } else if (j > 0 && eq(d[i][j], d[i][j - 1] + GAP)) ops.push({ type: "missing", g: i, a: --j });
    else ops.push({ type: "extra", g: --i, a: j });
  }
  ops.reverse();

  // A word that is both extra and missing was put in the wrong place.
  let cost = d[n][m];
  for (const e of ops) {
    if (e.type !== "extra") continue;
    const hit = ops.find((o) => o.type === "missing" && sameToken(given[e.g], right[o.a]));
    if (!hit) continue;
    ops.splice(ops.indexOf(hit), 1);
    const at = ops.indexOf(e);
    ops[at] = { type: "moved", g: e.g, a: hit.a };
    cost -= 0.8;
  }
  // Two neighbours swapped for each other ("you are" / "are you").
  const swaps = ops.filter((o) => o.type === "swap");
  for (const x of swaps)
    for (const y of swaps)
      if (x !== y && x.type === "swap" && y.type === "swap" && sameToken(given[x.g], right[y.a]) && sameToken(given[y.g], right[x.a])) {
        const gx = x.g;
        ops[ops.indexOf(x)] = { type: "moved", g: gx, a: y.a };
        ops[ops.indexOf(y)] = { type: "moved", g: y.g, a: x.a };
        return { ops, cost: cost - 0.8 };
      }
  return { ops, cost };
}

/** The accepted answer nearest to what the learner wrote. favourFirst is how much closer a later answer must be. */
export function nearest(given: string, answers: string[], favourFirst = 0): { given: Tokens; right: Tokens; answer: string; alignment: Alignment } {
  const g = tokenize(given);
  let best = null as { given: Tokens; right: Tokens; answer: string; alignment: Alignment } | null;
  answers.forEach((answer, i) => {
    const right = tokenize(answer);
    const alignment = align(g.tokens, right.tokens);
    alignment.cost += i ? favourFirst : 0;
    if (!best || alignment.cost < best.alignment.cost - 1e-9) best = { given: g, right, answer, alignment };
  });
  return best!;
}
