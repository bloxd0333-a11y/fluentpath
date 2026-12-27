import type { Op, Token } from "./align";
import { isFunctionWord, looksMisspelt, sameAdjective, sameNoun, sharedStem } from "./align";
import * as L from "./lexicon";
import { heardNote, soundTip } from "./sounds";

/** One mistake: what went wrong and what to do about it. */
export interface Issue {
  /** Name of the mistake, e.g. "3인칭 단수 -s". */
  title: string;
  /** Why it is wrong here. */
  why: string;
  /** How to put it right, and how to check for it next time. */
  fix: string;
  /** Smaller comes first. */
  rank: number;
}

export interface Context {
  given: Token[];
  right: Token[];
  ops: Op[];
  /** Dictation: explain what was misheard rather than grammar. */
  listening?: boolean;
  /** Spelling can only be judged against words the course knows. */
  isWord: (w: string) => boolean;
}

const q = (s: string) => `‘${s}’`;
const at = (ts: Token[], i: number) => ts[i]?.w ?? "";
const FORM_NAME: Record<L.VerbForm, string> = { base: "동사원형", s: "3인칭 단수 현재형", ing: "-ing형", past: "과거형", pp: "과거분사(p.p.)" };
const aux = (w: string) => L.MODALS.has(w) || L.DO.has(w) || L.BE.has(w) || L.HAVE.has(w);

/** The word before position i that decides the form, skipping adverbs and "not". */
function governor(ts: Token[], i: number): { w: string; i: number } {
  let k = i - 1;
  while (k >= 0 && L.SKIP_ADV.has(ts[k].w)) k--;
  return { w: at(ts, k), i: k };
}

/** An auxiliary placed before its subject, as in questions: "Did she go", "Where do your parents live". */
function questionAux(ts: Token[], i: number): string | null {
  for (let k = i - 2; k >= Math.max(0, i - 5); k--) {
    const w = ts[k].w;
    if ((L.DO.has(w) || L.MODALS.has(w) || L.HAVE.has(w) || L.BE.has(w)) && (k === 0 || L.WH.has(at(ts, k - 1)) || k <= 3)) {
      const next = at(ts, k + 1);
      if (L.SUBJECT.has(next) || L.ARTICLES.has(next) || L.POSSESSIVE.has(next) || L.SINGULAR_CUE.has(next)) return w;
      return null;
    }
  }
  return null;
}

/** Wishes and unreal conditions use a past form without past meaning. */
const unreal = (ts: Token[]) => ts.some((t) => t.w === "wish") || ts.some((t, i) => t.w === "time" && ["high", "about"].includes(at(ts, i - 1))) || (ts.some((t) => t.w === "if") && ts.some((t) => t.w === "would" || t.w === "could" || t.w === "might"));
const UNREAL_WHY = "실제로 일어난 과거가 아니라, 현재 사실과 다른 가정이나 바람을 나타내는 과거형입니다. wish, if … would, it's (high) time 뒤에서 이렇게 씁니다.";
const pastCue = (ts: Token[]) => ts.find((t) => L.TIME_PAST.has(t.w) || /^(19|20)\d\d$/.test(t.w))?.w;

/** Why the right verb form is the one needed at this place. */
function verbReason(ts: Token[], i: number, base: string, forms: L.VerbForm[]): { title: string; why: string; fix: string } | null {
  const w = ts[i].w;
  const g = governor(ts, i);
  const qa = questionAux(ts, i);
  const has = (f: L.VerbForm) => forms.includes(f);
  if (has("base")) {
    if (L.MODALS.has(g.w)) return { title: "조동사 뒤 동사 형태", why: `조동사 ${q(g.w)} 뒤에는 언제나 동사원형이 옵니다. -s, -ed, -ing를 붙이거나 to를 넣지 않습니다.`, fix: `${q(g.w)} 다음은 원형 ${q(w)} 그대로 쓰세요. 시제와 부정은 조동사 쪽에서만 표시합니다.` };
    if (L.DO.has(g.w)) return { title: "do/does/did 뒤 동사 형태", why: `시제와 인칭은 이미 ${q(g.w)}에 표시되어 있어서, 뒤의 동사에 한 번 더 표시하면 겹칩니다.`, fix: `${q(g.w)} 뒤는 원형 ${q(w)}. does나 did가 보이면 뒤 동사에서 -s와 -ed를 떼세요.` };
    if (qa && g.w !== "to" && !L.HAVE.has(qa) && !L.BE.has(qa)) return { title: "의문문의 동사 형태", why: `의문문 앞쪽의 ${q(qa)}에 시제와 인칭이 이미 들어 있습니다.`, fix: `주어 뒤 동사는 원형 ${q(w)}로 쓰세요. 순서는 ${qa} + 주어 + 동사원형입니다.` };
    if (g.w === "to") return { title: "to부정사", why: `이 문장의 to는 to부정사의 to라서 뒤에 동사원형이 옵니다.`, fix: `to 다음은 ${q(w)} 그대로 쓰세요.` };
    for (let k = i - 1; k >= Math.max(0, i - 4); k--) {
      const lead = L.verbReadings(ts[k].w).find((r) => r.base === "let" || r.base === "make" || r.base === "help");
      if (lead && k < i - 1) return { title: "사역동사 뒤 동사 형태", why: `${lead.base} + 사람 + 동사 구조에서는 동사를 원형으로 씁니다.`, fix: `${lead.base} someone ${w}처럼 to 없이 원형으로 쓰세요.` };
    }
    if (i === 0 || (L.CONJ.has(at(ts, i - 1)) && i > 1 && !L.SUBJECT.has(at(ts, i - 1)) && at(ts, 0) === "please") || at(ts, i - 1) === "please") return { title: "명령문", why: "명령문은 주어 없이 동사원형으로 시작합니다.", fix: `${q(w)}로 바로 시작하세요.` };
  }
  if (has("ing") && !has("base")) {
    if (L.BE.has(g.w) || (qa && L.BE.has(qa))) return { title: "진행형", why: `진행형은 be동사와 -ing가 한 세트입니다. be동사 뒤에 원형이나 과거형을 바로 쓸 수 없습니다.`, fix: `be + ${q(w)}로 쓰세요.` };
    const v = L.verbReadings(g.w).find((r) => L.GERUND_VERBS.has(r.base));
    if (v) return { title: "동명사를 받는 동사", why: `${q(v.base)} 뒤에 동작을 쓸 때는 to부정사가 아니라 -ing를 씁니다.`, fix: `${v.base} + -ing를 한 덩어리로 외우세요: ${g.w} ${w}.` };
    if (g.w === "to") return { title: "전치사 to 뒤 -ing", why: `여기의 to는 to부정사가 아니라 전치사입니다. 전치사 뒤에 동사가 오면 -ing로 바꿉니다.`, fix: `${q(`${at(ts, i - 2)} to ${w}`)}처럼 앞말까지 묶어 외우세요. to 자리에 명사를 넣어 말이 되면 전치사입니다.` };
    if (L.PREPS.has(g.w)) return { title: "전치사 뒤 -ing", why: `전치사 ${q(g.w)} 뒤에는 명사 자리라서 동사를 -ing로 바꿔야 합니다.`, fix: `${q(`${g.w} ${w}`)}로 쓰세요. 전치사 다음에 동사가 오면 -ing를 떠올리세요.` };
  }
  if (has("pp") && (!has("past") || L.HAVE.has(g.w) || L.BE.has(g.w))) {
    if (L.HAVE.has(g.w) || (qa && L.HAVE.has(qa)) || (g.w === "is" && ts[g.i]?.alt)) return { title: "완료형의 과거분사", why: `완료형은 have/has/had 뒤에 과거분사(p.p.)를 씁니다.`, fix: `${q(base)}의 과거분사 ${q(w)}를 쓰세요.${L.isIrregular(base) ? ` 불규칙 변화: ${base} – ${L.pastForms(base)[0]} – ${L.ppForms(base).at(-1)}.` : ""}` };
    if (L.BE.has(g.w) || (qa && L.BE.has(qa))) return { title: "수동태의 과거분사", why: `주어가 동작을 받는 수동태는 be동사 뒤에 과거분사(p.p.)를 씁니다.`, fix: `be + ${q(w)}로 쓰세요.${L.isIrregular(base) ? ` 불규칙 변화: ${base} – ${L.pastForms(base)[0]} – ${L.ppForms(base).at(-1)}.` : ""}` };
  }
  if (has("pp")) {
    for (let k = i - 2; k >= Math.max(0, i - 5); k--) {
      const lead = L.verbReadings(ts[k].w).find((r) => r.base === "have" || r.base === "get");
      if (lead && !L.SUBJECT.has(at(ts, k + 1)) && !L.SKIP_ADV.has(at(ts, k + 1)) && ts.slice(k, i).every((t) => !t.end)) return { title: "have + 사물 + p.p.", why: "남에게 맡겨서 무엇이 되게 할 때는 have/get + 사물 + 과거분사를 씁니다. 사물은 동작을 받는 쪽이기 때문입니다.", fix: `${q(chunk(ts, k, i + 1))}로 쓰세요.` };
    }
  }
  if (has("s")) {
    const subj = L.SUBJECT.has(g.w) ? `주어 ${q(g.w)}처럼 ` : "";
    return { title: "3인칭 단수 -s", why: `${subj}주어가 he, she, it이나 단수명사이고 현재시제일 때는 동사 끝에 -s를 붙입니다.`, fix: `${q(base)} → ${q(w)}. 주어를 he, she, it으로 바꿔 말해 보고, 바뀌면 -s를 붙이세요.` };
  }
  if (has("base") && ts.slice(0, i).some((t) => t.w === "that") && ts.slice(0, i).some((t) => /^(essential|important|vital|necessary|crucial|imperative|suggest|recommend|insist|demand|request|propos)/.test(t.w))) return { title: "가정법 현재", why: "essential, suggest, recommend, insist처럼 요구나 제안을 나타내는 말 뒤 that절에서는 주어와 시제에 관계없이 동사원형을 씁니다.", fix: `${q(w)}로 쓰세요. 동사 앞에 should가 생략되었다고 생각하면 쉽습니다.` };
  if (has("past") && !aux(g.w)) {
    if (unreal(ts)) return { title: "가정을 나타내는 과거형", why: UNREAL_WHY, fix: `${q(base)} → ${q(w)}. ‘지금 실제로 그런가?’라고 물어 아니면 한 시제 앞으로 당기세요.` };
    const cue = pastCue(ts);
    return { title: "과거시제", why: cue ? `${q(cue)}처럼 끝난 과거의 때가 있으므로 동사도 과거형이어야 합니다.` : "이 문장은 과거의 일을 말하므로 동사도 과거형이어야 합니다.", fix: `${q(base)} → ${q(w)}.${L.isIrregular(base) ? " 불규칙 동사라 모양을 따로 외워야 합니다." : " 규칙 동사이므로 -ed를 붙입니다."}` };
  }
  if (has("base") && !aux(g.w)) {
    if (["i", "you", "we", "they"].includes(g.w)) return { title: "주어와 동사의 일치", why: `주어가 ${q(g.w)}이고 현재시제이므로 동사를 원형 그대로 씁니다.`, fix: `${q(`${g.w} ${w}`)}로 쓰세요. -s는 he, she, it과 단수명사에만 붙습니다.` };
  }
  return null;
}

function misformed(given: string, right: string, base: string): string {
  if (/(ed|d)$/.test(given) && L.isIrregular(base) && base !== "be") return `${q(base)}는 불규칙 동사라 -ed를 붙이지 않습니다. 변화: ${base} – ${L.pastForms(base)[0]} – ${L.ppForms(base).at(-1)}.`;
  if (/ied$|ies$/.test(right)) return `자음 + y로 끝나는 동사는 y를 i로 바꾸고 -es나 -ed를 붙입니다: ${base} → ${right}.`;
  if (/y(s|ed)$/.test(right)) return `모음 + y로 끝나는 동사는 y를 그대로 둡니다: ${base} → ${right}.`;
  if (/ing$/.test(right) && /e$/.test(base) && !/ee$/.test(base)) return `소리 나지 않는 e로 끝나면 e를 빼고 -ing를 붙이고, 자음을 겹치지 않습니다: ${base} → ${right}.`;
  if (/(ing|ed)$/.test(right) && right.replace(/(ing|ed)$/, "") === base + base.at(-1)) return `짧은 모음 + 자음 하나로 끝나고 그 음절에 강세가 있으면 마지막 자음을 한 번 더 씁니다: ${base} → ${right}.`;
  if (/es$/.test(right)) return `-s, -sh, -ch, -x, -o로 끝나는 동사에는 -es를 붙입니다: ${base} → ${right}.`;
  return `어미를 붙이는 철자가 다릅니다: ${base} → ${right}.`;
}

function spelling(given: string, right: string): Issue {
  let why = `${q(given)}에서 철자가 틀렸습니다.`;
  const sorted = (s: string) => [...s].sort().join("");
  const single = (s: string) => s.replace(/(.)\1/g, "$1");
  if (sorted(given) === sorted(right)) why = `글자는 모두 맞지만 순서가 바뀌었습니다: ${given} → ${right}.`;
  else if (single(given) === single(right)) why = given.length < right.length ? `같은 글자를 두 번 써야 하는 곳이 있습니다: ${given} → ${right}.` : `한 번만 써야 할 글자를 겹쳐 썼습니다: ${given} → ${right}.`;
  else if (given + "e" === right) why = `끝의 e가 빠졌습니다. 소리 나지 않아도 써야 합니다: ${given} → ${right}.`;
  else {
    const tip = soundTip(given, right);
    if (tip) why = `${given} → ${right}. ${tip}`;
    else if (given.length < right.length) why = `빠진 글자가 있습니다: ${given} → ${right}.`;
    else if (given.length > right.length) why = `필요 없는 글자가 들어갔습니다: ${given} → ${right}.`;
    else why = `다른 글자를 쓴 곳이 있습니다: ${given} → ${right}.`;
  }
  return { title: "철자", why, fix: `단어는 맞게 떠올렸어요. ${q(right)}를 소리 내어 읽으면서 한 번 써 보세요.`, rank: 5 };
}

function prepositionWhy(ts: Token[], i: number): string | null {
  const p = ts[i].w;
  const rest = ts.slice(i + 1, i + 4).map((t) => t.w);
  const n = rest.find((w) => !L.ARTICLES.has(w)) ?? "";
  if (p === "on" && rest.some((w) => L.DAYS.has(w))) return "요일과 날짜 앞에는 on을 씁니다.";
  if (p === "on" && rest.some((w) => L.MONTHS.has(w)) && rest.some((w) => /\d/.test(w))) return "날짜 앞에는 on을 씁니다. 월만 말할 때는 in입니다.";
  if (p === "in" && (L.MONTHS.has(n) || L.SEASONS.has(n) || /^(19|20)\d\d$/.test(n))) return "월, 계절, 연도처럼 긴 기간 앞에는 in을 씁니다.";
  if (p === "in" && ["morning", "afternoon", "evening"].includes(n)) return "하루의 때는 in the morning, in the afternoon, in the evening으로 씁니다.";
  if (p === "at" && (/^\d{1,4}$/.test(n) || ["night", "noon", "midnight", "half"].includes(n))) return "시각, night, noon 앞에는 at을 씁니다.";
  return null;
}

/** The words around position i, from i - before up to i + length, without crossing into another phrase. */
function around(ts: Token[], i: number, before: number, length: number): string {
  let from = i;
  while (from > 0 && from > i - before && !ts[from - 1].end) from--;
  let to = i + 1;
  while (to < ts.length && to < i + length && !ts[to - 1].end) to++;
  return chunk(ts, from, to);
}

const chunk = (ts: Token[], from: number, to: number) => ts.slice(Math.max(0, from), to).map((t) => t.show).join(" ");

function swap(c: Context, op: Op): Issue {
  const g = c.given[op.g].w;
  const r = c.right[op.a].w;
  const ts = c.right;
  const issue = (title: string, why: string, fix: string, rank = 3): Issue => ({ title, why, fix, rank });

  if (c.listening) {
    const note = heardNote(g, r);
    if (note) return issue(note.title, note.why, `${q(r)}만 따로 느리게 듣고, ${q(around(ts, op.a, 1, 2))}를 이어서 따라 말해 보세요.`);
    if (!c.isWord(g) && looksMisspelt(g, r)) return spelling(g, r);
    return issue("잘못 들은 단어", `들린 말은 ${q(r)}인데 ${q(g)}로 썼습니다.`, `느린 재생으로 ${q(around(ts, op.a, 2, 3))} 부분만 다시 들어 보세요. 앞뒤 단어의 뜻과 맞는지도 확인하세요.`);
  }

  if (["this", "that", "these", "those"].includes(g) && ["this", "that", "these", "those"].includes(r)) {
    const many = r === "these" || r === "those";
    if (many !== (g === "these" || g === "those")) return issue("지시사의 단수와 복수", many ? "뒤에 여러 개를 뜻하는 복수명사가 오므로 these/those를 씁니다." : "뒤에 하나를 뜻하는 단수명사가 오므로 this/that을 씁니다.", `${q(around(ts, op.a, 0, 2))}로 쓰세요. this → these, that → those입니다.`);
    return issue("this와 that", "가까이 있는 것은 this/these, 떨어져 있는 것은 that/those로 가리킵니다.", `${q(g)} → ${q(r)}.`);
  }
  if (L.ARTICLES.has(g) && L.ARTICLES.has(r)) {
    const next = at(ts, op.a + 1);
    if (g !== "the" && r !== "the") return issue("a와 an", `a와 an은 다음 단어의 철자가 아니라 첫소리로 고릅니다. ${q(next)}${r === "an" ? "는 모음 소리로 시작합니다" : "는 자음 소리로 시작합니다"}.`, `${q(`${r} ${next}`)}로 쓰세요. 소리 내어 읽어 보면 바로 구별됩니다.`);
    if (r === "the") return issue("관사 the", `듣는 사람도 어느 것인지 아는 대상이거나 하나로 정해진 대상이면 a/an이 아니라 the를 씁니다.`, `‘어느 것?’이라고 물었을 때 답이 하나로 정해지면 the: ${q(`the ${next}`)}.`);
    return issue("관사 a/an", `처음 말하거나 여럿 중 아무거나 하나를 뜻할 때는 the가 아니라 a/an을 씁니다.`, `${q(`${r} ${next}`)}로 쓰세요. ‘어떤 하나’로 바꿔 말이 되면 a/an입니다.`);
  }

  if (L.BE.has(g) && L.BE.has(r)) {
    const past = (w: string) => w === "was" || w === "were";
    if (["be", "been", "being"].includes(r) || ["be", "been", "being"].includes(g)) {
      const v = governor(ts, op.a);
      const how = r === "been" ? "have/has/had 뒤에서는 과거분사 ‘been’을" : r === "being" ? "be동사나 전치사 뒤에서는 ‘being’을" : r === "be" ? "조동사나 to 뒤에서는 원형 ‘be’를" : "주어에 맞춰 바뀐 be동사가 필요한 자리라서";
      return issue("be동사의 형태", `${how}${["am", "is", "are", "was", "were"].includes(r) ? ` ${q(r)}를` : ""} 씁니다.`, v.w ? `${q(`${v.w} ${r}`)}를 한 덩어리로 기억하세요.` : `${q(r)}로 고치세요.`);
    }
    if (past(r) && unreal(ts)) return issue("가정을 나타내는 과거형", UNREAL_WHY, `${q(g)} → ${q(r)}.`);
    if (past(g) !== past(r)) return issue("be동사의 시제", past(r) ? `과거의 일이므로 am/is/are가 아니라 was/were를 씁니다.` : `지금의 상태나 일반적인 사실이므로 was/were가 아니라 am/is/are를 씁니다.`, `${q(g)} → ${q(r)}. 문장에서 때를 나타내는 말을 먼저 찾으세요.`);
    if (ts.slice(Math.max(0, op.a - 1), op.a + 2).some((t) => t.w === "there")) return issue("there is/are의 일치", "there is/are에서는 there가 아니라 뒤에 나오는 명사가 주어입니다. 뒤 명사가 단수이거나 셀 수 없으면 is/was, 복수이면 are/were입니다.", `${q(g)} → ${q(r)}. 뒤에 오는 명사를 먼저 확인하세요.`);
    return issue("주어와 be동사의 일치", `be동사는 주어에 맞춰 바뀝니다. I는 am/was, he·she·it과 단수명사는 is/was, you·we·they와 복수명사는 are/were입니다.`, `이 문장의 주어에는 ${q(r)}가 맞습니다. 주어를 대명사(he, it, they)로 바꿔 보면 고르기 쉽습니다.`);
  }
  if ((L.BE.has(g) && L.DO.has(r)) || (L.DO.has(g) && L.BE.has(r))) {
    const need = L.DO.has(r);
    return issue("be동사와 do의 구별", need ? `뒤에 일반동사가 있으므로 부정문과 의문문은 be동사가 아니라 do/does/did로 만듭니다.` : `뒤에 형용사, 명사, -ing, p.p.가 오므로 do가 아니라 be동사를 씁니다.`, `${q(g)} → ${q(r)}. 뒤에 일반동사 원형이 있으면 do, 없으면 be입니다.`);
  }
  if (L.DO.has(g) && L.DO.has(r)) {
    if (r === "did" && unreal(ts)) return issue("가정을 나타내는 과거형", UNREAL_WHY, `${q(g)} → ${q(r)}.`);
    if (r === "did" || g === "did") return issue("do의 시제", r === "did" ? `과거의 일이므로 do/does가 아니라 did를 씁니다.` : `현재의 습관이나 사실이므로 did가 아니라 ${q(r)}를 씁니다.`, `${q(g)} → ${q(r)}. did 하나로 모든 주어에 쓸 수 있습니다.`);
    return issue("do와 does", `주어가 he, she, it이나 단수명사이면 does, 나머지는 do입니다.`, `${q(g)} → ${q(r)}. does를 쓰면 뒤 동사의 -s는 사라집니다.`);
  }
  if (L.HAVE.has(g) && L.HAVE.has(r)) {
    if (r === "had" && L.HAVE.has(governor(ts, op.a).w)) return issue("완료형의 과거분사", "완료형은 have/has/had 뒤에 과거분사(p.p.)를 씁니다. have의 과거분사는 had입니다.", `${q(around(ts, op.a, 1, 1))}로 쓰세요. 변화: have – had – had.`);
    if (r === "had" && unreal(ts)) return issue("가정을 나타내는 had", "과거에 일어나지 않은 일을 가정하거나 아쉬워할 때는 had + p.p., 지금의 사실과 다르면 had만 씁니다.", `${q(g)} → ${q(r)}.`);
    if (r === "had") return issue("had", `과거의 일이거나, 과거보다 더 앞선 일(과거완료)이므로 had를 씁니다.`, `${q(g)} → ${q(r)}. 두 과거 중 먼저 일어난 쪽이 had + p.p.입니다.`);
    if (r === "has" || r === "have") {
      const gv = governor(ts, op.a);
      if (r === "have" && (L.MODALS.has(gv.w) || L.DO.has(gv.w) || gv.w === "to")) return issue("have의 원형", `${q(gv.w)} 뒤에는 동사원형이 오므로 has나 had가 아니라 have입니다.`, `${q(`${gv.w} have`)}로 쓰세요.`);
      return issue("have와 has", `주어가 he, she, it이나 단수명사이면 has, 나머지는 have입니다.`, `${q(g)} → ${q(r)}. 주어를 먼저 찾아 대명사로 바꿔 보세요.`);
    }
  }
  if (g in L.PRONOUN_ROOT && r in L.PRONOUN_ROOT) {
    const next = at(ts, op.a + 1);
    if (L.PRONOUN_ROOT[g] !== L.PRONOUN_ROOT[r]) return issue("대명사", `이 문장에서 가리키는 대상은 ${q(g)}가 아니라 ${q(r)}입니다.`, "대명사가 누구 또는 무엇을 대신하는지 앞에서 찾아 확인하세요. 한국어에서는 생략되기 쉬워 놓치기 쉽습니다.");
    if (/self|selves/.test(r)) return issue("재귀대명사", `주어와 목적어가 같은 사람이면 -self/-selves를 씁니다.`, `${q(g)} → ${q(r)}.`);
    if (["mine", "yours", "hers", "ours", "theirs"].includes(r)) return issue("소유대명사", `뒤에 명사가 없으므로 ‘~의 것’이라는 뜻의 ${q(r)}를 씁니다.`, `뒤에 명사가 있으면 my, your, 없으면 mine, yours입니다.`);
    if (L.POSSESSIVE.has(r) && !L.SUBJECT.has(r) && !(r === "her" && !isNounish(c, op.a + 1))) return issue("소유격", `바로 뒤에 명사 ${q(next)}가 있으므로 ‘~의’를 나타내는 소유격이 필요합니다.`, `${q(`${r} ${next}`)}로 쓰세요.`);
    if (L.SUBJECT.has(r) && !L.OBJECT.has(r)) return issue("주격 대명사", `동사 앞 주어 자리이므로 주격을 씁니다.`, `${q(g)} → ${q(r)}. 주어 자리: I, he, she, we, they.`);
    return issue("목적격 대명사", `동사나 전치사 뒤 목적어 자리이므로 목적격을 씁니다.`, `${q(`${at(ts, op.a - 1)} ${r}`)}로 쓰세요. 목적격: me, him, her, us, them.`);
  }

  const feeling = /^(surpris|excit|bor|interest|tir|exhaust|disappoint|confus|embarrass|annoy|frighten|amaz|satisf|relax|shock|fascinat|frustrat|worr|depress|thrill|impress|terrif|pleas|overwhelm|motivat|amus|touch|mov)/;
  if (feeling.test(g) && feeling.test(r) && g.slice(0, 3) === r.slice(0, 3) && /(ing|ed)$/.test(g) && /(ing|ed)$/.test(r) && !L.HAVE.has(governor(ts, op.a).w))
    return issue("-ed와 -ing 형용사", "-ed는 사람이 느끼는 감정, -ing는 그 감정을 일으키는 대상의 성질을 나타냅니다.", `${q(g)} → ${q(r)}. ‘누가 느끼나?’를 물어 느끼는 쪽이면 -ed입니다.`);
  const pair = L.confusion(g, r);
  const verb = L.sharedVerb(g, r);
  const prevR = at(ts, op.a - 1);
  if (sameNoun(g, r) && g !== r) {
    const plural = L.pluralOf(g) === r;
    const before = ts.slice(Math.max(0, op.a - 3), op.a).map((t) => t.w);
    const cue = before.find((w) => (plural ? L.PLURAL_CUE : L.SINGULAR_CUE).has(w) || /^\d+$/.test(w));
    const lead = governor(ts, op.a).w;
    const verbish = verb && (L.SUBJECT.has(lead) || lead === "who" || aux(lead) || lead === "to" || op.a === 0 || (!plural && ts.slice(0, op.a).some((t) => t.w === "that")));
    const nounSlot = !!cue || L.ARTICLES.has(prevR) || L.POSSESSIVE.has(prevR) || L.PREPS.has(prevR);
    const lone = !ts.some((t, k) => k !== op.a && (aux(t.w) || L.verbReadings(t.w).some((v) => v.forms.some((f) => f !== "ing"))));
    if (!verbish && !nounSlot && (verb ? !lone : lone && op.a > 0)) return issue("끝의 -s", plural ? `${q(r)}에서 -s가 빠졌습니다. 앞의 주어가 단수인 현재 동사이거나, 여러 개를 말하는 명사이면 -s가 필요합니다.` : `${q(r)}에는 -s가 붙지 않습니다. -s는 단수 주어의 현재 동사나 복수명사에만 붙습니다.`, `${q(around(ts, op.a, 2, 2))}로 고치세요.`);
    if (!verbish && (nounSlot || !verb)) {
      if (plural) return issue("복수형", cue ? `${q(cue)} 뒤에는 여러 개를 뜻하는 복수명사가 옵니다.` : `여러 개를 말하거나 일반적으로 말할 때 셀 수 있는 명사는 복수형으로 씁니다. 한국어의 ‘들’은 생략할 수 있지만 영어의 -s는 생략할 수 없습니다.`, `${q(g)} → ${q(r)}.${L.isIrregularPlural(g) ? " 불규칙 복수형이라 따로 외워야 합니다." : " 셀 수 있는 명사를 쓸 때마다 a/an이나 -s가 있는지 확인하세요."}`);
      if (L.UNCOUNTABLE.has(r)) return issue("셀 수 없는 명사", `${q(r)}는 셀 수 없는 명사라 -s를 붙이지 않습니다.`, `개수를 말하려면 a piece of ${r}처럼 단위를 붙이세요.`);
      return issue("단수형", cue ? `${q(cue)} 뒤에는 단수명사가 옵니다.` : "여기서는 하나를 말하거나 형태가 정해진 표현이므로 -s를 붙이지 않습니다.", `${q(g)} → ${q(r)}.`);
    }
  }
  if (verb && !(verb.given === "misformed" ? false : verb.given.join() === verb.right.join())) {
    const reason = verbReason(ts, op.a, verb.base, verb.right);
    if (verb.given === "misformed") {
      const why = misformed(g, r, verb.base);
      return issue("동사 변화형 철자", why, `${q(g)} → ${q(r)}.${reason ? ` ${reason.why}` : ""}`);
    }
    if (reason) return issue(reason.title, reason.why, reason.fix);
    const form = verb.right[0];
    if (L.ARTICLES.has(prevR) || L.POSSESSIVE.has(prevR)) return issue("명사 자리", `${q(prevR)} 뒤는 명사 자리입니다. 여기서 ${q(r)}는 동사가 아니라 명사로 쓰였습니다.`, `${q(around(ts, op.a, 2, 2))}를 한 덩어리로 기억하세요.`);
    if (form === "ing" && op.a === 0) return issue("-ing로 시작하기", "문장 앞에서 주어 역할을 하거나 ‘~하면서, ~해서’라는 뜻의 구를 만들 때는 동사를 -ing로 바꿉니다.", `${q(g)} → ${q(r)}.`);
    return issue("동사의 형태", `동사는 맞지만 형태가 다릅니다. 이 자리에는 ${FORM_NAME[form]}인 ${q(r)}가 필요합니다.`, `${q(around(ts, op.a, 2, 2))}를 한 덩어리로 다시 써 보세요.`);
  }
  if (pair) return issue("헷갈리기 쉬운 단어", pair, `여기서는 ${q(g)}가 아니라 ${q(r)}입니다. ${q(around(ts, op.a, 1, 2))}로 묶어 기억하세요.`);
  if (L.MODALS.has(g) && L.MODALS.has(r)) return issue("조동사 선택", MODAL_SENSE[r] ? `${MODAL_SENSE[g] ? `${q(g)}: ${MODAL_SENSE[g]}. ` : ""}${q(r)}: ${MODAL_SENSE[r]}.` : `이 문장의 뜻에는 ${q(r)}가 맞습니다.`, `${q(g)} → ${q(r)}. 조동사는 말하는 사람의 확신, 의무, 허락의 정도를 바꿉니다.`);
  if (L.DO.has(g) && L.MODALS.has(r) && c.given.some((t) => t.w === r)) return issue("조동사 의문문", `${q(r)} 같은 조동사는 스스로 의문문과 부정문을 만들기 때문에 do를 함께 쓰지 않습니다.`, `do를 빼고 ${q(r)}를 주어 앞으로 옮기세요: ${q(around(ts, op.a, 0, 3))}.`);
  if (L.BE.has(g) && L.HAVE.has(r) && ts.some((t) => t.w === "for" || t.w === "since")) return issue("현재완료", "for나 since와 함께 과거에 시작해 지금까지 이어지는 일을 말할 때는 현재형이나 현재진행형이 아니라 have/has + 과거분사(또는 have/has been + -ing)를 씁니다.", `${q(around(ts, op.a, 1, 3))}로 쓰세요.`);
  if (L.BE.has(g) && L.HAVE.has(r) && !L.verbReadings(at(ts, op.a + 1)).some((v) => v.forms.includes("pp"))) return issue("be와 have", "be는 ‘~이다, ~한 상태이다’, have는 ‘~을 가지고 있다’입니다. 증상, 물건, 가족처럼 ‘있다’로 옮기는 명사에는 have를 씁니다.", `${q(around(ts, op.a, 1, 3))}로 쓰세요.`);
  if ((L.MODALS.has(g) || L.HAVE.has(g) || L.BE.has(g) || L.DO.has(g)) && aux(r)) {
    const next = at(ts, op.a + 1);
    const what = L.MODALS.has(r) ? "조동사 뒤 동사원형" : L.HAVE.has(r) ? "have/has/had + 과거분사" : L.BE.has(r) ? "be동사 + -ing, 과거분사, 형용사, 명사" : "do/does/did + 동사원형";
    return issue("조동사와 시제", `앞에 쓴 ${q(g)}로는 이 문장의 시제나 뜻이 나타나지 않습니다. 여기는 ${what} 구조입니다.`, `${q(`${r} ${next}`)}로 쓰세요.`);
  }
  if (L.PREPS.has(g) && L.PREPS.has(r)) {
    const time = prepositionWhy(ts, op.a);
    const lead = prevR && !isFunctionWord(prevR) ? prevR : "";
    const senses = L.PREP_SENSE[g] && L.PREP_SENSE[r] ? `기본 뜻이 다릅니다. ${g}: ${L.PREP_SENSE[g]} / ${r}: ${L.PREP_SENSE[r]}.` : "";
    return issue("전치사", time ?? (senses || `여기에는 ${q(g)}가 아니라 ${q(r)}가 옵니다.`), lead ? `전치사는 앞말과 짝이 정해진 경우가 많습니다. ${q(around(ts, op.a, 1, 2))}를 통째로 외우세요.` : `${q(around(ts, op.a, 0, 3))}로 고치세요.`);
  }
  const agent = /(er|or)$/.test(r) && r.startsWith(g.replace(/e$/, "")) && L.VERBS.has(g) && !/^(clean|clear|slow|dry|warm|cool|open|light|close|tidy|live|last|long)$/.test(g);
  if (agent) return issue("품사", `${q(g)}는 동사입니다. 이 자리에는 -er/-or를 붙인 명사가 필요합니다.`, `${q(around(ts, op.a, 1, 1))}로 쓰세요.`);
  if (sameAdjective(g, r) && g !== r) {
    const than = ts.some((t) => t.w === "than");
    if (/(er|worse|better|less|more|further)$/.test(r)) return issue("비교급", than ? "than과 함께 둘을 비교하므로 비교급을 씁니다." : "둘을 비교하는 뜻이므로 비교급을 씁니다.", `${q(g)} → ${q(r)}. 짧은 형용사는 -er, 긴 형용사는 앞에 more입니다.`);
    if (/(est|worst|best|least|most|furthest)$/.test(r)) return issue("최상급", "셋 이상 가운데 ‘가장 ~한’을 말하므로 최상급을 씁니다.", `the + ${q(r)}로 쓰세요.`);
    return issue("형용사 원급", ts.some((t) => t.w === "as") ? "as … as 사이에는 -er이나 -est가 없는 원래 형태를 씁니다." : "비교 대상이 없거나 이미 more/most가 있으므로 원래 형태를 씁니다.", `${q(g)} → ${q(r)}.`);
  }
  if (["fastly", "hardly", "lately"].includes(g) && r + "ly" === g) return issue("형용사와 모양이 같은 부사", `${q(r)}는 형용사와 부사의 모양이 같아 -ly를 붙이지 않습니다.${g === "fastly" ? " fastly라는 단어는 없습니다." : ""}`, `${q(around(ts, op.a, 1, 1))}로 쓰세요. fast, hard, late, early가 모두 그렇습니다.`);
  if (r === g + "ly" || g === r + "ly" || g.replace(/y$/, "ily") === r || r.replace(/y$/, "ily") === g) {
    const adverb = r.length > g.length;
    return issue("형용사와 부사", adverb ? "동사나 형용사, 문장 전체를 꾸미는 자리이므로 부사가 필요합니다." : L.verbReadings(prevR).some((v) => L.LINKING.has(v.base)) ? `${q(prevR)} 뒤에서 주어의 상태를 설명하므로 부사가 아니라 형용사를 씁니다. 한국어로 ‘~하게’라고 옮겨져도 마찬가지입니다.` : "명사를 꾸미거나 주어의 상태를 설명하는 자리이므로 부사가 아니라 형용사를 씁니다.", `${q(g)} → ${q(r)}. 무엇을 꾸미는지 먼저 찾으세요. 명사면 형용사, 동사면 부사입니다.`);
  }
  const lead = governor(ts, op.a).w;
  if ((lead === "to" || L.MODALS.has(lead) || L.DO.has(lead)) && [r + "s", r + "d", r + "ed", r + "es", r + "ing", r.replace(/e$/, "ing"), r.replace(/y$/, "ied")].includes(g) && g !== r) return issue("동사원형", `${q(lead)} 뒤에는 -s, -ed, -ing를 붙이지 않은 동사원형이 옵니다.`, `${q(`${lead} ${r}`)}로 쓰세요.`);
  const [pg, pr] = [L.posByEnding(g), L.posByEnding(r)];
  const otherClass = sharedStem(g, r) && !isFunctionWord(g) && !isFunctionWord(r) && pg !== pr && (!!pg || c.isWord(g));
  if (g === r.replace(/(f|fe|v)es$/, "f") + "s" || L.isIrregularPlural(g.replace(/s$/, "")) && L.pluralOf(g.replace(/s$/, "")) === r) return issue("불규칙 복수형", `이 명사는 -s만 붙이지 않고 모양이 바뀝니다: ${g.replace(/s$/, "")} → ${r}.`, `${q(r)}로 쓰세요. -f, -fe로 끝나는 명사는 -ves가 되는 경우가 많습니다.`);
  if (!otherClass && !c.isWord(g) && looksMisspelt(g, r)) return spelling(g, r);
  const prefix = Object.keys(L.PREFIX_SENSE).find((p) => r === p + g || g === p + r);
  if (prefix) return issue("접두사", `${prefix}-는 ‘${L.PREFIX_SENSE[prefix]}’라는 뜻을 더합니다. ${r.startsWith(prefix) ? "이 문장에는 그 뜻이 필요합니다." : "이 문장에는 그 뜻이 들어가면 안 됩니다."}`, `${q(g)} → ${q(r)}.`);
  if (sharedStem(g, r) && !isFunctionWord(g) && !isFunctionWord(r)) {
    if (otherClass) return issue("품사", pr ? `뿌리는 같은 단어지만 이 자리에는 ${pr}가 필요합니다.${pg && !pr.includes(pg) ? ` ${q(g)}는 ${pg}입니다.` : ""}` : `뿌리는 같은 단어지만 품사가 다릅니다. ${q(g)}는 ${pg}라서 이 자리에 맞지 않습니다.`, `${q(g)} → ${q(r)}. 관사나 형용사 뒤면 명사, 명사 앞이면 형용사, 동사를 꾸미면 부사입니다.`);
    if (looksMisspelt(g, r)) return issue("비슷하게 생긴 단어", `${q(g)}와 ${q(r)}는 모양이 비슷하지만 다른 단어이거나 다른 형태입니다.`, `이 문장에는 ${q(r)}가 들어갑니다. 끝부분까지 정확히 확인하세요.`);
  }
  if (["which", "who", "whom", "whose", "that"].includes(r) && (L.SUBJECT.has(g) || L.OBJECT.has(g))) return issue("관계대명사", "쉼표만으로는 두 문장을 이을 수 없습니다. 대명사 대신 관계대명사를 써야 뒤 문장이 앞 명사에 연결됩니다.", `${q(g)} → ${q(r)}. ${q(around(ts, op.a, 1, 2))}.`);
  if (g === "that" && ["which", "who"].includes(r)) return issue("관계대명사 that", "쉼표 뒤에서 정보를 덧붙이는 관계절이나 전치사 바로 뒤에는 that을 쓸 수 없습니다.", `사람이면 who(m), 사물이면 which로 쓰세요. 여기서는 ${q(r)}입니다.`);
  if (L.RELATIVE.has(g) && L.RELATIVE.has(r)) return issue("관계사와 의문사", `who는 사람, which는 사물, where는 장소, when은 때, whose는 소유, why는 이유를 가리킵니다.`, `이 문장에는 ${q(r)}가 맞습니다. 앞의 명사가 무엇인지, 뒤 문장에 빠진 말이 무엇인지 확인하세요.`);
  if (L.CONJ.has(g) && L.CONJ.has(r)) return issue("연결어", `앞뒤 내용의 관계를 다르게 나타냅니다. 이 문장에는 ${q(r)}가 맞습니다.`, "두 내용이 이유, 결과, 대조, 조건 가운데 어떤 관계인지 먼저 정한 다음 연결어를 고르세요.");
  if (looksMisspelt(g, r) && !isFunctionWord(r)) return issue("비슷하게 생긴 단어", `${q(g)}와 ${q(r)}는 철자가 비슷하지만 뜻이 다릅니다.`, `이 문장에는 ${q(r)}가 들어갑니다.`);
  return issue("단어 선택", `정답 문장에서는 이 자리에 ${q(g)} 대신 ${q(r)}를 씁니다.`, `${q(around(ts, op.a, 1, 2))}처럼 앞뒤 단어와 함께 기억하세요.`, 4);
}

function isNounish(c: Context, i: number): boolean {
  const w = at(c.right, i);
  return !!w && !isFunctionWord(w) && !L.WH.has(w);
}

const MODAL_SENSE: Record<string, string> = {
  can: "능력·허락(~할 수 있다)", could: "과거의 능력, 공손한 부탁, 약한 가능성", will: "미래의 예측이나 즉석 결정", would: "가정(~할 텐데), 공손한 표현, 과거에서 본 미래", should: "조언(~하는 게 좋다)",
  must: "강한 의무나 확신(틀림없이)", may: "허락이나 가능성(~일지도 모른다)", might: "약한 가능성(~일지도 모른다)", shall: "격식 있는 제안이나 규정",
};

function missing(c: Context, op: Op): Issue {
  const ts = c.right;
  const r = ts[op.a].w;
  const prev = at(ts, op.a - 1);
  const next = at(ts, op.a + 1);
  const spot = `${q(around(ts, op.a, 1, 2))}`;
  const issue = (title: string, why: string, fix: string, rank = 2): Issue => ({ title, why, fix, rank });

  if (c.listening) {
    if (isFunctionWord(r) || r.length <= 3) return issue("약하게 들리는 단어", `${q(r)}가 빠졌습니다. 관사, 전치사, 조동사 같은 짧은 단어는 약하고 빠르게 발음되어 앞 단어에 붙어 들립니다.`, `${spot}를 한 단어처럼 이어서 들어 보세요. 안 들려도 문법상 필요한 자리인지 따져 보면 채울 수 있습니다.`);
    return issue("빠뜨린 단어", `${q(r)}가 빠졌습니다.`, `느린 재생으로 ${spot} 부분을 다시 들어 보세요.`);
  }
  if (r === "not" && op.a === ts.length - 2 && L.SUBJECT.has(next)) return issue("부가 의문문", "앞 문장이 긍정이면 끝에 붙는 꼬리 질문은 부정으로 씁니다.", `${q(around(ts, op.a, 1, 2))}의 줄임말로 쓰세요. 긍정 → 부정 꼬리, 부정 → 긍정 꼬리입니다.`, 1);
  if (r === "not") return issue("부정", "부정의 뜻이 빠져서 의미가 반대가 되었습니다.", `${spot}처럼 조동사나 be동사 바로 뒤에 not을 넣으세요.`, 1);
  if (L.ARTICLES.has(r)) {
    const nouns = around(ts, op.a, 0, 2);
    if (r === "the") {
      const sup = ts.slice(op.a + 1, op.a + 3).some((t) => /(est|first|second|third|last|only|same|best|worst|most)$/.test(t.w));
      return issue("관사 the 빠짐", sup ? "최상급, 서수, same, only처럼 하나로 정해지는 말 앞에는 the가 필요합니다." : "서로 아는 대상이거나 하나로 정해진 대상 앞에는 the가 필요합니다. 한국어에는 관사가 없어서 빠뜨리기 쉽습니다.", `${q(nouns)}로 쓰세요. 명사를 쓸 때마다 ‘the, a, 아무것도 없음’ 중 무엇인지 한 번 확인하세요.`);
    }
    return issue("관사 a/an 빠짐", "셀 수 있는 명사가 하나일 때는 혼자 쓸 수 없고 앞에 a/an 같은 말이 필요합니다. 한국어에는 없는 규칙이라 빠뜨리기 쉽습니다.", `${q(nouns)}로 쓰세요. 셀 수 있는 단수명사 앞이 비어 있으면 a/an을 넣으세요.`);
  }
  if (L.BE.has(r)) {
    if (r === "been" || r === "being" || r === "be") return issue("be동사 빠짐", r === "be" ? `${q(prev)} 뒤에는 동사가 와야 하는데 ${q(next)}만으로는 동사가 되지 않습니다.` : `${q(prev)}와 ${q(next)} 사이에 ${q(r)}가 있어야 시제나 수동의 뜻이 완성됩니다.`, `${spot}로 쓰세요.`);
    const following = c.ops[c.ops.indexOf(op) + 1];
    if (/ing$/.test(next) && following?.type === "swap") return issue("진행형", "지금 또는 그때 하고 있던 동작은 be동사 + -ing로 나타냅니다. 둘 중 하나만 바꾸면 안 되고 함께 써야 합니다.", `${q(around(ts, op.a, 1, 2))}로 쓰세요.`);
    if (/ing$/.test(next) || (L.SKIP_ADV.has(next) && /ing$/.test(at(ts, op.a + 2)))) return issue("be동사 빠짐", "-ing만으로는 문장의 동사가 될 수 없습니다. 진행형은 be동사 + -ing입니다.", `${spot}로 쓰세요. -ing를 쓰면 앞에 be동사가 있는지 확인하세요.`);
    if (L.SUBJECT.has(next) || L.ARTICLES.has(next) || L.POSSESSIVE.has(next)) return issue("be동사 빠짐", "문장에 동사가 없습니다. 의문문에서는 be동사가 주어 앞으로 옵니다.", `${spot}로 쓰세요.`);
    return issue("be동사 빠짐", `영어 문장에는 동사가 꼭 필요합니다. 형용사, 명사, 장소를 나타내는 말은 동사가 아니므로 앞에 be동사를 넣어야 합니다. 한국어 ‘~하다’에는 동사가 들어 있어 빠뜨리기 쉽습니다.`, `${spot}로 쓰세요.`);
  }
  if (L.DO.has(r)) return issue("do/does/did 빠짐", "일반동사의 의문문과 부정문은 do/does/did가 있어야 만들 수 있습니다.", `${spot}로 쓰세요. 의문문 순서는 (의문사) + do/does/did + 주어 + 동사원형입니다.`);
  if (L.HAVE.has(r) && !L.verbReadings(next).some((v) => v.forms.includes("pp"))) return issue("동사 빠짐", `${q(r)}가 빠져 문장에 필요한 동사가 없습니다.`, `${spot}로 쓰세요.`);
  if (r === "have" && L.MODALS.has(governor(ts, op.a).w)) return issue("조동사 + have + p.p.", "조동사 뒤에 동사원형만 쓰면 현재나 미래의 추측이 됩니다. 과거의 일을 추측하거나 아쉬워할 때는 조동사 + have + 과거분사를 씁니다.", `${q(around(ts, op.a, 1, 2))}로 쓰세요.`);
  if (r === "have" && prev === "to") return issue("to have + p.p.", "앞 동사보다 먼저 일어난 일은 to + 동사원형이 아니라 to have + 과거분사로 나타냅니다.", `${q(around(ts, op.a, 1, 2))}로 쓰세요.`);
  if (r === "had") return issue("과거완료 had + p.p.", unreal(ts) ? "과거에 일어나지 않은 일을 가정하거나 아쉬워할 때는 had + 과거분사를 씁니다." : "과거의 한 시점보다 더 먼저 일어난 일은 had + 과거분사로 나타냅니다.", `${spot}로 쓰세요. 두 사건 중 먼저 일어난 쪽을 찾으세요.`);
  if (L.HAVE.has(r)) return issue("have/has 빠짐", ts.some((t) => t.w === "for" || t.w === "since") ? "for나 since와 함께 과거부터 지금까지 이어진 일을 말하므로 have/has + 과거분사가 필요합니다. 과거형만 쓰면 이미 끝난 일이 됩니다." : "지금과 이어지는 경험, 완료, 결과는 have/has + 과거분사로 나타냅니다. 과거분사나 과거형만으로는 그 뜻이 전달되지 않습니다.", `${spot}로 쓰세요.`);
  if (L.MODALS.has(r)) return issue("조동사 빠짐", `${q(r)}가 빠져 ${MODAL_SENSE[r] ? `‘${MODAL_SENSE[r]}’의 뜻이` : "시제나 뜻이"} 전달되지 않습니다.`, `${spot}로 쓰세요.`);
  if (r === "to" && (L.VERBS.has(next) || next === "be")) return issue("to 빠짐", `두 동사를 나란히 쓸 수 없으므로 ${q(next)} 앞에 to를 넣어 연결합니다.`, `${spot}로 쓰세요.`);
  if (r in L.PRONOUN_ROOT && !L.POSSESSIVE.has(r)) {
    if (L.SUBJECT.has(r) && (op.a === 0 || !L.verbReadings(prev).length || aux(prev))) return issue("주어 빠짐", "한국어는 주어를 자주 생략하지만, 영어 문장에는 명령문을 빼고 주어가 꼭 있어야 합니다.", `${spot}로 쓰세요.`);
    return issue("목적어 빠짐", "한국어로는 생략해도 되지만, 이 영어 동사는 뒤에 목적어가 있어야 합니다.", `${spot}로 쓰세요.`);
  }
  if (r === "there") return issue("there is/are", "‘~이 있다’고 존재를 말할 때는 there is/are로 시작합니다.", `${spot}로 쓰세요.`);
  if (L.POSSESSIVE.has(r)) return issue("소유격 빠짐", `영어는 신체, 가족, 물건 앞에 누구의 것인지 밝히는 경우가 많습니다.`, `${q(`${r} ${next}`)}로 쓰세요.`);
  if (L.PREPS.has(r)) {
    const v = L.verbReadings(prev).find((x) => L.NEEDS_PREP[x.base]);
    if (v) return issue("전치사 빠짐", `${q(v.base)}는 목적어를 바로 받지 못하고 전치사가 있어야 합니다.`, `${q(`${prev} ${r}`)}를 한 단어처럼 외우세요.`);
    return issue("전치사 빠짐", prepositionWhy(ts, op.a) ?? `앞뒤를 이어 주는 ${q(r)}${L.PREP_SENSE[r] ? `(${L.PREP_SENSE[r]})` : ""}가 필요합니다.`, `${spot}를 통째로 기억하세요.`);
  }
  if (r === "more" || r === "most") return issue("비교 표현", "긴 형용사나 부사는 앞에 more/most를 붙여 비교합니다.", `${spot}로 쓰세요.`);
  if (L.RELATIVE.has(r) || L.CONJ.has(r)) return issue("연결어 빠짐", `두 내용을 이으려면 ${q(r)}가 필요합니다.`, `${spot}로 쓰세요.`);
  if (!isFunctionWord(r) && L.ARTICLES.has(at(ts, op.a - 2))) return issue("명사 빠짐", `관사 뒤에 형용사 ${q(prev)}만 있고, 꾸밈을 받을 명사가 없습니다.`, `${spot}로 쓰세요.`);
  const all = c.ops.filter((o) => o.type === "missing").length;
  return issue("빠진 단어", all > 1 ? "정답 문장에 있는 내용이 빠졌습니다." : `${q(r)}가 빠졌습니다.`, `${spot} 부분을 넣으세요. 쓰기 전에 문장에 꼭 들어가야 할 정보를 먼저 세어 보면 빠뜨리지 않습니다.`, 3);
}

function extra(c: Context, op: Op): Issue {
  const gs = c.given;
  const g = gs[op.g].w;
  const prev = at(gs, op.g - 1);
  const next = at(gs, op.g + 1);
  const issue = (title: string, why: string, fix: string, rank = 2): Issue => ({ title, why, fix, rank });
  const rightHas = (...ws: string[]) => c.right.some((t) => ws.includes(t.w));

  if (c.listening) return issue("들리지 않은 단어", `${q(g)}는 들려준 문장에 없습니다.`, `${q(around(gs, op.g, 1, 2))} 부분을 느리게 다시 들어 보세요. 앞 단어의 끝소리나 연음을 한 단어로 들었을 수 있습니다.`);
  if (prev === g) return issue("같은 단어 반복", `${q(g)}를 두 번 썼습니다.`, "하나를 지우세요.");
  if (g === "not" || L.DO.has(g)) {
    const neg = c.right.find((t) => L.NEG_WORDS.has(t.w) && t.w !== "no");
    if (neg && (g === "not" || at(gs, op.g + 1) === "not")) return issue("이중 부정", `${q(neg.w)}에 이미 부정의 뜻이 있어서 not을 함께 쓰면 부정이 두 번 됩니다.`, `not을 빼고 ${q(neg.w)}만 남기세요.`, 1);
    const built = c.right.find((t) => t.w === "until" || t.w === "unless");
    if (built) return issue("이중 부정", built.w === "unless" ? "unless는 ‘~하지 않는다면’이라는 뜻이라 부정이 이미 들어 있습니다." : "한국어로는 ‘~하지 않을 때까지’가 아니라 ‘~할 때까지’입니다. until 뒤에는 기다리는 일을 긍정으로 씁니다.", `do not을 빼고 ${q(built.w)} 뒤를 긍정문으로 쓰세요.`, 1);
    if (g === "not") return issue("부정", "not이 들어가서 뜻이 반대가 되었습니다.", "not을 빼세요.", 1);
    return issue("필요 없는 do", c.right.some((t) => L.BE.has(t.w) || L.MODALS.has(t.w)) ? "be동사와 조동사는 스스로 의문문과 부정문을 만들므로 do를 함께 쓰지 않습니다." : "여기서는 do/does/did로 시제를 나타낼 필요가 없습니다. 의문사가 주어일 때나 평서문에서는 동사 자체를 바꿉니다.", `${q(g)}를 빼세요.`);
  }
  if (L.HAVE.has(g) && pastCue(c.right) && !c.right.some((t) => L.HAVE.has(t.w))) return issue("현재완료와 과거시제", `${q(pastCue(c.right)!)}처럼 이미 끝난 때를 말할 때는 현재완료(have + 과거분사)를 쓸 수 없고 과거시제를 씁니다.`, `${q(around(c.right, op.a, 1, 2))}로 쓰세요. 때를 밝히지 않은 경험은 현재완료, 언제인지 밝히면 과거시제입니다.`, 1);
  if (g === "been" && L.HAVE.has(prev)) return issue("현재완료와 현재완료진행", "have been + -ing는 계속 해 온 동작에, have + 과거분사는 이미 끝난 일이나 결과에 초점을 둡니다.", `${q(around(c.right, op.a, 1, 1))}로 쓰세요.`);
  if (L.BE.has(g)) {
    const v = L.verbReadings(next)[0];
    if (v && L.INTRANSITIVE.has(v.base)) return issue("수동태로 쓸 수 없는 동사", `${q(v.base)}는 목적어가 없는 자동사라 수동태로 만들 수 없습니다.`, `be동사를 빼고 ${q(at(c.right, op.a) || next)}만 쓰세요.`);
    if (v?.forms.includes("ing")) return issue("진행형과 단순형", "be동사 + -ing는 그때 한창 진행 중이던 일을 나타냅니다. 한 번 일어난 일, 습관, 상태를 말할 때는 진행형이 아니라 단순형을 씁니다.", `be동사를 빼고 ${q(at(c.right, op.a) || next)}만 쓰세요.`);
    if (v && !v.forms.includes("base") && !v.forms.includes("s")) return issue("능동과 수동", `주어가 동작을 받는 것이 아니라 스스로 하거나 저절로 일어나는 일이므로 be + p.p.로 쓰지 않습니다.`, `be동사를 빼고 ${q(at(c.right, op.a) || next)}만 쓰세요.`);
    if (v) return issue("동사 겹침", `be동사와 일반동사 ${q(v.base)}를 나란히 쓰면 동사가 두 개가 됩니다. ‘~은/는’을 be동사로 옮기면 이런 실수가 생깁니다.`, `${q(g)}를 빼세요. be동사는 -ing, p.p., 형용사, 명사 앞에서만 씁니다.`);
    return issue("필요 없는 be동사", "문장에 이미 다른 동사가 있어 be동사가 들어갈 자리가 없습니다.", `${q(g)}를 빼세요.`);
  }
  if (L.ARTICLES.has(g)) {
    if (["home", "bed", "work", "school", "breakfast", "lunch", "dinner"].includes(next) || prev === "by") return issue("필요 없는 관사", "식사 이름, by + 교통수단, go to bed/school/work 같은 표현은 관사 없이 굳어진 말입니다.", `${q(around(c.right, op.a, 1, 1))}로 쓰세요.`);
    if (L.UNCOUNTABLE.has(next) || (g !== "the" && L.UNCOUNTABLE.has(at(gs, op.g + 2)))) return issue("필요 없는 관사", "셀 수 없는 명사 앞에는 a/an을 쓰지 않습니다. 일반적으로 말할 때는 the도 쓰지 않습니다.", `${q(g)}를 빼세요.`);
    if (g !== "the" && /s$/.test(next)) return issue("필요 없는 관사", "a/an은 ‘하나’라는 뜻이라 복수명사와 함께 쓸 수 없습니다.", `${q(g)}를 빼세요.`);
    if (L.POSSESSIVE.has(next) || L.POSSESSIVE.has(prev)) return issue("필요 없는 관사", "소유격과 관사는 같은 자리에 들어가므로 하나만 씁니다.", `${q(g)}를 빼세요.`);
    return issue("필요 없는 관사", g === "the" ? "특정한 것이 아니라 일반적인 대상이거나 고유한 이름일 때는 the를 쓰지 않습니다." : "이 명사나 형용사 앞에는 a/an이 들어가지 않습니다. a/an 뒤에는 셀 수 있는 단수명사가 있어야 합니다.", `${q(g)}를 빼세요.`);
  }
  if (g === "to" && toIng(c, op)) {
    const v = L.verbReadings(prev)[0]?.base ?? "";
    const ing = c.right[op.a].show;
    if (["remember", "forget", "regret", "stop", "try"].includes(v)) return issue("to부정사와 -ing", `${q(v)} 뒤에는 둘 다 올 수 있지만 뜻이 다릅니다. ${{ remember: "remember to = 앞으로 할 일을 기억하다, remember -ing = 이미 한 일을 기억하다.", forget: "forget to = 할 일을 잊다, forget -ing = 했던 일을 잊다.", regret: "regret to = 유감스럽지만 ~하다, regret -ing = 한 일을 후회하다.", stop: "stop to = ~하려고 멈추다, stop -ing = ~하던 것을 그만두다.", try: "try to = ~하려고 애쓰다, try -ing = 시험 삼아 ~해 보다." }[v as "try"]}`, `여기서는 ${q(`${prev} ${ing}`)}입니다.`);
    return issue("to부정사와 -ing", `${prev ? `${q(prev)} 뒤에 동작을 쓸 때는` : "이 자리에는"} to부정사가 아니라 -ing를 씁니다.`, `${q(`${prev} ${ing}`.trim())}를 한 덩어리로 외우세요.`);
  }
  if (g === "to" && (L.VERBS.has(next) || next === "be")) return issue("필요 없는 to", L.MODALS.has(prev) ? `조동사 ${q(prev)} 뒤에는 to 없이 동사원형이 바로 옵니다.` : `${prev ? `${q(prev)} 뒤의 ` : ""}이 자리에는 to부정사를 쓰지 않습니다.`, "to를 빼세요.");
  if (g === "before" && rightHas("ago")) return issue("ago와 before", "지금을 기준으로 ‘~ 전’은 기간 뒤에 ago를 씁니다. 한국어 ‘전’을 before로 옮겨 앞에 두지 않습니다.", `${q(c.right.slice(Math.max(0, c.right.findIndex((t) => t.w === "ago") - 2), c.right.findIndex((t) => t.w === "ago") + 1).map((t) => t.show).join(" "))} 순서로 쓰세요.`);
  if (L.PREPS.has(g)) {
    const v = L.verbReadings(prev).find((x) => L.TRANSITIVE_TRAPS[x.base]);
    if (v) return issue("필요 없는 전치사", `${q(v.base)}는 ‘${L.TRANSITIVE_TRAPS[v.base]}’라는 뜻이 이미 들어 있어 전치사 없이 목적어를 바로 받습니다. 한국어 조사를 전치사로 옮기지 않아야 합니다.`, `${q(g)}를 빼고 ${q(`${prev} ${at(gs, op.g + 1)}`)}로 쓰세요.`);
    if (["last", "next", "this", "every", "tomorrow", "yesterday", "today", "tonight"].includes(next)) return issue("필요 없는 전치사", `${q(next)}로 시작하는 때 표현 앞에는 in, on, at을 쓰지 않습니다.`, `${q(g)}를 빼세요.`);
    if (["home", "here", "there", "abroad", "downtown", "upstairs", "downstairs", "overseas"].includes(next)) return issue("필요 없는 전치사", `${q(next)}에 이미 ‘~로, ~에’의 뜻이 들어 있습니다.`, `${q(g)}를 빼세요.`);
    return issue("필요 없는 전치사", "이 자리에는 전치사가 들어가지 않습니다. 한국어 조사를 그대로 옮기면 생기기 쉬운 실수입니다.", `${q(g)}를 빼고 ${q(around(c.right, op.a, 1, 2))}로 쓰세요.`);
  }
  if (g in L.PRONOUN_ROOT && !L.POSSESSIVE.has(g)) {
    if (rightHas("that", "which", "who", "whom", "where") || gs.some((t) => ["which", "that", "who", "whom"].includes(t.w))) return issue("겹친 대명사", "관계대명사절에서는 앞의 명사가 이미 주어나 목적어 역할을 하므로 대명사를 또 쓰면 겹칩니다.", `${q(g)}를 빼세요.`);
    return issue("필요 없는 대명사", "같은 대상을 두 번 가리켰거나, 목적어가 필요 없는 자리입니다.", `${q(g)}를 빼세요.`);
  }
  if ((g === "so" && rightHas("because", "since", "as")) || (g === "but" && rightHas("although", "though", "despite", "while")) || (g === "because" && rightHas("so")) || ((g === "although" || g === "though") && rightHas("but"))) return issue("연결어 겹침", "영어에서는 두 문장을 연결어 하나로만 잇습니다. ‘~ 때문에 그래서’, ‘비록 ~지만 그러나’처럼 둘을 함께 쓰지 않습니다.", `${q(g)}를 빼세요.`);
  if (g === "more" || g === "most") return issue("비교 표현 겹침", "-er이나 better, worse에 이미 비교의 뜻이 있어 more/most를 함께 쓰지 않습니다.", `${q(g)}를 빼세요.`);
  if (g === "will" || g === "would") return issue("필요 없는 will/would", rightHas("if", "when", "until", "unless", "before", "after", "once", "time") ? "if, when, until, before 같은 접속사 뒤에서는 미래의 일도 현재시제로, 가정의 일은 과거시제로 나타냅니다." : `이 문장에는 ${q(g)}가 필요 없습니다.`, `${q(g)}를 빼고 동사 형태를 다시 확인하세요: ${q(around(c.right, op.a, 1, 2))}.`);
  if (L.MODALS.has(g) && c.ops.some((o) => o.type === "swap" && c.right[o.a].w === g)) return issue("조동사 의문문", `조동사 ${q(g)}가 스스로 주어 앞으로 나가 의문문을 만듭니다.`, `${q(chunk(c.right, 0, 3))} 순서로 쓰세요.`);
  if (g === "have" && L.MODALS.has(prev) && rightHas("if") && rightHas("had")) return issue("if절의 had + p.p.", `if절에는 would have를 쓰지 않습니다. 과거에 일어나지 않은 일을 가정하는 if절은 had + 과거분사이고, would have는 결과를 말하는 절에만 씁니다.`, `if + 주어 + had + 과거분사로 쓰세요: ${q(chunk(c.right, c.right.findIndex((t) => t.w === "had") - 1, c.right.findIndex((t) => t.w === "had") + 2))}.`, 1);
  if (L.HAVE.has(g) || L.MODALS.has(g)) return issue("필요 없는 조동사", `${q(g)}를 넣으면 시제나 뜻이 달라집니다.`, `${q(g)}를 빼고 ${q(around(c.right, op.a, 1, 2))}로 쓰세요.`);
  if (g === "very" || g === "much") return issue("강조 표현", "very는 비교급이나, 이미 ‘매우’의 뜻이 들어 있는 강한 형용사(furious, freezing 등)와 함께 쓰지 않습니다.", `${q(g)}를 빼거나 비교급 앞에서는 much로 바꾸세요.`);
  if (L.CONJ.has(g) || L.RELATIVE.has(g)) return issue("필요 없는 연결어", `이 자리에서는 ${q(g)}로 이을 필요가 없습니다.`, `${q(g)}를 빼세요.`);
  return issue("정답에 없는 단어", `정답 문장에는 ${q(g)}가 없습니다. 뜻이 겹치거나 주어진 내용에 없는 말일 수 있습니다.`, `${q(g)}를 빼고 다시 읽어 보세요.`, 4);
}

function moved(c: Context, ops: Op[]): Issue {
  const ts = c.right;
  const ms = ops.map((o) => ts[o.a].w);
  const has = (s: Set<string>) => ms.find((w) => s.has(w));
  const issue = (why: string, fix: string): Issue => ({ title: "어순", why, fix, rank: 1 });
  const first = ops.reduce((x, y) => (y.a < x.a ? y : x));
  const spot = q(around(ts, first.a, 1, 3));
  if (c.listening) return issue("들은 단어는 맞지만 순서가 바뀌었습니다.", `${spot} 순서로 다시 들어 보세요.`);
  const teller = ts.find((t) => /^(explain|describe|suggest|introduce|recommend|mention)/.test(t.w));
  if (teller && has(L.OBJECT)) return issue(`${q(teller.w)} 뒤에는 사람이 바로 오지 않습니다. 설명하는 내용이 먼저 오고, 듣는 사람은 to와 함께 뒤에 놓습니다.`, `${spot} 순서로 쓰세요: ${teller.w} + 내용 + to + 사람.`);
  const question = aux(at(ts, 0)) || L.WH.has(at(ts, 0));
  const helper = ops.find((o) => aux(ts[o.a].w) || L.SUBJECT.has(ts[o.a].w));
  if (question && helper && helper.a <= 3) return issue("의문문에서는 조동사나 be동사가 주어 앞으로 나옵니다. 평서문 순서를 그대로 쓰고 물음표만 붙이면 안 됩니다.", `(의문사) + 조동사/be동사 + 주어 + 동사 순서로 쓰세요: ${q(chunk(ts, 0, 4))}.`);
  if (helper && ts.slice(1, helper.a).some((t) => L.WH.has(t.w) || t.w === "if" || t.w === "whether")) return issue("문장 속에 들어간 간접의문문은 의문문 순서가 아니라 평서문 순서(주어 + 동사)로 씁니다.", `${spot} 순서로 쓰세요.`);
  if (/^(not|never|rarely|seldom|hardly|little|only|no)$/.test(at(ts, 0)) && ops.some((o) => o.a <= 4)) return issue("부정의 뜻을 가진 말이 문장 맨 앞에 오면, 의문문처럼 조동사나 be동사가 주어 앞으로 나옵니다(도치).", `${q(chunk(ts, 0, 5))} 순서로 쓰세요.`);
  const f = has(L.FREQ) ?? ops.flatMap((o) => [ts[o.a - 1]?.w, ts[o.a + 1]?.w]).find((w) => w && L.FREQ.has(w));
  if (f) return issue(`${q(f)} 같은 부사는 일반동사 앞, be동사와 조동사 뒤에 옵니다.`, `${q(chunk(ts, ts.findIndex((t) => t.w === f) - 1, ts.findIndex((t) => t.w === f) + 2))} 순서로 쓰세요.`);
  if (ms.includes("enough")) return issue("enough는 형용사와 부사 뒤, 명사 앞에 옵니다.", `${spot} 순서로 쓰세요: good enough / enough time.`);
  if (ms.includes("not")) return issue("not은 첫 번째 조동사나 be동사 바로 뒤에 옵니다. to부정사와 -ing를 부정할 때는 그 바로 앞에 옵니다.", `${spot} 순서로 쓰세요.`);
  if (has(L.OBJECT) || (has(new Set(["up", "off", "on", "out", "back", "down", "away"])) && ts.some((t) => L.OBJECT.has(t.w)))) return issue("목적어가 대명사일 때는 구동사 사이에 넣고(pick it up), 동사 바로 뒤에 둡니다.", `${spot} 순서로 쓰세요.`);
  if (ms.some((w) => DEGREE.has(w))) return issue("very, so, too처럼 정도를 나타내는 말은 꾸밀 형용사나 부사 바로 앞에 옵니다.", `${spot} 순서로 쓰세요.`);
  if (ms.some((w) => TIME_PLACE.has(w) || L.DAYS.has(w))) return issue("장소와 시간을 나타내는 말은 보통 목적어 뒤, 문장 끝에 옵니다(장소 → 시간). 동사와 목적어 사이에는 넣지 않습니다.", `${spot} 순서로 쓰세요.`);
  return issue("단어는 모두 맞지만 순서가 다릅니다. 한국어는 조사가 역할을 알려 주지만, 영어는 자리가 역할을 정합니다.", `기본 순서는 주어 + 동사 + 목적어 + 장소 + 시간이고, 꾸미는 말은 명사 앞에 둡니다. 여기서는 ${spot} 순서입니다.`);
}
const DEGREE = new Set("very so too quite rather extremely absolutely".split(" "));
const TIME_PLACE = new Set("yesterday today tomorrow now then here there tonight week month year morning evening afternoon home".split(" "));

/** "enjoy to swim": the extra "to" and the wrong form are one mistake. */
function toIng(c: Context, op: Op): boolean {
  const k = c.ops.indexOf(op) + 1;
  const n = c.ops[k];
  return n?.type === "swap" && /ing$/.test(c.right[n.a].w) && !!L.sharedVerb(c.given[n.g].w, c.right[n.a].w);
}

/** Second halves of mistakes that the first half already explains. */
function covered(c: Context, op: Op): boolean {
  if (op.type === "missing" && c.right[op.a].w === "ago" && c.given.some((t) => t.w === "before")) return true;
  if (op.type === "extra" && c.given[op.g].w === "been" && L.HAVE.has(at(c.given, op.g - 1)) && !c.right.some((t) => L.HAVE.has(t.w))) return true;
  if (op.type === "extra" && L.BE.has(c.given[op.g].w)) return c.ops.some((o) => o.type === "swap" && L.DO.has(c.given[o.g].w) && c.right[o.a].w === c.given[op.g].w);
  if (op.type !== "swap") return false;
  const before = c.ops[c.ops.indexOf(op) - 1];
  if (!before) return false;
  if (before.type === "extra") return (c.given[before.g].w === "to" && toIng(c, before)) || (c.given[before.g].w === "been" && L.HAVE.has(at(c.given, before.g - 1)));
  if (before.type === "missing" && L.BE.has(c.right[before.a].w) && /ing$/.test(c.right[op.a].w)) return true;
  if (before.type === "missing" && L.HAVE.has(c.right[before.a].w)) {
    const v = L.sharedVerb(c.given[op.g].w, c.right[op.a].w);
    return !!v && v.given !== "misformed" && v.right.includes("pp");
  }
  return false;
}

const LOOKALIKE = [["it's", "its", "it is", "그것의"], ["they're", "their", "they are", "그들의"], ["you're", "your", "you are", "너의"], ["who's", "whose", "who is", "누구의"]];

/** Turn the word differences into at most a handful of named mistakes, most important first. */
export function explainOps(c: Context): Issue[] {
  const out: Issue[] = [];
  const skip = new Set<Op>();
  if (!c.listening) for (const [short, own, long, ko] of LOOKALIKE) {
    const hasShort = (ts: Token[]) => ts.findIndex((t, i) => t.w === long.split(" ")[0] && ts[i + 1]?.at === t.at && ts[i + 1].w === long.split(" ")[1]);
    const [gs, rs] = [hasShort(c.given), hasShort(c.right)];
    const [go, ro] = [c.given.findIndex((t) => t.w === own), c.right.findIndex((t) => t.w === own)];
    const toOwn = gs >= 0 && ro >= 0 && rs < 0;
    if (!toOwn && !(go >= 0 && rs >= 0 && gs < 0)) continue;
    out.push({ title: `${own}와 ${short}`, why: `${q(short)}는 ${long}의 줄임말이고, ${q(own)}는 ‘${ko}’라는 뜻의 소유격입니다. 소리가 같아 자주 헷갈립니다.`, fix: `여기서는 ${q(toOwn ? own : short)}입니다. ${long}로 풀어 읽어 말이 되면 ${short}, 아니면 ${own}입니다.`, rank: 1 });
    const words = new Set([own, ...long.split(" ")]);
    for (const o of c.ops) if (o.type !== "same" && (o.type === "missing" || words.has(c.given[o.g].w)) && (o.type === "extra" || words.has(c.right[o.a].w))) skip.add(o);
  }
  const movedOps = c.ops.filter((o) => o.type === "moved");
  if (movedOps.length) out.push(moved(c, movedOps));
  for (const o of c.ops) {
    if (skip.has(o) || covered(c, o)) continue;
    if (o.type === "swap") out.push(swap(c, o));
    else if (o.type === "missing") out.push(missing(c, o));
    else if (o.type === "extra") out.push(extra(c, o));
  }
  // The same kind of mistake is explained once.
  const seen = new Map<string, Issue>();
  for (const i of out) {
    const old = seen.get(i.title);
    if (!old) seen.set(i.title, { ...i });
    else if (old.fix !== i.fix && !old.fix.includes(i.fix)) old.fix += ` ${i.fix}`;
  }
  return [...seen.values()].sort((a, b) => a.rank - b.rank);
}
