import type { Exercise } from "@/content/types";
import { tr } from "./i18n";

const CONTRACTIONS: [RegExp, string][] = [
  [/\bi'm\b/g, "i am"],
  [/\b(you|we|they)'re\b/g, "$1 are"],
  [/\b(he|she|it|that|there|what|who)'s\b/g, "$1 is"],
  [/\b(i|you|we|they)'ve\b/g, "$1 have"],
  [/\b(i|you|he|she|we|they)'ll\b/g, "$1 will"],
  [/\b(i|you|he|she|we|they)'d\b/g, "$1 would"],
  [/\bcan't\b/g, "can not"],
  [/\bcannot\b/g, "can not"],
  [/\bwon't\b/g, "will not"],
  [/\b(is|are|was|were|do|does|did|have|has|had|could|would|should)n't\b/g, "$1 not"],
];

export function expandContractions(s: string): string {
  return CONTRACTIONS.reduce((t, [re, rep]) => t.replace(re, rep), s);
}

/** Normalise an English answer: case, curly quotes, contractions, punctuation, spacing. */
export function normalizeEn(s: string): string {
  let t = expandContractions(s.toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"').trim());
  t = t.replace(/(\d):(\d\d)/g, "$1$2");
  return t.replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
}

/** Normalise a Korean answer: remove spaces/punctuation and the most common sentence endings. */
export function normalizeKo(s: string): string {
  return s
    .replace(/[\s.,!?~"'“”‘’…·]/g, "")
    .replace(/(입니다|이에요|예요|이다|이야|야|요|다)$/u, "");
}

const hasHangul = (s: string) => /[\uac00-\ud7a3]/.test(s);

export function matchesAny(input: string, answers: string[]): boolean {
  if (!input.trim()) return false;
  const ko = answers.some(hasHangul);
  const norm = ko ? normalizeKo : normalizeEn;
  // "he's" may stand for "he is" or "he has": compare both readings.
  const variants = (x: string) => {
    const n = norm(x);
    return ko ? [n] : [n, n.replace(/\b(he|she|it|that|there|what|who) is\b/g, "$1 has")];
  };
  // Answers that are only punctuation (";") have nothing left after normalising.
  const symbols = answers.filter((a) => !norm(a));
  if (!norm(input)) return symbols.some((a) => a.trim() === input.trim());
  const given = variants(input);
  return answers.some((a) => variants(a).some((v) => given.includes(v)));
}

/** Case, spacing and the final full stop aside, exactly what was typed. */
export const punctuationKey = (s: string) => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim().replace(/[.!?]+$/, "");

/** When a sentence differs from its correction only in punctuation, punctuation has to be right. */
function matchesCorrection(input: string, sentence: string, answers: string[]): boolean {
  if (!matchesAny(sentence, answers)) return matchesAny(input, answers);
  return answers.some((a) => punctuationKey(a) === punctuationKey(input));
}

export interface RequirementResult {
  label: string;
  met: boolean;
}

export function checkRequirements(text: string, reqs: { pattern: string; label: string }[]): RequirementResult[] {
  const t = text.toLowerCase().replace(/[’‘]/g, "'");
  return reqs.map((r) => ({ label: r.label, met: new RegExp(r.pattern, "i").test(t) }));
}

export const wordCount = (s: string) => (s.trim().match(/[A-Za-z'’-]+/g) ?? []).length;

const ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const TENS = "twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
const numberWord = (n: number) => (n < 20 ? ONES[n] : TENS[Math.floor(n / 10) - 2] + (n % 10 ? ` ${ONES[n % 10]}` : ""));

/** Speech recognition writes "five" as "5" and "five dollars" as "$5": spell numbers below 100 out. */
const sayNumbers = (s: string) =>
  s.replace(/\$(\d+)/g, "$1 dollars").replace(/\b(\d{1,2}):00\b/g, "$1 o'clock").replace(/\b(\d{1,2}):(\d\d)\b/g, "$1 $2").replace(/(?<![\d.,])\d{1,2}(?![\d.,]*\d)/g, (n) => numberWord(Number(n)));

/** Word-level similarity between a speech transcript and its target (0–1). */
export function speechScore(transcript: string, target: string): { score: number; missed: string[] } {
  const said = normalizeEn(sayNumbers(transcript)).split(" ").filter(Boolean);
  const want = normalizeEn(sayNumbers(target)).split(" ").filter(Boolean);
  if (want.length === 0) return { score: 0, missed: [] };
  const pool = [...said];
  const missed: string[] = [];
  for (const w of want) {
    const i = pool.indexOf(w);
    if (i >= 0) pool.splice(i, 1);
    else missed.push(w);
  }
  return { score: (want.length - missed.length) / want.length, missed };
}

export type Response =
  | { kind: "choice"; index: number }
  | { kind: "text"; value: string }
  | { kind: "speech"; transcript: string }
  | { kind: "skipped" };

export interface GradeResult {
  correct: boolean;
  /** Excluded from accuracy (e.g. microphone unavailable and learner skipped). */
  skipped?: boolean;
  /** Learner's answer, shown back in feedback. */
  given?: string;
  /** Specific note about the learner's wrong answer (trap or wrong option). */
  note?: string;
  requirements?: RequirementResult[];
  speech?: { score: number; missed: string[] };
}

export function grade(ex: Exercise, r: Response): GradeResult {
  if (r.kind === "skipped") return { correct: false, skipped: true };
  switch (ex.type) {
    case "mcq":
    case "read": {
      if (r.kind !== "choice") return { correct: false };
      const correct = r.index === ex.answer;
      return { correct, given: ex.options[r.index]?.text, note: correct ? undefined : ex.options[r.index]?.why };
    }
    case "fill": {
      if (r.kind !== "text") return { correct: false };
      const correct = matchesAny(r.value, ex.answers);
      const trapKey = Object.keys(ex.traps ?? {}).find((k) => normalizeEn(k) === normalizeEn(r.value));
      return { correct, given: r.value, note: !correct && trapKey ? ex.traps![trapKey] : undefined };
    }
    case "order":
    case "translate":
    case "transform":
      if (r.kind !== "text") return { correct: false };
      return { correct: matchesAny(r.value, ex.answers), given: r.value };
    case "correct":
      if (r.kind !== "text") return { correct: false };
      return { correct: matchesCorrection(r.value, ex.sentence, ex.answers), given: r.value };
    case "listen":
      if (r.kind === "choice") {
        const picked = ex.options?.[r.index] ?? "";
        return { correct: matchesAny(picked, ex.answers), given: picked };
      }
      if (r.kind !== "text") return { correct: false };
      return { correct: matchesAny(r.value, ex.answers), given: r.value };
    case "speak": {
      const text = r.kind === "speech" ? r.transcript : r.kind === "text" ? r.value : "";
      if (ex.mode === "repeat") {
        const s = speechScore(text, ex.target);
        return { correct: s.score >= 0.75, given: text, speech: s };
      }
      const reqs = checkRequirements(text, ex.requirements ?? []);
      return { correct: reqs.every((q) => q.met) && wordCount(text) >= 3, given: text, requirements: reqs };
    }
    case "write": {
      if (r.kind !== "text") return { correct: false };
      const reqs = checkRequirements(r.value, ex.requirements);
      const words = wordCount(r.value);
      reqs.unshift({ label: tr("{n}단어 이상 (현재 {w}단어)", { n: ex.minWords, w: words }), met: words >= ex.minWords });
      return { correct: reqs.every((q) => q.met), given: r.value, requirements: reqs };
    }
  }
}

/** The answer to display after a question. */
export function correctAnswerText(ex: Exercise): string {
  switch (ex.type) {
    case "mcq":
    case "read":
      return ex.options[ex.answer].text;
    case "listen":
      return ex.answers[0];
    case "speak":
      return ex.mode === "repeat" ? ex.target : "";
    case "write":
      return ex.sample;
    case "order":
      return ex.spell ? ex.words.join("") : ex.answers[0];
    default:
      return ex.answers[0];
  }
}
