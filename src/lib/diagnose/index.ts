/**
 * Names the specific mistake in a wrong answer and says how to fix it.
 *
 * Choices, traps and listening options carry notes written with the lesson. Everything the learner
 * types, orders or says is open, so it is compared word by word with the nearest accepted answer
 * and each difference is explained by the rule it breaks.
 */
import type { Exercise } from "@/content/types";
import type { GradeResult, Response } from "../grading";
import { checkRequirements, matchesAny, normalizeEn, punctuationKey, wordCount } from "../grading";
import { listenNotes } from "@/content/listen-notes";
import { align, nearest, tokenize, type Op, type Tokens } from "./align";
import { explainOps } from "./explain";
import { diagnoseKorean } from "./korean";
import { proofread } from "./proofread";
import { sayTip } from "./sounds";
import { isWord } from "./words";

export interface Mistake {
  title: string;
  why: string;
  fix: string;
}

export interface Piece {
  text: string;
  /** Part of the difference: struck through in the learner's line, highlighted in the corrected one. */
  mark: boolean;
}

export interface Diagnosis {
  /** The learner's sentence and the nearest accepted answer, with the differences marked. */
  compare?: { given: Piece[]; right: Piece[] };
  mistakes: Mistake[];
  /** Set when the answer is so different that a word-by-word comparison would mislead. */
  farOff?: boolean;
  /** Free answers may be right without being on the list. */
  open?: boolean;
}

const MAX = 4;
const hangul = /[\uac00-\ud7a3]/;

/** Sound of the last syllable when the English word is read in Korean, to pick 은/는, 을/를 and so on. */
function endsInConsonant(phrase: string): boolean {
  const w = phrase.toLowerCase().replace(/[^a-z가-힣0-9]+$/g, "").split(/\s/).at(-1) ?? "";
  if (hangul.test(w)) return (w.charCodeAt(w.length - 1) - 0xac00) % 28 > 0;
  if (/\d$/.test(w)) return /[013678]$/.test(w);
  if (/^(me|he|be|the|we|she|came)$/.test(w)) return w === "came";
  return /([lmn]e?|ng|ck)$/.test(w) || /(^|[^aeiou])[aeiou][ptkbg]$/.test(w);
}

const PARTICLES: Record<string, [string, string]> = { 은: ["은", "는"], 는: ["은", "는"], 이: ["이", "가"], 가: ["이", "가"], 을: ["을", "를"], 를: ["을", "를"], 과: ["과", "와"], 와: ["과", "와"], 로: ["으로", "로"], 으로: ["으로", "로"] };

export function particles(s: string): string {
  return s.replace(/‘([^’]+)’(으로|은|는|이|가|을|를|과|와|로)(?=[\s,.:]|는 |도 |$)/g, (_, w: string, p: string) => {
    const closed = endsInConsonant(w);
    const l = p.endsWith("로") && /le?$/.test(w);
    return `‘${w}’${PARTICLES[p][closed && !l ? 0 : 1]}`;
  });
}

const tidy = (m: Mistake): Mistake => ({ title: m.title, why: particles(m.why), fix: particles(m.fix) });

function pieces(t: Tokens, marked: Set<number>): Piece[] {
  const out: Piece[] = [];
  t.shown.forEach((text, i) => {
    const mark = marked.has(i);
    const last = out.at(-1);
    if (last && last.mark === mark) last.text += ` ${text}`;
    else out.push({ text, mark });
  });
  return out;
}

function comparison(given: Tokens, right: Tokens, ops: Op[]): NonNullable<Diagnosis["compare"]> {
  const g = new Set<number>();
  const a = new Set<number>();
  for (const o of ops) {
    if (o.type === "same") continue;
    if (o.type !== "missing") g.add(given.tokens[o.g].at);
    if (o.type !== "extra") a.add(right.tokens[o.a].at);
  }
  return { given: pieces(given, g), right: pieces(right, a) };
}

interface Options {
  listening?: boolean;
  /** Several wordings are possible, so a difference is not always a mistake. */
  open?: boolean;
  favourFirst?: number;
}

/** Compare a typed sentence with the accepted answers. */
export function diagnoseText(input: string, answers: string[], opt: Options = {}): Diagnosis {
  if (!answers.some((a) => /[a-z0-9]/i.test(a)) || answers.every((a) => hangul.test(a))) return diagnoseKorean(input, answers);
  if (hangul.test(input)) return { mistakes: [{ title: "영어로 쓰기", why: "답에 한국어가 들어 있습니다. 이 문제는 영어로 답해야 합니다.", fix: "모르는 단어는 아는 쉬운 말로 바꿔서라도 영어로 적어 보세요. 키보드가 한/영 어느 쪽인지도 확인하세요." }] };
  const best = nearest(input, answers, opt.favourFirst);
  const { given, right, alignment } = best;
  const compare = comparison(given, right, alignment.ops);
  const total = right.tokens.length;
  const kept = alignment.ops.filter((o) => o.type === "same" || o.type === "moved").length;

  const begins = given.tokens.length >= 1 && given.tokens.length < total && given.tokens.every((t, i) => t.w === right.tokens[i].w);
  if (begins && total - given.tokens.length >= 2) {
    const rest = right.shown.slice(right.tokens[given.tokens.length].at).join(" ");
    return { compare, mistakes: [tidy({ title: "문장이 끝나지 않음", why: "여기까지는 모두 맞았지만 문장이 완성되지 않았습니다.", fix: `뒤에 ‘${rest}’까지 이어서 쓰세요.` })] };
  }
  const farOff = total >= 4 && (kept < total * 0.4 || alignment.cost > total * 0.65);
  const issues = explainOps({ given: given.tokens, right: right.tokens, ops: alignment.ops, listening: opt.listening, isWord });
  if (farOff) {
    return {
      compare: { given: [{ text: given.shown.join(" "), mark: false }], right: [{ text: right.shown.join(" "), mark: false }] },
      farOff: true,
      open: opt.open,
      mistakes: [tidy(opt.listening
        ? { title: "문장 전체를 다시 듣기", why: "들린 문장과 겹치는 단어가 적어 한 군데의 실수로 보기 어렵습니다.", fix: `느린 재생으로 들으면서 먼저 강하게 들리는 단어만 적고, 그 사이의 짧은 단어를 채우세요. 첫머리는 ‘${right.shown.slice(0, 3).join(" ")}’입니다.` }
        : { title: "문장의 짜임이 다름", why: "쓴 문장이 정답 문장과 짜임부터 많이 다릅니다. 한 단어를 고치는 것보다 뼈대를 다시 세우는 편이 빠릅니다.", fix: `먼저 첫머리 ‘${right.shown.slice(0, 3).join(" ")}’로 시작하고, 나머지를 앞에서부터 차례로 붙여 보세요. 아래 규칙이 이 문장의 뼈대입니다.` })],
    };
  }
  return { compare, open: opt.open, mistakes: issues.slice(0, MAX).map(tidy) };
}

/** Letter tiles: point at the first letter that is out of place. */
function diagnoseSpelling(given: string[], letters: string[]): Diagnosis {
  const word = letters.join("");
  const i = letters.findIndex((c, k) => given[k] !== c);
  const fix = `‘${word}’의 순서는 ${letters.join("-")}입니다. 글자 이름을 하나씩 소리 내어 말하면서 다시 놓아 보세요.`;
  const mistake: Mistake = given.length <= i
    ? { title: "글자가 남음", why: `여기까지는 맞았지만 글자 ${letters.length - given.length}개를 놓지 않았습니다. 다음 글자는 ${letters[i]}입니다.`, fix }
    : { title: `${i + 1}번째 글자`, why: `${i + 1}번째 자리에는 ${letters[i]} 글자가 와야 하는데 ${given[i]} 글자를 놓았습니다.${i > 0 ? ` 그 앞의 ${letters.slice(0, i).join("-")}까지는 맞았습니다.` : ""}`, fix };
  return { compare: { given: [{ text: given.join(""), mark: true }], right: [{ text: word, mark: false }] }, mistakes: [mistake] };
}

const UNCHANGED: Mistake = { title: "아직 고치지 않음", why: "주어진 문장을 그대로 냈습니다.", fix: "" };

function requirementFix(pattern: string, sample: string): string | null {
  const re = new RegExp(pattern, "i");
  return sample.replace(/[’‘]/g, "'").split(/(?<=[.!?])\s+/).find((s) => re.test(s)) ?? null;
}

/** Explain a graded answer. Returns null when there is nothing specific to say. */
export function diagnose(ex: Exercise, r: Response, result: GradeResult): Diagnosis | null {
  if (result.skipped || r.kind === "skipped") return null;
  const text = r.kind === "text" ? r.value : r.kind === "speech" ? r.transcript : "";

  if (ex.type === "write" || (ex.type === "speak" && ex.mode === "respond")) {
    const mistakes: Mistake[] = [];
    if (!result.correct) {
      if (/[\uac00-\ud7a3]/.test(text)) mistakes.push({ title: "영어로 쓰기", why: "답에 한국어가 섞여 있습니다.", fix: "모르는 단어는 아는 쉬운 영어로 풀어서 말해 보세요." });
      const words = wordCount(text);
      if (ex.type === "write" && words < ex.minWords) mistakes.push({ title: "분량 부족", why: `${ex.minWords}단어가 필요한데 ${words}단어를 썼습니다.`, fix: "쓴 문장마다 ‘언제, 어디서, 누구와, 왜’ 중 하나를 덧붙이면 자연스럽게 늘어납니다. because나 for example로 이어 보세요." });
      if (ex.type === "speak" && words < 3) mistakes.push({ title: "너무 짧은 대답", why: "한두 단어만으로는 문장이 되지 않습니다.", fix: "주어와 동사를 갖춘 문장으로 대답하세요." });
      const reqs = ex.requirements ?? [];
      const example = ex.type === "write" ? ex.sample : `${ex.feedback.extra.en} ${ex.feedback.rule} ${ex.target}`;
      checkRequirements(text, reqs).forEach((q, i) => {
        if (q.met) return;
        const model = requirementFix(reqs[i].pattern, example);
        mistakes.push({ title: q.label, why: `답에서 이 조건에 맞는 표현을 찾지 못했습니다: ${q.label}.`, fix: model ? `이렇게 넣을 수 있어요: ${model}` : ex.feedback.tip });
      });
    }
    const extra = proofread(text);
    if (!mistakes.length && !extra.length) return null;
    return { mistakes: [...mistakes, ...extra].slice(0, 6).map(tidy) };
  }

  if (ex.type === "speak") {
    if (!result.speech || result.speech.missed.length === 0) return null;
    const said = tokenize(text);
    const want = tokenize(ex.target);
    const { ops } = align(said.tokens, want.tokens);
    const mistakes: Mistake[] = [];
    for (const o of ops) {
      if (o.type !== "missing" && o.type !== "swap") continue;
      const w = want.tokens[o.a].w;
      if (mistakes.some((m) => m.title === w)) continue;
      const heard = o.type === "swap" ? said.tokens[o.g].w : undefined;
      mistakes.push({ title: w, why: heard ? sayTip(w, heard) : `이 단어가 인식되지 않았습니다. ${sayTip(w)}`, fix: `‘${want.tokens.slice(Math.max(0, o.a - 1), o.a + 2).map((t) => t.w).join(" ")}’만 세 번 천천히 말한 뒤 문장 전체를 다시 말해 보세요.` });
    }
    return mistakes.length ? { compare: comparison(said, want, ops), mistakes: mistakes.slice(0, MAX) } : null;
  }

  if (result.correct) return null;

  switch (ex.type) {
    case "mcq":
    case "read": {
      if (r.kind !== "choice") return null;
      const picked = ex.options[r.index];
      const answer = ex.options[ex.answer];
      const why = answer.why.replace(/^(정답입니다|정답|맞습니다)[.:!]?\s*/, "");
      const whole = ex.type === "mcq" && ex.prompt.includes("___") ? ex.prompt.replace(/_{3,}/, answer.text) : null;
      return { mistakes: [{ title: picked.text, why: picked.why, fix: [`정답은 ‘${answer.text}’입니다.`, why, whole ? `완성된 문장: ${whole}` : ""].filter(Boolean).join(" ") }] };
    }
    case "listen": {
      if (r.kind !== "choice") return diagnoseText(text, ex.answers, { listening: true });
      const picked = ex.options?.[r.index] ?? "";
      const note = ex.notes?.[picked] ?? listenNotes[ex.id]?.[picked];
      if (note) return { mistakes: [{ title: picked, why: note, fix: "그 부분만 느린 재생으로 한 번 더 들어 보세요." }] };
      if (hangul.test(picked) || !matchesAny(ex.audio, ex.answers)) return null;
      return diagnoseText(picked, ex.answers, { listening: true });
    }
    case "fill": {
      const [before, after = ""] = ex.sentence.replace(/\s*\([^)]*\)/g, "").split("___");
      const whole = (w: string) => `${before}${w.trim()}${after}`;
      // Learners often retype the words around the gap, or the whole sentence.
      if (ex.answers.some((a) => normalizeEn(text) === normalizeEn(whole(a)))) return { mistakes: [{ title: "빈칸만 쓰기", why: "내용은 맞지만 문장 전체를 적었습니다.", fix: `빈칸에 들어갈 ‘${ex.answers[0]}’만 쓰세요.` }] };
      const d = diagnoseText(whole(text), ex.answers.map(whole));
      if (result.note) {
        const own = d.mistakes[0];
        return { compare: d.compare, mistakes: [{ title: own && !VAGUE.has(own.title) ? own.title : `‘${text.trim()}’`, why: result.note, fix: own && !VAGUE.has(own.title) ? own.fix : particles(`‘${ex.answers[0]}’로 고치세요. ${ex.feedback.tip}`) }] };
      }
      return d;
    }
    case "correct": {
      // The exercise explains its own mistake better than a general "another word goes here".
      const own = diagnoseText(ex.sentence, ex.answers, { favourFirst: 1 }).mistakes.filter((m) => VAGUE.has(m.title));
      const withReason = (d: Diagnosis): Diagnosis => {
        const i = d.mistakes.findIndex((m) => own.some((o) => o.title === m.title && o.why === m.why));
        if (i < 0) return d;
        const rest = d.mistakes.filter((m, k) => k === i || !own.some((o) => o.title === m.title && o.why === m.why));
        return { ...d, mistakes: rest.map((m) => (m === d.mistakes[i] ? { ...m, why: ex.feedback.explain } : m)) };
      };
      if (matchesAny(text, ex.answers)) {
        const [g, a] = [text.trim().split(/\s+/), ex.answers[0].split(/\s+/)];
        const mark = (own: string[], other: string[]) => own.reduce<Piece[]>((out, w) => {
          const m = !other.some((o) => punctuationKey(o) === punctuationKey(w));
          const last = out.at(-1);
          if (last?.mark === m) last.text += ` ${w}`;
          else out.push({ text: w, mark: m });
          return out;
        }, []);
        return { compare: { given: mark(g, a), right: mark(a, g) }, mistakes: [{ title: "문장 부호와 띄어쓰기", why: `단어는 맞지만 쉼표, 마침표, 하이픈이나 줄임말이 정답과 다릅니다. ${ex.feedback.explain}`, fix: ex.feedback.tip }] };
      }
      if (normalizeEn(text) === normalizeEn(ex.sentence)) {
        const d = withReason(diagnoseText(ex.sentence, ex.answers, { favourFirst: 1 }));
        return { ...d, mistakes: [{ ...UNCHANGED, fix: "이 문장에는 틀린 곳이 하나 이상 있습니다. 아래에서 어디가 왜 틀렸는지 확인하세요." }, ...d.mistakes].slice(0, MAX) };
      }
      return withReason(diagnoseText(text, ex.answers, { open: true, favourFirst: 0.4 }));
    }
    case "transform":
      if (normalizeEn(text) === normalizeEn(ex.source)) return { ...diagnoseText(text, ex.answers), mistakes: [{ ...UNCHANGED, fix: `지시를 다시 읽어 보세요: ${ex.instruction}` }, ...diagnoseText(text, ex.answers).mistakes].slice(0, MAX) };
      return diagnoseText(text, ex.answers, { open: true });
    case "translate":
      return diagnoseText(text, ex.answers, { open: true });
    case "order": {
      if (ex.spell) return diagnoseSpelling(text.split(" "), ex.words);
      const d = diagnoseText(text, ex.answers);
      const left = ex.words.length - text.trim().split(/\s+/).length;
      if (left > 0 && ex.words.every((w) => !w.includes(" ")) && !d.mistakes.some((m) => m.title === "문장이 끝나지 않음")) d.mistakes.unshift({ title: "남은 단어", why: `단어 ${left}개를 쓰지 않았습니다.`, fix: "이 문제는 주어진 단어를 모두 써야 합니다. 확인을 누르기 전에 남은 단어가 있는지 보세요." });
      return d;
    }
  }
}

/** Titles that only say "different word", where the lesson's own note is the better explanation. */
const VAGUE = new Set(["단어 선택", "빠진 단어", "정답에 없는 단어", "문장의 짜임이 다름", "문장이 끝나지 않음", "비슷하게 생긴 단어"]);
