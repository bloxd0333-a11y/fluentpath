import type { Diagnosis, Mistake } from "./index";

const PAST = /[았었했였갔왔됐샀봤탔썼졌랐났켰쳤폈]/;
const FUTURE = /(ㄹ|할|갈|올|될|볼|먹을|일) ?(거|것|예정)|겠|려고|을게|할게/;
const NEGATIVE = /(^|\s)(안|못)\s|않|없|아니|지 ?마|못하/;
const QUESTION = /[?]|까\s*$|나요|니\s*$/;

const stems = (s: string) => s.replace(/[.,!?~"'“”‘’…·()]/g, " ").split(/\s+/).filter(Boolean).map((w) => (w.length > 2 ? w.slice(0, 2) : w.slice(0, Math.max(1, w.length - (/[은는이가을를에의도로와과]$/.test(w) ? 1 : 0)))));

/** English to Korean: check the parts of the meaning that translations most often lose. */
export function diagnoseKorean(input: string, answers: string[]): Diagnosis {
  if (!/[\uac00-\ud7a3]/.test(input)) return { mistakes: [{ title: "한국어로 쓰기", why: "이 문제는 영어 문장의 뜻을 한국어로 옮기는 문제입니다.", fix: "문장의 뜻을 자연스러운 한국어로 써 보세요." }] };
  const given = new Set(stems(input));
  const score = (a: string) => stems(a).filter((w) => given.has(w)).length / Math.max(1, stems(a).length);
  const best = answers.reduce((x, y) => (score(y) > score(x) ? y : x));
  const mistakes: Mistake[] = [];
  if (NEGATIVE.test(best) !== NEGATIVE.test(input)) mistakes.push({ title: "긍정과 부정", why: NEGATIVE.test(best) ? "원문은 부정문인데 부정의 뜻이 빠졌습니다." : "원문은 긍정문인데 부정으로 옮겼습니다.", fix: "not, never, no, hardly가 있는지 먼저 확인하고 옮기세요." });
  if (PAST.test(best) !== PAST.test(input)) mistakes.push({ title: "시제", why: PAST.test(best) ? "원문은 이미 일어난 일인데 과거로 옮기지 않았습니다." : "원문은 과거의 일이 아닌데 과거로 옮겼습니다.", fix: "동사의 형태(-ed, 불규칙 과거, have + p.p., will)를 먼저 보고 ‘했다 / 한다 / 할 것이다’ 중에서 고르세요." });
  else if (FUTURE.test(best) && !FUTURE.test(input)) mistakes.push({ title: "시제", why: "원문은 앞으로의 일인데 미래의 뜻이 빠졌습니다.", fix: "will이나 be going to는 ‘~할 것이다, ~하겠다’로 옮기세요." });
  if (QUESTION.test(best) !== QUESTION.test(input)) mistakes.push({ title: "문장의 종류", why: QUESTION.test(best) ? "원문은 묻는 문장입니다." : "원문은 묻는 문장이 아닙니다.", fix: "문장이 조동사나 의문사로 시작하고 물음표로 끝나는지 확인하세요." });
  const lost = best.replace(/[.,!?]/g, "").split(/\s+/).filter((w) => !given.has(stems(w)[0]));
  if (lost.length) mistakes.push({ title: "빠졌거나 다르게 옮긴 부분", why: `정답 예시에 있는 ‘${lost.slice(0, 4).join(" / ")}’에 해당하는 뜻이 답에서 보이지 않습니다.`, fix: "영어 문장을 의미 단위로 끊어, 단위마다 한국어로 옮겼는지 하나씩 짚어 보세요. 같은 뜻의 다른 말로 썼다면 맞는 번역일 수 있습니다." });
  if (!mistakes.length) mistakes.push({ title: "표현의 차이", why: "뜻은 가깝지만 정답 예시와 표현이 다릅니다.", fix: "정답 예시와 비교해 뜻이 달라진 곳이 있는지 확인하세요." });
  return { mistakes, open: true };
}
