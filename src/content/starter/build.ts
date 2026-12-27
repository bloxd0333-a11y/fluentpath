import type { Exercise, Feedback, Lesson, LessonGuide, LessonKind, Unit, VocabEntry } from "../types";
import type { PlannedLesson } from "../blueprint";
import { IPA } from "./ipa";

/**
 * Authoring helpers for the starter level (A0): learners who have never met English.
 *
 * A lesson is written as short tables, one item per line with "|" between the fields, and the
 * exercises are built from them, so every word and sentence is met by ear, by eye and by hand.
 * Notes on wrong answers come from the same tables.
 *
 * Ids follow from position: unit "a0-u1", lesson "a0-u1-l1", exercise "a0-u1-l1-e1".
 * Append to a list rather than inserting into it, or saved progress moves to another lesson.
 */

type Draft<T = Exercise> = T extends Exercise ? Omit<T, "id" | "tags"> & { tags?: string[] } : never;

export interface Word { en: string; ko: string; sound: string; note: string; ex: string; exKo: string; focus?: string }
export interface Letter { cap: string; low: string; name: string; note: string; word: string; wordKo: string; sound: string }
interface Sentence { en: string; gap: string; frame: string; ko: string; note: string; wrong: { text: string; why: string; broken: boolean }[]; rule: string; tip: string }
interface Phrase { en: string; ko: string; note: string }
interface Sound { spell: string; ko: string; note: string }

interface Ctx {
  /** Lesson id: varies which items each question picks. */
  id: string;
  /** Position in the whole level, so the kinds of question rotate through the words. */
  n: number;
  /** Everything taught earlier in the unit, for reviews and exams. */
  words: Word[];
  letters: Letter[];
  sentences: Sentence[];
  phrases: Phrase[];
  sounds: Sound[];
}
type Listen = [en: string, ko: string, note?: string];
interface LessonDraft {
  kind: LessonKind;
  title: string;
  titleKo: string;
  objective: string;
  points: string;
  words?: Word[];
  /** Words that go into the learner's notebook. */
  notebook?: boolean;
  letters?: Letter[];
  /** Letters from earlier lessons that this one practises. */
  again?: string;
  sentences?: Sentence[];
  phrases?: Phrase[];
  sounds?: Sound[];
  /** Sentences whose wrong forms are shown on the study page. */
  mistakes?: Sentence[];
  /** The sentence frame of the lesson and how to handle it. */
  frame?: { rule: string; tip: string };
  /** What the study page lists to listen to. */
  listen: Listen[];
  make: (c: Ctx) => Draft[];
}

// ── Reading the tables ────────────────────────────────────────────────────
const rows = (t: string, min: number, max = min): string[][] =>
  t.trim().split("\n").map((l) => {
    const cells = l.split("|").map((x) => x.trim());
    if (cells.length < min || cells.length > max) throw new Error(`Starter content: expected ${min}-${max} fields in "${l.trim()}"`);
    return cells;
  });
/** "wrong: why; wrong: why" */
const notes = (t: string) => t.split(";").map((x) => x.trim()).filter(Boolean).map((x) => {
  const i = x.indexOf(": ");
  if (i < 0) throw new Error(`Starter content: no note in "${x}"`);
  return { text: x.slice(0, i), why: x.slice(i + 2) };
});
const readWords = (t: string): Word[] => rows(t, 6, 7).map(([en, ko, sound, note, ex, exKo, focus]) => ({ en, ko, sound, note, ex, exKo, focus }));
const readPhrases = (t: string): Phrase[] => rows(t, 3).map(([en, ko, note]) => ({ en, ko, note }));
const readSentences = (t: string, rule: string, tip: string): Sentence[] => rows(t, 4).map(([raw, ko, note, w]) => {
  const m = raw.match(/\{(.+?)\}/);
  if (!m) throw new Error(`Starter content: no {gap} in "${raw}"`);
  return {
    en: raw.replace(m[0], m[1]), gap: m[1], frame: raw.replace(m[0], "___"), ko, note, rule, tip,
    // "!" marks a word that makes the sentence wrong in itself, not only for this meaning.
    wrong: notes(w).map((x) => ({ text: x.text.replace(/^!/, ""), why: x.why, broken: x.text.startsWith("!") })),
  };
});

// ── Small tools ───────────────────────────────────────────────────────────
function hash(s: string) {
  let x = 7;
  for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0;
  return Math.imul(x ^ (x >>> 15), 2654435761) >>> 0;
}
const mixed = <T,>(list: T[], seed: string, key: (x: T) => string) => [...list].sort((a, b) => hash(key(a) + seed) - hash(key(b) + seed));
const unique = <T,>(list: T[], key: (x: T) => string) => list.filter((x, i) => list.findIndex((y) => key(y) === key(x)) === i);
const at = <T,>(list: T[], i: number) => list[((i % list.length) + list.length) % list.length];

/** Picks 은/는, 이/가, 을/를 … by the last Korean syllable of what comes before. */
export function josa(before: string, closed: string, open: string): string {
  const last = [...before].reverse().find((c) => /[가-힣]/.test(c));
  return last && (last.charCodeAt(0) - 0xac00) % 28 > 0 ? closed : open;
}
const PAIRS: [string, string][] = [["은", "는"], ["이", "가"], ["을", "를"], ["과", "와"], ["이라고", "라고"], ["이라는", "라는"], ["이라서", "라서"], ["이었습니다", "였습니다"]];
/** Corrects the particle after a bracketed sound: [쿡]와 → [쿡]과. */
const fixJosa = (s: string) => s.replace(/\[([^\]]*[가-힣])\](은|는|이|가|을|를|과|와|이라고|라고|이라는|라는|이라서|라서|이었습니다|였습니다)(?![가-힣])/g, (_, sound: string, p: string) => {
  const [closed, open] = PAIRS.find((x) => x.includes(p))!;
  return `[${sound}]${josa(sound, closed, open)}`;
});
/** Applies it to every text the learner reads. */
const deepJosa = <T,>(x: T): T => (typeof x === "string" ? fixJosa(x) : Array.isArray(x) ? x.map(deepJosa) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, deepJosa(v)])) : x) as T;
const read = (w: Word) => `‘${w.en}’[${w.sound}]`;
const bare = (s: string) => s.replace(/[.,!?]+$/g, "");
const wordsIn = (s: string) => s.split(" ").length;
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Sentences fit for typing what you hear: short, no names, no abbreviations. */
const dictatable = (s: string) => wordsIn(s) >= 2 && wordsIn(s) <= 6 && !/\s(?!I\b|I')[A-Z]/.test(s) && !/[0-9:"]/.test(s);
const NUMBERS: Record<string, string> = { zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9", ten: "10", eleven: "11", twelve: "12", fifteen: "15", twenty: "20", thirty: "30" };
/** The same sentence with numbers in digits. */
const digits = (s: string) => {
  const t = s.replace(/\b[A-Za-z]+\b/g, (w) => NUMBERS[w.toLowerCase()] ?? w);
  return t === s ? [] : [t];
};
const vocabId = (w: Word) => `a0-${w.en.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "")}`;

// ── Questions about words ─────────────────────────────────────────────────
const wordNote = (w: Word) => `${read(w)}${josa(w.sound, "은", "는")} ‘${w.ko}’${josa(w.ko, "이라는", "라는")} 뜻입니다. ${w.note}`;
const wordTip = {
  ear: (w: Word, o: Word) => o.en[0].toLowerCase() === w.en[0].toLowerCase()
    ? `‘${o.en}’도 같은 글자로 시작합니다. 첫소리만 듣지 말고 [${w.sound}] 끝까지 들으세요.`
    : `첫소리에 집중하세요. [${w.sound}]와 [${o.sound}]는 시작부터 다릅니다.`,
  eye: (w: Word, o: Word) => w.en[0].toLowerCase() === o.en[0].toLowerCase()
    ? `‘${w.en}’와 ‘${o.en}’는 첫 글자가 같습니다. 두 번째 글자부터 끝까지 비교하며 [${w.sound}]라고 읽어 보세요.`
    : `‘${w.en}’의 첫 글자는 ${w.en[0]}, ‘${o.en}’의 첫 글자는 ${o.en[0]}입니다. 글자를 손으로 짚으며 [${w.sound}]${josa(w.sound, "이라고", "라고")} 읽어 보세요.`,
  hand: (w: Word) => `${[...w.en].join("-")} 순서로 글자를 하나씩 말하면서 종이에 세 번 써 보세요.`,
  line: (w: Word) => `낱말만 외우지 말고 ‘${w.ex}’ 문장을 통째로 소리 내어 말해 보세요.`,
};
const wordFeedback = (w: Word, tip: string): Feedback => ({ explain: wordNote(w), rule: `${w.en} = ${w.ko}`, tip, extra: { en: w.ex, ko: w.exKo } });
/** Other words to choose from: same kind first, never one with the same meaning or sound. */
function others(w: Word, near: Word[], far: Word[], seed: string, count: number): Word[] {
  const ok = (o: Word) => o.en.toLowerCase() !== w.en.toLowerCase() && o.ko !== w.ko && o.sound !== w.sound;
  return unique(unique([...mixed(near.filter(ok), seed, (x) => x.en), ...mixed(far.filter(ok), seed, (x) => x.en)], (x) => x.en.toLowerCase()), (x) => x.ko).slice(0, count);
}
type Ask = (w: Word, o: Word[]) => Draft;
const tagged = (w: Word) => ({ tags: [`vocab:${vocabId(w)}`] });

const hearMeaning: Ask = (w, o) => ({
  type: "listen", mode: "choose", audio: w.en, question: "들은 낱말은 무슨 뜻일까요?", options: [w.ko, ...o.map((x) => x.ko)], answers: [w.ko], ...tagged(w),
  notes: Object.fromEntries(o.map((x) => [x.ko, `‘${x.ko}’${josa(x.ko, "은", "는")} 영어로 ${read(x)}입니다. 들린 소리는 [${w.sound}]였습니다.`])),
  feedback: wordFeedback(w, wordTip.ear(w, o[0])),
});
const hearSpelling: Ask = (w, o) => ({
  type: "listen", mode: "choose", audio: w.en, question: "들은 낱말을 고르세요.", options: [w.en, ...o.map((x) => x.en)], answers: [w.en], ...tagged(w),
  notes: Object.fromEntries(o.map((x) => [x.en, `${read(x)}${josa(x.sound, "은", "는")} ‘${x.ko}’입니다. 들린 낱말은 [${w.sound}], 글자로는 ${w.en}입니다.`])),
  feedback: wordFeedback(w, wordTip.eye(w, o[0])),
});
const seeMeaning: Ask = (w, o) => ({
  type: "mcq", prompt: w.en, promptKo: "무슨 뜻일까요?", answer: 0, ...tagged(w),
  options: [{ text: w.ko, why: `${read(w)}의 뜻입니다.` }, ...o.map((x) => ({ text: x.ko, why: `‘${x.ko}’${josa(x.ko, "은", "는")} 영어로 ${read(x)}입니다.` }))],
  feedback: wordFeedback(w, wordTip.line(w)),
});
const seeEnglish: Ask = (w, o) => ({
  type: "mcq", prompt: w.ko, promptKo: "영어로 무엇일까요?", answer: 0, ...tagged(w),
  options: [{ text: w.en, why: `[${w.sound}]${josa(w.sound, "이라고", "라고")} 읽습니다.` }, ...o.map((x) => ({ text: x.en, why: `${read(x)}${josa(x.sound, "은", "는")} ‘${x.ko}’${josa(x.ko, "이라는", "라는")} 뜻입니다.` }))],
  feedback: wordFeedback(w, wordTip.eye(w, o[0])),
});
const spells = (w: Word) => /^[A-Za-z]{3,8}$/.test(w.en);
const spell = (w: Word): Draft => ({
  type: "order", spell: true, ko: `${w.ko} [${w.sound}]`, words: [...w.en], answers: [[...w.en].join(" ")], ...tagged(w),
  feedback: wordFeedback(w, wordTip.hand(w)),
});
/** The word's own example with the word taken out, or null when it does not appear in that form. */
const holeOf = (w: Word) => {
  const re = new RegExp(`(^|[^A-Za-z])(${esc(w.en)})(?![A-Za-z'])`, "i");
  return re.test(w.ex) && w.ex.length > w.en.length + 2 ? { sentence: w.ex.replace(re, "$1___"), word: w.ex.match(re)![2] } : null;
};
const gapChoice: Ask = (w, o) => ({
  type: "mcq", prompt: holeOf(w)!.sentence, promptKo: w.exKo, answer: 0, ...tagged(w),
  options: [{ text: w.en, why: `‘${w.ko}’${josa(w.ko, "이", "가")} 들어갈 자리입니다.` }, ...o.map((x) => ({ text: x.en, why: `${read(x)}${josa(x.sound, "은", "는")} ‘${x.ko}’${josa(x.ko, "이라서", "라서")} 이 문장의 뜻과 맞지 않습니다.` }))],
  feedback: wordFeedback(w, wordTip.line(w)),
});
const gapType = (w: Word): Draft => ({
  type: "fill", sentence: holeOf(w)!.sentence, hint: `${w.exKo} · ${w.en[0].toLowerCase()}로 시작해요 (${w.en.length}글자)`, answers: [w.en, ...digits(w.en)], ...tagged(w),
  feedback: wordFeedback(w, wordTip.hand(w)),
});
const orderLine = (en: string, ko: string, feedback: Feedback): Draft => ({ type: "order", ko, words: en.split(" "), answers: [en], feedback });
const say = (en: string, feedback: Feedback): Draft => ({ type: "speak", mode: "repeat", target: en, tags: ["speaking"], feedback });

function askWords(list: Word[], c: Ctx, typed: boolean): Draft[] {
  const o = (w: Word, n = 3) => others(w, list, c.words, c.id + w.en, n);
  const turn = (i: number) => at(list, i + c.n);
  const holes = list.filter(holeOf);
  const hole = (i: number) => at(holes, i + c.n);
  const long = list.filter((w) => wordsIn(w.ex) >= 3);
  const out: Draft[] = [hearMeaning(turn(0), o(turn(0), 2)), seeMeaning(turn(1), o(turn(1))), hearSpelling(turn(2), o(turn(2)))];
  const s = list.filter(spells);
  if (s.length) out.push(spell(at(s, c.n + 3)));
  out.push(seeEnglish(turn(4), o(turn(4))));
  if (holes.length) out.push(gapChoice(hole(3), o(hole(3), 2)));
  const l = at(long, c.n + 1);
  if (long.length) out.push(orderLine(l.ex, l.exKo, { explain: `영어는 한국어와 말의 순서가 다릅니다. ${l.ex} = ${l.exKo} ${l.note}`, rule: l.ex, tip: wordTip.line(l), extra: { en: at(long, c.n + 2).ex, ko: at(long, c.n + 2).exKo } }));
  if (typed && holes.length > 1) out.push(gapType(hole(1)));
  const r = at(long.length ? long : list, c.n + 3);
  out.push(say(r.ex, { explain: `${r.exKo} ${r.note}`, rule: `${r.en} [${r.sound}]`, tip: "먼저 천천히 듣기로 두 번 듣고, 끊지 말고 한 번에 말해 보세요.", extra: { en: r.ex, ko: r.exKo } }));
  return out;
}

// ── Questions about sentences ─────────────────────────────────────────────
const lineFeedback = (s: Sentence, extra: Sentence): Feedback => ({ explain: s.note, rule: s.rule, tip: s.tip, extra: { en: extra.en, ko: extra.ko } });
const sentenceChoice = (s: Sentence, extra: Sentence): Draft => ({
  type: "mcq", prompt: s.frame, promptKo: s.ko, answer: 0, tags: ["grammar"],
  options: [{ text: s.gap, why: s.note }, ...s.wrong.map(({ text, why }) => ({ text, why }))],
  feedback: lineFeedback(s, extra),
});
const sentenceFill = (s: Sentence, extra: Sentence): Draft => ({
  type: "fill", sentence: s.frame, hint: s.ko, answers: [s.gap, ...digits(s.gap)], traps: Object.fromEntries(s.wrong.map((w) => [w.text, w.why])), tags: ["grammar"],
  feedback: lineFeedback(s, extra),
});
const sentenceFix = (s: Sentence, extra: Sentence): Draft | null => {
  const w = s.wrong.find((x) => x.broken);
  return w ? { type: "correct", sentence: s.frame.replace("___", w.text), answers: [s.en, ...digits(s.en)], tags: ["grammar"], feedback: { ...lineFeedback(s, extra), explain: `${s.ko} ${w.why}` } } : null;
};
const hearLine = (p: Phrase, o: Phrase[], tip: string): Draft => ({
  type: "listen", mode: "choose", audio: p.en, question: "들은 문장은 무슨 뜻일까요?", options: [p.ko, ...o.map((x) => x.ko)], answers: [p.ko], tags: ["listening"],
  notes: Object.fromEntries(o.map((x) => [x.ko, `그 뜻이라면 영어로는 ‘${x.en}’입니다. 들린 문장은 ‘${p.en}’입니다.`])),
  feedback: { explain: p.note, rule: `${bare(p.en)} = ${bare(p.ko)}`, tip, extra: { en: o[0].en, ko: o[0].ko } },
});
const dictation = (p: Phrase, extra: Phrase, tip: string): Draft => ({
  type: "listen", mode: "type", audio: p.en, answers: [p.en, ...digits(p.en)], tags: ["listening"],
  feedback: { explain: `${p.ko} ${p.note}`, rule: p.en, tip, extra: { en: extra.en, ko: extra.ko } },
});
const phraseOthers = (p: Phrase, list: Phrase[], seed: string, n = 2) => unique(mixed(list.filter((x) => x.ko !== p.ko && x.en !== p.en), seed, (x) => x.en), (x) => x.ko).slice(0, n);

function askSentences(list: Sentence[], c: Ctx, typed: boolean): Draft[] {
  const s = (i: number) => at(list, i);
  const asPhrase = list.map((x): Phrase => x);
  const fix = [s(3), ...list].map((x) => sentenceFix(x, s(0))).find(Boolean);
  const dict = asPhrase.filter((p) => dictatable(p.en));
  const out: Draft[] = [
    sentenceChoice(s(0), s(1)),
    hearLine(s(1), phraseOthers(s(1), asPhrase, c.id), s(1).tip),
    orderLine(s(2).en, s(2).ko, lineFeedback(s(2), s(3))),
    sentenceChoice(s(3), s(4)),
    typed ? sentenceFill(s(4), s(0)) : hearLine(s(4), phraseOthers(s(4), asPhrase, c.id), s(4).tip),
  ];
  if (typed && fix) out.push(fix);
  if (typed && dict.length) { const d = at(dict, c.n); out.push(dictation(d, s(1), d === s(4) ? s(0).tip : "들린 낱말 수를 먼저 손가락으로 세고, 그 수만큼 적었는지 확인하세요.")); }
  else out.push(orderLine(s(4).en, s(4).ko, lineFeedback(s(4), s(2))));
  out.push(say(s(1).en, lineFeedback(s(1), s(2))));
  return out;
}

// ── Lesson kinds ──────────────────────────────────────────────────────────
/** New words with one example each. */
export const words = (title: string, titleKo: string, objective: string, points: string, table: string, typed = true): LessonDraft => {
  const list = readWords(table);
  return { kind: "vocabulary", title, titleKo, objective, points, words: list, notebook: true, listen: [], make: (c) => askWords(list, c, typed) };
};

/** One sentence pattern. `rule` and `tip` are shown after every answer. */
export const pattern = (title: string, titleKo: string, objective: string, points: string, rule: string, tip: string, table: string, typed = true): LessonDraft => {
  const list = readSentences(table, rule, tip);
  return { kind: "grammar", title, titleKo, objective, points, mistakes: list, frame: { rule, tip }, sentences: list, phrases: list, listen: list.map((s) => [s.en, s.ko, s.note]), make: (c) => askSentences(list, c, typed) };
};

const askLetters = (list: Letter[], c: Ctx): Draft[] => {
  const all = unique([...list, ...c.letters], (l) => l.cap);
  const o = (l: Letter, n: number) => unique([...mixed(list.filter((x) => x.cap !== l.cap), c.id + l.cap, (x) => x.cap), ...mixed(all.filter((x) => x.cap !== l.cap), c.id + l.cap, (x) => x.cap)], (x) => x.cap).slice(0, n);
  const l = (i: number) => at(list, i + c.n);
  const fb = (x: Letter, tip: string): Feedback => ({ explain: `${x.cap}의 이름은 [${x.name}], 소문자는 ${x.low}입니다. ${x.note}`, rule: `${x.cap} ${x.low} = [${x.name}]`, tip, extra: { en: x.word, ko: `${x.wordKo} [${x.sound}]` } });
  const hear = (x: Letter): Draft => ({
    type: "listen", mode: "choose", audio: x.cap, question: "들은 글자를 고르세요.", options: [x.cap, ...o(x, 3).map((y) => y.cap)], answers: [x.cap], tags: ["listening"],
    notes: Object.fromEntries(o(x, 3).map((y) => [y.cap, `${y.cap}의 이름은 [${y.name}]입니다. 들린 이름은 [${x.name}]였습니다.`])),
    feedback: fb(x, `[${x.name}]와 [${o(x, 1)[0].name}]를 번갈아 소리 내어 말해 보면 차이가 분명해집니다.`),
  });
  const small = (x: Letter): Draft => ({
    type: "mcq", prompt: x.cap, promptKo: "소문자를 고르세요.", answer: 0,
    options: [{ text: x.low, why: `${x.cap}의 소문자입니다.` }, ...o(x, 3).map((y) => ({ text: y.low, why: `${y.cap}[${y.name}]의 소문자입니다.` }))],
    feedback: fb(x, "대문자와 소문자를 나란히 한 쌍으로 써 보세요. 짝으로 외우면 훨씬 빨리 익숙해집니다."),
  });
  const big = (x: Letter): Draft => ({
    type: "mcq", prompt: x.low, promptKo: "대문자를 고르세요.", answer: 0,
    options: [{ text: x.cap, why: `${x.low}의 대문자입니다.` }, ...o(x, 3).map((y) => ({ text: y.cap, why: `${y.cap}의 소문자는 ${y.low}입니다.` }))],
    feedback: fb(x, "대문자는 문장의 첫 글자와 사람 이름, 나라 이름의 첫 글자에 씁니다."),
  });
  const first = (x: Letter): Draft => ({
    type: "mcq", prompt: `___${x.word.slice(1)}`, promptKo: `${x.wordKo} [${x.sound}]의 첫 글자는?`, answer: 0,
    options: [{ text: x.word[0], why: `${x.word}[${x.sound}]는 ${x.cap}[${x.name}]로 시작합니다.` }, ...o(x, 2).map((y) => ({ text: x.word[0] === x.cap ? y.cap : y.low, why: `[${y.name}]입니다. ${y.word}[${y.sound}]의 첫 글자입니다.` }))],
    feedback: fb(x, `${x.word}[${x.sound}]라는 낱말과 함께 기억하면 글자의 소리까지 같이 익힐 수 있습니다.`),
  });
  const name = (x: Letter): Draft => ({
    type: "mcq", prompt: x.low, promptKo: "이 글자의 이름은?", answer: 0,
    options: [{ text: x.name, why: `대문자 ${x.cap}, 소문자 ${x.low} 모두 [${x.name}]라고 읽습니다.` }, ...o(x, 3).map((y) => ({ text: y.name, why: `[${y.name}]는 ${y.cap} ${y.low}의 이름입니다.` }))],
    feedback: fb(x, "글자를 볼 때마다 이름을 소리 내어 말하세요."),
  });
  const tiles = list.filter((x) => /^[A-Za-z]{2,7}$/.test(x.word));
  const t = at(tiles, c.n + 1);
  return [
    hear(l(0)), small(l(1)), hear(l(2)), first(l(3)), big(l(4)), name(l(5)),
    { type: "order", spell: true, ko: `${t.wordKo} [${t.sound}]`, words: [...t.word], answers: [[...t.word].join(" ")], feedback: fb(t, `${[...t.word].join("-")} 순서로 글자 이름을 하나씩 말하면서 눌러 보세요.`) },
    hear(l(list.length === 4 ? 3 : 6 % list.length || 1)),
  ];
};
/** Letters of the alphabet. */
export const letters = (title: string, titleKo: string, objective: string, points: string, table: string): LessonDraft => {
  const list = rows(table, 5).map(([cap, name, note, word, w]): Letter => { const [wordKo, sound] = w.split("/").map((x) => x.trim()); return { cap, low: cap.toLowerCase(), name, note, word, wordKo, sound }; });
  return { kind: "pronunciation", title, titleKo, objective, points, letters: list, listen: list.flatMap((l): Listen[] => [[l.cap, `소문자 ${l.low} · 이름은 [${l.name}]`, l.note], [l.word, `${l.wordKo} [${l.sound}]`]]), make: (c) => askLetters(list, c) };
};
/** Practice with letters taught earlier in the unit. */
export const lettersAgain = (title: string, titleKo: string, objective: string, points: string, which: string): LessonDraft => ({
  kind: "listening", title, titleKo, objective, points, listen: [], again: which,
  make: (c) => { const list = [...which].map((w) => c.letters.find((l) => l.cap === w)!); return [...askLetters(list, c), ...askLetters(list, { ...c, n: c.n + 4, id: `${c.id}b` }).slice(0, 2)]; },
});

/** Spelling and sound: `soundTable` is "spelling | nearest Korean sound | how to make it"; each word names its spelling last. */
export const sounds = (title: string, titleKo: string, objective: string, points: string, soundTable: string, table: string): LessonDraft => {
  const list = rows(soundTable, 3).map(([spell, ko, note]): Sound => ({ spell, ko, note }));
  const ws = readWords(table);
  for (const w of ws) if (!list.some((s) => s.spell === w.focus)) throw new Error(`Starter content: ${w.en} has no sound ${w.focus}`);
  return {
    kind: "pronunciation", title, titleKo, objective, points, words: ws, notebook: true, sounds: list, listen: [],
    make: (c) => {
      const w = (i: number) => at(ws, i + c.n);
      const o = (x: Word, n = 3) => others(x, ws, c.words, c.id + x.en, n);
      const s = (x: Word) => list.find((y) => y.spell === x.focus)!;
      const rest = (x: Word) => unique([...list, ...mixed(c.sounds, c.id, (y) => y.spell)].filter((y) => y.spell !== x.focus && y.ko !== s(x).ko && !fits(x, y)), (y) => y.spell).slice(0, 3);
      // A spelling that would make another real reading of the same gap is no wrong answer.
      const fits = (x: Word, y: Sound) => ws.some((z) => z.focus === y.spell && z.en === holed(x).replace("___", plain(y.spell)));
      const plain = (sp: string) => sp.replace(/_.*/, "");
      const holed = (x: Word) => x.en.replace(plain(x.focus!), "___");
      const fb = (x: Word, tip: string): Feedback => ({ explain: `${read(x)}의 ${x.focus} 글자는 ${s(x).ko}에 가까운 소리입니다. ${s(x).note}`, rule: `${x.focus} = [${s(x).ko}]`, tip, extra: { en: x.ex, ko: x.exKo } });
      const which = (x: Word): Draft => ({
        type: "listen", mode: "choose", audio: x.en, question: `‘${x.ko}’입니다. 이 낱말에 들어 있는 글자는?`, options: [x.focus!, ...rest(x).map((y) => y.spell)], answers: [x.focus!], tags: ["listening", `vocab:${vocabId(x)}`],
        notes: Object.fromEntries(rest(x).map((y) => [y.spell, `${y.spell} 글자는 ${y.ko}에 가까운 소리입니다. 들린 낱말 [${x.sound}]에는 ${s(x).ko} 소리가 있습니다.`])),
        feedback: fb(x, `[${x.sound}]${josa(x.sound, "을", "를")} 천천히 듣고, 그 소리가 날 때 ${x.focus} 글자를 손으로 짚어 보세요.`),
      });
      const gap = (x: Word): Draft => ({
        type: "mcq", prompt: holed(x), promptKo: `${x.ko} [${x.sound}]. 빈칸에 들어갈 글자는?`, answer: 0, tags: [`vocab:${vocabId(x)}`],
        options: [{ text: plain(x.focus!), why: `${s(x).ko} 소리를 내는 글자입니다.` }, ...unique(rest(x).map((y) => ({ text: plain(y.spell), why: `${y.spell} 글자는 ${y.ko}에 가까운 소리라서 [${x.sound}]${josa(x.sound, "이", "가")} 되지 않습니다.` })), (y) => y.text).filter((y) => y.text !== plain(x.focus!))],
        feedback: fb(x, `완성된 낱말 ‘${x.en}’[${x.sound}]를 소리 내어 세 번 읽어 보세요.`),
      });
      const long = ws.filter((x) => wordsIn(x.ex) >= 2);
      const tiles = ws.filter(spells);
      const r = at(long, c.n + 2);
      const out: Draft[] = [which(w(0)), hearSpelling(w(1), o(w(1))), gap(w(2)), seeMeaning(w(3), o(w(3))), spell(at(tiles, c.n + 4)), which(w(3)), hearMeaning(w(4), o(w(4), 2)), spell(at(tiles, c.n + 1))];
      out.push(say(r.ex, fb(r, "한국어 받침이나 ‘으’ 소리를 붙이지 말고 짧게 끊어 말해 보세요.")));
      return out.filter((e) => !(e.type === "mcq" && e.options.length < 2));
    },
  };
};

interface Question { q: string; right: string; wrong: { text: string; why: string }[]; note: string }
const readQuestions = (t: string): Question[] => rows(t, 4).map(([q, right, w, note]) => ({ q, right, wrong: notes(w), note }));
interface Reply { line: string; ko: string; right: string; wrong: { text: string; why: string }[]; note: string }
const readReplies = (t: string): Reply[] => (t.trim() ? rows(t, 5).map(([line, ko, right, w, note]) => ({ line, ko, right, wrong: notes(w), note })) : []);
const reply = (r: Reply, extra: Phrase, rule: string, tip: string): Draft => ({
  type: "mcq", prompt: r.line, promptKo: `${r.ko} 알맞은 대답을 고르세요.`, answer: 0, tags: ["speaking"],
  options: [{ text: r.right, why: r.note }, ...r.wrong],
  feedback: { explain: r.note, rule, tip, extra: { en: extra.en, ko: extra.ko } },
});
const phraseFeedback = (p: Phrase, extra: Phrase, rule: string, tip: string): Feedback => ({ explain: p.note, rule, tip, extra: { en: extra.en, ko: extra.ko } });

/** A short conversation to listen to. Dialogue lines are "M|English|Korean" or "W|…". */
export const talk = (title: string, titleKo: string, objective: string, points: string, rule: string, tip: string, dialogue: string, phraseTable: string, questions: string, replies: string): LessonDraft => {
  const lines = rows(dialogue, 3);
  const audio = lines.map(([who, en]) => `${who}: ${en}`).join("\n");
  const ph = readPhrases(phraseTable), qs = readQuestions(questions), rs = readReplies(replies);
  return {
    kind: "listening", title, titleKo, objective, points, frame: { rule, tip }, phrases: ph, listen: ph.map((p) => [p.en, p.ko, p.note]),
    make: (c) => [
      hearLine(at(ph, c.n), phraseOthers(at(ph, c.n), ph, c.id), tip),
      ...qs.map((q, i): Draft => ({ type: "listen", mode: "choose", audio, question: q.q, options: [q.right, ...q.wrong.map((w) => w.text)], answers: [q.right], tags: ["listening"], notes: Object.fromEntries(q.wrong.map((w) => [w.text, w.why])), feedback: { explain: q.note, rule, tip, extra: { en: at(ph, i).en, ko: at(ph, i).ko } } })),
      ...rs.map((r, i) => reply(r, at(ph, i + 1), rule, tip)),
      ...[2, 3, 1, 0].map((i) => at(ph, c.n + i)).filter((p) => wordsIn(p.en) >= 3).slice(0, 1).map((p) => orderLine(p.en, p.ko, phraseFeedback(p, at(ph, c.n + 1), rule, tip))),
      say(at(ph, c.n + 1).en, phraseFeedback(at(ph, c.n + 1), at(ph, c.n + 2), rule, tip)),
    ],
  };
};

/** A short text to read. */
export const story = (title: string, titleKo: string, objective: string, points: string, rule: string, tip: string, passage: string, phraseTable: string, questions: string, typed = true): LessonDraft => {
  const ph = readPhrases(phraseTable), qs = readQuestions(questions), text = passage.trim();
  return {
    kind: "reading", title, titleKo, objective, points, frame: { rule, tip }, phrases: ph, listen: ph.map((p) => [p.en, p.ko, p.note]),
    make: (c) => {
      const d = ph.filter((p) => dictatable(p.en));
      const long = ph.filter((p) => wordsIn(p.en) >= 3);
      return [
        ...qs.map((q, i): Draft => ({ type: "read", passage: text, question: q.q, answer: 0, options: [{ text: q.right, why: q.note }, ...q.wrong], tags: ["reading"], feedback: { explain: q.note, rule, tip, extra: { en: at(ph, i).en, ko: at(ph, i).ko } } })),
        hearLine(at(ph, c.n), phraseOthers(at(ph, c.n), ph, c.id), tip),
        ...(long.length ? [orderLine(at(long, c.n + 1).en, at(long, c.n + 1).ko, phraseFeedback(at(long, c.n + 1), at(ph, c.n), rule, tip))] : []),
        ...(typed && d.length ? [dictation(at(d, c.n + 3), at(ph, c.n), tip)] : []),
        say(at(ph, c.n + 2).en, phraseFeedback(at(ph, c.n + 2), at(ph, c.n), rule, tip)),
      ];
    },
  };
};

/** "i am, i'm => label; …": each part is met by any of its words. */
const needs = (t: string) => t.split(";").map((x) => {
  const [list, label] = x.split("=>").map((y) => y.trim());
  if (!label) throw new Error(`Starter content: no label in "${x}"`);
  return { pattern: `(^|[^a-z])(${list.split(",").map((w) => esc(w.trim()).replace(/ /g, "\\s+")).join("|")})(?![a-z])`, label };
});

/** Speaking: repeat, choose a reply, then answer. `answers` is "question | task in Korean | needs | model | its Korean | note". */
export const speakUp = (title: string, titleKo: string, objective: string, points: string, rule: string, tip: string, phraseTable: string, replies: string, answers: string): LessonDraft => {
  const ph = readPhrases(phraseTable), rs = readReplies(replies);
  const as = answers.trim() ? rows(answers, 6) : [];
  return {
    kind: "speaking", title, titleKo, objective, points, frame: { rule, tip }, phrases: ph, listen: ph.map((p) => [p.en, p.ko, p.note]),
    make: (c) => [
      say(at(ph, 0).en, phraseFeedback(at(ph, 0), at(ph, 1), rule, tip)),
      hearLine(at(ph, 1), phraseOthers(at(ph, 1), ph, c.id), tip),
      ...rs.map((r, i) => reply(r, at(ph, i), rule, tip)),
      say(at(ph, 2).en, phraseFeedback(at(ph, 2), at(ph, 0), rule, tip)),
      ...ph.filter((p) => wordsIn(p.en) >= 3).slice(-1).map((p) => orderLine(p.en, p.ko, phraseFeedback(p, at(ph, 2), rule, tip))),
      ...as.map(([target, task, req, en, ko, note]): Draft => ({ type: "speak", mode: "respond", target, promptKo: task, requirements: needs(req), tags: ["speaking"], feedback: { explain: note, rule, tip, extra: { en, ko } } })),
    ],
  };
};

/** Writing: gaps, Korean to English, then a few sentences of one's own. `task` is "English | Korean | words | needs | sample | note". */
export const write = (title: string, titleKo: string, objective: string, points: string, rule: string, tip: string, sentenceTable: string, translations: string, task: string): LessonDraft => {
  const ss = readSentences(sentenceTable, rule, tip);
  const ts = rows(translations, 3).map(([ko, a, note]) => ({ ko, answers: a.split(" / "), note }));
  const [prompt, promptKo, min, req, sample, note] = rows(task, 6)[0];
  const ph: Phrase[] = [...ss, ...ts.map((t) => ({ en: t.answers[0], ko: t.ko, note: t.note }))];
  return {
    kind: "writing", title, titleKo, objective, points, mistakes: ss, frame: { rule, tip }, phrases: ph, listen: ph.map((p) => [p.en, p.ko, p.note]),
    make: () => [
      orderLine(ss[0].en, ss[0].ko, lineFeedback(ss[0], ss[1])),
      ...ss.slice(1).map((s) => sentenceFill(s, ss[0])),
      ...ts.map((t, i): Draft => ({ type: "translate", direction: "ko-en", source: t.ko, answers: [...t.answers, ...t.answers.flatMap(digits)], tags: ["writing"], feedback: { explain: t.note, rule, tip, extra: { en: at(ph, i).en, ko: at(ph, i).ko } } })),
      { type: "write", prompt, promptKo, minWords: Number(min), requirements: needs(req), sample, tags: ["writing"], feedback: { explain: note, rule, tip, extra: { en: ph[0].en, ko: ph[0].ko } } },
    ],
  };
};

/** Mixed practice of the whole unit. */
const review = (index: number): LessonDraft => ({
  kind: "listening", title: `Unit ${index} review`, titleKo: "단원 복습", objective: "이 단원에서 배운 소리, 낱말, 문장을 섞어서 다시 연습합니다.",
  points: "잊는 것은 당연합니다: 새로 배운 낱말은 며칠만 지나도 흐려집니다. 그래서 다시 만나는 것이 새로 배우는 것만큼 중요합니다.\n시험 전 마지막 연습: 틀린 문제는 끝에 한 번 더 나옵니다. 여기서 틀린 것은 시험에서 맞히면 됩니다.",
  listen: [], make: (c) => mixedSet(c, 0, true),
});
const exam = (index: number): LessonDraft => ({
  kind: "exam", title: `Unit ${index} exam`, titleKo: `${index}단원 시험`, objective: "이 단원에서 배운 내용을 확인합니다. 통과하면 다음 단원이 열립니다.",
  points: "시험 보는 법: 75% 이상 맞히면 통과합니다. 통과하지 못해도 괜찮습니다. 틀린 부분을 다시 보고 언제든 또 볼 수 있습니다.\n먼저 이 쪽을 훑어보세요: 아래에 이 단원의 내용이 모두 있습니다. 한글 뜻을 손으로 가리고 영어를 읽어 보세요. 바로 떠오르지 않는 것만 다시 보면 됩니다.",
  listen: [], make: (c) => mixedSet(c, 5, false),
});

/** Review and exam: the unit's material in combinations the lessons did not use. The first three are readable without sound, for the level test. */
function mixedSet(c: Ctx, shift: number, spoken: boolean): Draft[] {
  const ws = mixed(c.words, `${c.id}w`, (w) => w.en);
  const ls = mixed(c.letters, `${c.id}l`, (l) => l.cap);
  const o = (w: Word, n = 3) => others(w, [], c.words, c.id + w.en, n);
  const out: Draft[] = [];
  if (ls.length) {
    const some = askLetters(ls, { ...c, n: shift });
    const more = askLetters(ls, { ...c, n: shift + 8, id: `${c.id}b` });
    out.push(some[1], some[5], some[4], some[0], some[2], some[3], some[6], more[0], more[1], more[4], more[2], more[5]);
    return spoken ? out.slice(2) : out;
  }
  if (c.sentences.length) {
    // In the lessons these sentences were heard, ordered or typed, not chosen from a list.
    const ss = mixed(c.sentences.filter((_, i) => i % 5 === (spoken ? 1 : 2) || i % 5 === 4), c.id, (s) => s.en);
    const s = (i: number) => at(ss, i);
    const holes = ws.filter(holeOf);
    const ph = mixed(unique(c.phrases, (p) => p.en), c.id, (p) => p.en);
    const long = ph.slice(1).filter((p) => wordsIn(p.en) >= 3 && wordsIn(p.en) <= 8);
    out.push(
      sentenceChoice(s(0), s(1)), sentenceChoice(s(1), s(2)), gapChoice(holes[0], o(holes[0])),
      hearMeaning(ws[1], o(ws[1])), hearLine(ph[0], phraseOthers(ph[0], c.phrases, c.id, 3), "아는 낱말 하나만 잡아도 뜻의 절반은 알 수 있습니다."),
      orderLine(long[0].en, long[0].ko, { explain: long[0].note, rule: long[0].en, tip: "먼저 ‘누가’에 해당하는 말을 놓고, 그 바로 뒤에 동작이나 상태를 놓으세요.", extra: { en: long[1].en, ko: long[1].ko } }),
      sentenceFill(s(3), s(0)), seeEnglish(ws[2], o(ws[2])), spell(ws.filter(spells)[3]), hearSpelling(ws[4], o(ws[4])), sentenceChoice(s(4), s(0)), seeMeaning(ws[5], o(ws[5])),
    );
    if (spoken) out.push(say(long[1].en, { explain: long[1].note, rule: long[1].en, tip: "문장 끝까지 힘을 빼지 말고 또박또박 말해 보세요.", extra: { en: long[2].en, ko: long[2].ko } }));
    return out;
  }
  const tiles = ws.filter(spells);
  out.push(
    seeEnglish(ws[0], o(ws[0])), seeMeaning(ws[1], o(ws[1])), seeEnglish(ws[2], o(ws[2])),
    hearSpelling(ws[3], o(ws[3])), hearMeaning(ws[4], o(ws[4])), spell(tiles[5]), hearSpelling(ws[6], o(ws[6])), spell(tiles[7]),
    hearMeaning(ws[8], o(ws[8])), seeMeaning(ws[9], o(ws[9])), hearSpelling(ws[10], o(ws[10])), spell(tiles[11]),
  );
  return out;
}

// ── Units ─────────────────────────────────────────────────────────────────
export interface UnitDraft { title: string; titleKo: string; objective: string; lessons: LessonDraft[] }
export const unit = (title: string, titleKo: string, objective: string, lessons: LessonDraft[]): UnitDraft => ({ title, titleKo, objective, lessons });

const readPoints = (t: string) => t.trim().split("\n").filter(Boolean).map((l) => {
  const i = l.indexOf(": ");
  if (i < 0) throw new Error(`Starter content: no heading in "${l}"`);
  return { heading: l.slice(0, i).trim(), body: l.slice(i + 2).trim() };
});
const wordLine = (list: Word[]) => list.map((w) => `${w.en} [${w.sound}] ${w.ko}`).join(" · ");
const frameOf = (d: LessonDraft, heading: string) => (d.frame ? [{ heading, body: `${d.frame.rule.replace(/(?<![.?!])$/, ".")} ${d.frame.tip}` }] : []);

/** What a lesson's questions ask for, explained before they start. */
const guideOf = (d: LessonDraft, learned: Letter[]): LessonGuide => {
  const again = [...(d.again ?? "")].map((c) => learned.find((l) => l.cap === c)!);
  const wrong = (d.mistakes ?? []).flatMap((s) => s.wrong.filter((w) => w.broken).slice(0, 1).map((w) => ({ wrong: s.frame.replace("___", w.text), right: s.en, why: w.why }))).slice(0, 3);
  return {
    points: [
      ...readPoints(d.points),
      ...(d.sounds ?? []).map((s) => ({ heading: `${s.spell} · ${s.ko}`, body: s.note })),
      ...frameOf(d, "기억할 틀"),
      ...(d.words ? [
        { heading: "오늘의 낱말", body: `${wordLine(d.words)}. 대괄호 안은 가장 가까운 한글 소리입니다. 한글은 도움말일 뿐이니, 꼭 스피커를 눌러 진짜 소리를 듣고 따라 하세요.` },
        { heading: "문장 속에서 보기", body: `${d.words.slice(0, 3).map((w) => `${w.ex} (${bare(w.exKo)})`).join(" / ")} 아래에서 낱말마다 뜻과 쓰임, 예문을 하나씩 확인하세요.` },
      ] : []),
    ],
    phrases: unique([...d.listen, ...again.map((l): Listen => [l.cap, `소문자 ${l.low} · 이름은 [${l.name}]`, l.note])], (x) => x[0]).map(([en, ko, note]) => ({ en, ko, ...(note ? { note } : {}) })),
    ...(wrong.length ? { mistakes: wrong } : {}),
  };
};

/** Before a review or an exam: the letters, sounds, frames and words of the unit on one page. */
const summaryOf = (d: LessonDraft, unitLessons: LessonDraft[]): LessonGuide => {
  const ls = unitLessons.flatMap((x) => x.letters ?? []);
  const key = unitLessons.flatMap((x) => (x.kind === "grammar" ? x.sentences!.slice(0, 1) : [])), talkLines = unitLessons.flatMap((x) => (x.kind === "listening" || x.kind === "speaking" ? (x.phrases ?? []).slice(0, 1) : []));
  const lines: Listen[] = ls.length ? ls.map((l) => [l.cap, `소문자 ${l.low} · 이름은 [${l.name}]`])
    : key.length ? [...key, ...talkLines].map((p) => [p.en, p.ko, p.note])
    : unitLessons.flatMap((x) => (x.words ?? []).slice(0, 1)).map((w) => [w.ex, w.exKo, `${w.en} [${w.sound}] = ${w.ko}`]);
  return {
    points: [
      ...readPoints(d.points),
      ...(ls.length ? [{ heading: "알파벳 26자", body: `${ls.map((l) => `${l.cap} ${l.low} [${l.name}]`).join(" · ")}.` }] : []),
      ...unitLessons.filter((x) => x.kind === "grammar").flatMap((x) => frameOf(x, x.titleKo)),
      ...unitLessons.filter((x) => x.words).map((x) => ({ heading: x.sounds ? `소리: ${x.titleKo}` : `낱말: ${x.titleKo}`, body: `${wordLine(x.words!)}.` })),
    ],
    phrases: unique(lines, (x) => x[0]).map(([en, ko, note]) => ({ en, ko, ...(note ? { note } : {}) })),
  };
};

const vocabOf = (w: Word): VocabEntry => ({
  id: vocabId(w), word: w.en, ko: w.ko, ipa: `[${w.sound}]${IPA[w.en] ? ` ${IPA[w.en]}` : ""}`, pos: "", level: "A0",
  examples: [{ en: w.ex, ko: w.exKo }], synonyms: [], antonyms: [], collocations: [], usage: w.note,
});

export function buildLevel(drafts: UnitDraft[]): { units: Unit[]; lessons: Lesson[]; vocab: VocabEntry[] } {
  const lessons: Lesson[] = [], vocab: VocabEntry[] = [];
  let n = 0;
  const units = drafts.map((u, ui): Unit => {
    const unitId = `a0-u${ui + 1}`;
    const seen: Omit<Ctx, "id" | "n"> = { words: [], letters: [], sentences: [], phrases: [], sounds: [] };
    const own = [...u.lessons, review(ui + 1), exam(ui + 1)].map((d, li, all): Lesson => {
      const slot = li === all.length - 1 ? "exam" : `l${li + 1}`;
      const id = `${unitId}-${slot}`;
      const drafted = d.make({ id, n: n++, ...seen });
      seen.words = [...seen.words, ...(d.words ?? [])];
      seen.letters = [...seen.letters, ...(d.letters ?? [])];
      seen.sentences = [...seen.sentences, ...(d.sentences ?? [])];
      seen.phrases = [...seen.phrases, ...(d.phrases ?? [])];
      seen.sounds = [...seen.sounds, ...(d.sounds ?? [])];
      if (d.notebook) vocab.push(...d.words!.map(vocabOf));
      return {
        id, unitId, kind: d.kind, title: d.title, titleKo: d.titleKo, objective: d.objective, difficulty: 1, passAccuracy: d.kind === "exam" ? 0.75 : 0.6,
        guide: li >= u.lessons.length ? summaryOf(d, u.lessons) : guideOf(d, seen.letters), ...(d.notebook ? { vocabIds: d.words!.map(vocabId) } : {}),
        exercises: drafted.map(({ tags, ...e }, ei) => ({ ...e, id: `${d.kind === "exam" ? `${unitId}-ex` : id}-e${ei + 1}`, tags: [`course:${unitId}`, ...(tags ?? []).filter((t) => t !== "grammar")] }) as Exercise),
      };
    });
    lessons.push(...own.map(deepJosa));
    const planned: PlannedLesson[] = own.map((l) => ({ id: l.id, unitId, slot: l.id.slice(unitId.length + 1), kind: l.kind, title: l.title, titleKo: l.titleKo }));
    return { id: unitId, level: "A0", index: ui + 1, title: u.title, titleKo: u.titleKo, objective: u.objective, lessonIds: own.map((l) => l.id), planned };
  });
  return { units, lessons, vocab };
}
