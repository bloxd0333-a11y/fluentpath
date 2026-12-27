import { soundsSame } from "./lexicon";

/** Sound contrasts Korean speakers find hard, found by the letters where two words differ. */
const CONTRASTS: { a: RegExp; b: RegExp; title: string; tip: string }[] = [
  { a: /^r$/, b: /^l$/, title: "/r/과 /l/", tip: "/l/은 혀끝을 윗니 뒤에 붙이고, /r/은 혀를 어디에도 대지 않고 입술을 살짝 모읍니다. 한국어 ㄹ 하나로 들으면 구별되지 않습니다." },
  { a: /^b$/, b: /^v$/, title: "/b/와 /v/", tip: "/v/는 윗니를 아랫입술에 대고 떨림을 길게 내고, /b/는 두 입술을 붙였다가 터뜨립니다." },
  { a: /^p$/, b: /^(f|ph)$/, title: "/p/와 /f/", tip: "/f/는 윗니를 아랫입술에 대고 바람을 내보내고, /p/는 두 입술을 붙였다가 터뜨립니다." },
  { a: /^(s|ss|t|d|z)$/, b: /^th$/, title: "th 소리", tip: "th는 혀끝을 윗니와 아랫니 사이에 살짝 내밀고 냅니다. 혀가 안으로 들어가면 s, d, t로 들립니다." },
  { a: /^z$/, b: /^(j|g|s)$/, title: "/z/ 소리", tip: "/z/는 /s/와 입 모양이 같고 목을 울립니다. 한국어 ㅈ처럼 혀를 붙였다 떼지 않습니다." },
  { a: /^s$/, b: /^sh$/, title: "/s/와 /ʃ/", tip: "sh는 입술을 둥글게 내밀고, s는 입술을 옆으로 편 채 냅니다." },
  { a: /^i$/, b: /^(ee|ea|e|ie)$/, title: "짧은 /ɪ/와 긴 /iː/", tip: "ship의 /ɪ/는 힘을 빼고 짧게, sheep의 /iː/는 입을 옆으로 벌려 길게 냅니다. 길이뿐 아니라 입 모양도 다릅니다." },
  { a: /^a$/, b: /^(e|ea)$/, title: "/æ/와 /e/", tip: "bad의 /æ/는 턱을 더 많이 내리고, bed의 /e/는 조금만 벌립니다." },
  { a: /^u$/, b: /^a$/, title: "/ʌ/와 /æ/", tip: "cut의 /ʌ/는 입을 조금만 벌려 짧게, cat의 /æ/는 턱을 크게 내려 냅니다." },
  { a: /^(o|oa|ow)$/, b: /^(a|aw|au)$/, title: "/oʊ/와 /ɔː/", tip: "/oʊ/는 입술이 점점 오므라들고, /ɔː/는 입 모양을 그대로 유지합니다." },
  { a: /^u$/, b: /^oo$/, title: "/ʊ/와 /uː/", tip: "/ʊ/는 짧고 힘을 뺀 소리, /uː/는 입술을 모아 길게 내는 소리입니다." },
  { a: /^i$/, b: /^e$/, title: "/ɪ/와 /e/", tip: "/ɪ/는 입을 거의 벌리지 않고, /e/는 조금 더 벌립니다." },
];

/** The differing middle of two words, after removing the common start and end. */
function difference(a: string, b: string): [string, string] {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  let j = 0;
  while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
  return [a.slice(i, a.length - j), b.slice(i, b.length - j)];
}

function contrast(a: string, b: string) {
  const [x, y] = difference(a, b);
  return CONTRASTS.find((c) => (c.a.test(x) && c.b.test(y)) || (c.a.test(y) && c.b.test(x)));
}

/** For spelling, only consonants: unstressed vowels are spelt by habit, not by sound. */
export const soundTip = (a: string, b: string): string | null => {
  const c = contrast(a, b);
  return c && CONTRASTS.indexOf(c) < 6 ? c.tip : null;
};

const NUMBERS = /^(thir|four|fif|six|seven|eigh|nine)(teen|ty)$/;

/** Why one word was heard as another. */
export function heardNote(given: string, right: string): { title: string; why: string } | null {
  if (soundsSame(given, right)) return { title: "소리가 같은 단어", why: `‘${given}’와 ‘${right}’는 소리가 같습니다. 소리만으로는 구별할 수 없으니 문장의 뜻과 자리로 골라야 합니다.` };
  if (NUMBERS.test(given) && NUMBERS.test(right) && given.slice(0, 3) === right.slice(0, 3)) return { title: "-teen과 -ty", why: `-teen은 뒤를 길고 강하게(thirTEEN), -ty는 앞을 강하게 하고 뒤를 짧게(THIRty) 말합니다.` };
  if (right === given + "s" || right === given + "es") return { title: "끝소리 -s", why: `‘${right}’의 끝 -s를 놓쳤습니다. 문장 안에서는 다음 단어에 이어져 약하게 들립니다.` };
  if (given === right + "s" || given === right + "es") return { title: "끝소리 -s", why: `‘${right}’에는 끝 -s 소리가 없습니다. 다음 단어의 첫소리가 이어져 들렸을 수 있습니다.` };
  if (right === given + "ed" || right === given + "d" || (right.endsWith("ied") && right.slice(0, -3) + "y" === given)) return { title: "끝소리 -ed", why: `‘${right}’의 끝 -ed를 놓쳤습니다. -ed는 대개 /t/나 /d/ 한 소리로 짧게 나고, 다음 단어에 묻히기 쉽습니다.` };
  if (given === right + "ed" || given === right + "d") return { title: "끝소리 -ed", why: `‘${right}’에는 -ed가 없습니다. 때를 나타내는 다른 말도 함께 확인하세요.` };
  const c = contrast(given, right);
  if (c) return { title: c.title, why: `‘${right}’를 ‘${given}’로 들었습니다. ${c.tip}` };
  return null;
}

const vowels = /[aeiou]/;

/** What to work on for a word the speech recogniser did not hear as written. */
export function sayTip(right: string, heard?: string): string {
  if (heard) {
    const c = contrast(heard, right);
    if (c) return `‘${heard}’로 들렸습니다. ${c.tip}`;
    if (soundsSame(heard, right)) return `소리는 같은 ‘${heard}’로 인식되었습니다. 발음은 맞으니 걱정하지 않아도 됩니다.`;
    if (right.startsWith(heard) && right.length - heard.length <= 2) return `끝소리가 들리지 않아 ‘${heard}’로 인식되었습니다. 끝의 ${right.slice(heard.length)}까지 분명하게 내세요.`;
  }
  const lead = heard ? `‘${heard}’로 들렸습니다. ` : "";
  if (/^(a|an|the|of|to|for|and|in|on|at|is|are|was|were|do|does|have|has|can|as|than|that)$/.test(right)) return `${lead}원래 약하게 발음하는 단어입니다. 빼먹지 말고 앞뒤 단어에 짧게 붙여 말하세요.`;
  if (/th/.test(right)) return `${lead}th는 혀끝을 윗니와 아랫니 사이에 살짝 내밀고 바람을 내보내세요.`;
  if (/ed$/.test(right)) return `${lead}끝의 -ed를 빠뜨리지 마세요. t나 d로 끝나는 동사 뒤에서만 /ɪd/로 따로 읽고, 나머지는 /t/나 /d/ 한 소리입니다.`;
  if (/^[^aeiou]*r|[^aeiou]r[aeiou]/.test(right) && /l/.test(right)) return `${lead}r은 혀를 대지 않고, l은 혀끝을 윗니 뒤에 붙입니다. 둘을 천천히 나눠 말해 보세요.`;
  if (/^r|[bcdfgkpt]r/.test(right)) return `${lead}r은 입술을 살짝 모으고 혀를 어디에도 대지 않은 채 시작하세요.`;
  if (/f|ph/.test(right)) return `${lead}f는 윗니를 아랫입술에 가볍게 대고 바람을 내보내세요. ㅍ처럼 입술을 붙이지 않습니다.`;
  if (/v/.test(right)) return `${lead}v는 윗니를 아랫입술에 대고 목을 울리세요. ㅂ처럼 입술을 붙이지 않습니다.`;
  if (/z/.test(right)) return `${lead}z는 s 입 모양에서 목을 울리세요. ㅈ과 다릅니다.`;
  if (/[bcdfghjklmnpqrstvwxz]{2,}$/.test(right)) return `${lead}끝의 자음 사이에 ‘으’를 넣지 말고 한 번에 붙여 말하세요.`;
  if (/l/.test(right)) return `${lead}l을 낼 때 혀끝을 윗니 뒤에 분명히 붙이세요.`;
  if (!vowels.test(right.at(-1) ?? "a")) return `${lead}끝소리에 ‘으’나 ‘이’를 붙이지 말고 짧게 끊으세요.`;
  return `${lead}강세가 있는 모음을 길고 또렷하게 말해 보세요.`;
}
