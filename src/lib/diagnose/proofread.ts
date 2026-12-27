import type { Mistake } from "./index";
import { INTRANSITIVE, VERBS, pastForms, ppForms, thirdPerson } from "./lexicon";

const base = [...VERBS].filter((v) => v !== "be" && !["cut", "put", "set", "let", "hit", "read", "cost", "hurt", "quit", "shut", "spread", "split", "burst", "bet", "cast"].includes(v));
const alt = (l: string[]) => l.join("|");
const BASE = alt(base);
/** Verbs that are not also common nouns, so "he go" is safe but "his work" is not. */
const PLAIN = alt(base.filter((v) => !["work", "rest", "love", "like", "help", "need", "study", "walk", "talk", "travel", "visit", "dance", "sleep", "drink", "cook", "look", "plan", "change", "play", "smile", "watch", "travel", "support", "work", "live", "open", "clean", "clear", "separate", "correct", "complete", "present", "last", "close", "slow", "tidy", "light", "lay", "lie", "own", "need", "test", "welcome", "thank", "become", "come", "overcome", "run", "water", "experience", "face", "change", "support", "answer", "question", "care", "exercise", "practice", "practise", "research", "control", "treat", "rent", "land", "name", "order", "point", "record", "result", "return", "review", "start", "stress", "surprise", "taste", "touch", "trust", "text", "wash", "wave", "waste", "photograph", "paint", "iron", "email", "phone", "park", "shop", "sound", "state", "stream", "respect", "request", "report", "repair", "reply", "produce", "present", "plant", "place", "permit", "measure", "matter", "mind", "limit", "lead", "laugh", "judge", "joke", "increase", "decrease", "impact", "hurry", "hope", "hate", "guess", "force", "focus", "fight", "fear", "fall", "escape", "end", "dream", "drive", "drop", "download", "design", "demand", "delay", "deal", "damage", "cover", "cost", "contact", "comment", "cause", "break", "blame", "balance", "attempt", "approach", "aim", "advance", "account", "smoke", "ski", "swim", "sail", "fish", "camp", "rain", "snow", "sign", "smell", "space", "time", "train", "upload", "update", "vote", "wish", "worry"].includes(v)));
const PAST = alt([...new Set(base.filter((v) => !pastForms(v).includes(v)).flatMap(pastForms))].filter((w) => !["found", "left", "felt", "lay", "saw"].includes(w)));

interface Rule {
  re: RegExp;
  title: string;
  why: string;
  fix: (m: RegExpMatchArray) => string;
}

/** Mistakes that can be recognised for certain in free writing, whatever the topic. */
const RULES: Rule[] = [
  { re: /\bI(?:'m| am) (go|live|like|want|think|have|work|study|play|know|need|believe|eat|get|watch) /i, title: "동사 겹침", why: "be동사와 일반동사를 나란히 쓰면 동사가 두 개가 됩니다.", fix: (m) => `‘I ${m[1].toLowerCase()}’ 또는 진행 중인 일이면 -ing형으로 쓰세요.` },
  { re: /\bvery (like|love|want|enjoy|hate)\b/i, title: "동사 강조", why: "very는 동사를 꾸밀 수 없습니다.", fix: (m) => `‘really ${m[1]}’로 쓰세요.` },
  { re: /\b(explain|suggest|recommend|introduce|describe) (me|him|us|them) (?=(a|an|the|my|your|his|her|our|their|that|this|how|what|why|some)\b)/i, title: "듣는 사람의 자리", why: "이 동사는 사람을 바로 받지 않습니다.", fix: (m) => `‘${m[1]} + 내용 + to ${m[2]}’ 순서로 쓰세요.` },
  { re: /\bdespite of\b/i, title: "despite", why: "despite에는 of가 붙지 않습니다.", fix: () => "despite + 명사 또는 in spite of + 명사로 쓰세요." },
  { re: /\b(yesterday|last (?:week|night|month|year)),? (I|we|they|he|she) (go|eat|see|meet|buy|make|take|have|do|come|get|visit|watch|play)\b/i, title: "과거시제", why: "끝난 과거의 때를 나타내는 말이 있으면 동사도 과거형으로 씁니다.", fix: (m) => `‘${m[2]} ${pastForms(m[3].toLowerCase())[0]}’로 쓰세요.` },
  { re: /\b(am|are|is|was|were) interesting in\b/i, title: "-ed와 -ing 형용사", why: "내가 느끼는 흥미는 interested, 흥미를 주는 대상은 interesting입니다.", fix: () => "be interested in으로 쓰세요." },
  { re: /\b(good|bad|interested) (at|in) (go|play|sing|cook|dance|speak|draw|swim|make|learn|write|read)\b/i, title: "전치사 뒤 -ing", why: "전치사 뒤에 동사가 오면 -ing형으로 씁니다.", fix: (m) => `${m[3]}를 -ing형으로 바꾸세요.` },
  { re: /\bdepends? (of|to|in|from)\b/i, title: "depend on", why: "depend는 전치사 on과 함께 씁니다.", fix: () => "depend on으로 쓰세요." },
  { re: /\bI(?: am|'m) (agree|disagree)\b/i, title: "I agree", why: "agree는 형용사가 아니라 동사라서 be동사와 함께 쓰지 않습니다.", fix: (m) => `I ${m[1].toLowerCase()}로 쓰세요.` },
  { re: /\b(can|could|will|would|should|must|may|might)( not|n't)? to (\w+)/i, title: "조동사 뒤 to", why: "조동사 뒤에는 to 없이 동사원형이 바로 옵니다.", fix: (m) => `${m[1]}${m[2] ?? ""} ${m[3]}로 쓰세요.` },
  { re: new RegExp(`\\b(can|could|will|would|should|must|may|might)( not|n't)? (${alt(base.map(thirdPerson))}|${PAST})\\b(?! of)`, "i"), title: "조동사 뒤 동사 형태", why: "조동사 뒤에는 -s나 과거형이 아니라 동사원형이 옵니다.", fix: (m) => `‘${m[1]}${m[2] ?? ""} ${baseOf(m[3])}’로 쓰세요.` },
  { re: new RegExp(`\\b(don't|doesn't|didn't) (${alt(base.map(thirdPerson))}|${PAST})\\b`, "i"), title: "부정문의 동사 형태", why: "don't, doesn't, didn't에 시제와 인칭이 이미 들어 있으므로 뒤에는 동사원형이 옵니다.", fix: (m) => `‘${m[1]} ${baseOf(m[2])}’로 쓰세요.` },
  { re: new RegExp(`(?:^|[.!?,] |\\b(?:and|but|because|so|when|if) )(he|she|it) (${PLAIN})\\b`, "i"), title: "3인칭 단수 -s", why: "현재시제에서 주어가 he, she, it이면 동사에 -s를 붙입니다.", fix: (m) => `지금의 일이라면 ‘${m[1]} ${thirdPerson(m[2].toLowerCase())}’, 과거의 일이라면 ‘${m[1]} ${pastForms(m[2].toLowerCase())[0]}’로 쓰세요.` },
  { re: /\b(he|she|it) (don't|have|are|do not)\b(?<!(if|wish|though|did|does|could|should|would|will|may|might|can|must|let|make|made|help) (he|she|it) \w+)/i, title: "주어와 동사의 일치", why: "he, she, it 뒤에는 doesn't, has, is를 씁니다.", fix: (m) => `‘${m[1]} ${{ "don't": "doesn't", "do not": "does not", have: "has", are: "is" }[m[2].toLowerCase()]}’로 고치세요.` },
  { re: /\b(I|you|we|they) (doesn't|has|does not|is)\b/, title: "주어와 동사의 일치", why: "I, you, we, they 뒤에는 don't, have를 쓰고, be동사는 I am, you/we/they are입니다.", fix: (m) => `‘${m[1]} ${m[2] === "is" ? (m[1] === "I" ? "am" : "are") : m[2] === "has" ? "have" : m[2] === "doesn't" ? "don't" : "do not"}’로 고치세요.` },
  { re: /\bpeople (is|was|has|does|doesn't)\b/i, title: "people은 복수", why: "people은 -s가 없어도 ‘여러 사람’을 뜻하는 복수명사입니다.", fix: (m) => `people ${{ is: "are", was: "were", has: "have", does: "do", "doesn't": "don't" }[m[1].toLowerCase()]}로 쓰세요.` },
  { re: /\b(informations|advices|furnitures|homeworks|equipments|luggages|knowledges|traffics|softwares)\b/i, title: "셀 수 없는 명사", why: "이 명사는 셀 수 없어서 -s를 붙이지 않습니다.", fix: (m) => `${m[1].slice(0, -1)}로 쓰세요.` },
  { re: /\b(an?) (information|advice|furniture|homework|luggage|equipment|news)\b(?! (desk|center|centre|session|sheet|booth|column|shop|store|assignment|report|article|website|site|app|channel|presenter|anchor|rack|agency|system|board|store|company|maker|factory|designer|warehouse|retailer))/i, title: "셀 수 없는 명사", why: "셀 수 없는 명사 앞에는 a/an을 쓰지 않습니다.", fix: (m) => `‘some ${m[2]}’ 또는 ‘a piece of ${m[2]}’로 쓰세요.` },
  { re: /\b(discuss|discussed|discussing) about\b/i, title: "discuss", why: "discuss에는 ‘~에 대해’의 뜻이 이미 들어 있어 about이 필요 없습니다.", fix: (m) => `about을 빼고 ${m[1]} + 주제로 쓰세요.` },
  { re: /\b(marry|married) with\b/i, title: "marry", why: "marry는 ‘~와’의 뜻을 포함하므로 with를 쓰지 않습니다.", fix: () => "marry someone 또는 be married to someone으로 쓰세요." },
  { re: /\b(go|goes|went|going|come|came|get|got) to (home|there|abroad)\b(?! (page|office|town|village|screen))/i, title: "필요 없는 to", why: "home, there, here, abroad에는 ‘~로’의 뜻이 이미 들어 있습니다.", fix: (m) => `${m[1]} ${m[2]}로 쓰세요.` },
  { re: /\blisten (?!to\b|for\b|in\b|carefully\b|closely\b|and\b|again\b|when\b|before\b|if\b|more\b|out\b|well\b|first\b|actively\b|without\b|up\b|as\b|while\b|harder\b|properly\b|politely\b|patiently\b|attentively\b|quietly\b|or\b|but\b|then\b|at\b|twice\b|once\b|while\b)(\w+)/i, title: "listen to", why: "listen은 듣는 대상을 바로 받지 못하고 to가 필요합니다.", fix: (m) => `listen to ${m[1]}로 쓰세요.` },
  { re: new RegExp(`\\b(enjoy|enjoys|enjoyed|finish|finished|avoid|avoided) to (${BASE})\\b`, "i"), title: "enjoy + -ing", why: "enjoy, finish, avoid 뒤에는 to부정사가 아니라 -ing를 씁니다.", fix: (m) => `${m[1]} 뒤의 to ${m[2]}를 -ing형으로 바꾸세요.` },
  { re: new RegExp(`\\b(want|wants|hope|hopes|decided|need|needs) (${PLAIN})\\b`, "i"), title: "to부정사", why: "want, hope, decide, need 뒤에 동작을 쓸 때는 to가 필요합니다.", fix: (m) => `${m[1]} to ${m[2]}로 쓰세요.` },
  { re: /\bmore (better|worse|easier|bigger|smaller|cheaper|faster|older|younger|taller|higher|lower|happier|busier|stronger|longer|shorter)\b/i, title: "비교급 겹침", why: "이미 비교급인 단어 앞에는 more를 붙이지 않습니다.", fix: (m) => `more를 빼고 ${m[1]}만 쓰세요. 강조하려면 much ${m[1]}입니다.` },
  { re: new RegExp(`\\b(was|were|is|are|has been|have been) (${alt([...INTRANSITIVE].filter((v) => ["happen", "occur", "appear", "disappear", "exist", "arrive"].includes(v)).flatMap(ppForms))})\\b`, "i"), title: "수동태로 쓸 수 없는 동사", why: "happen, occur, appear, exist 같은 동사는 목적어가 없어 수동태로 쓰지 않습니다.", fix: (m) => `be동사를 빼고 ${m[2]}만 쓰세요.` },
  { re: /(?<!-)\b(one|a|an|each|every) (people|men|women|years|days|friends|things|hours|books|students)\b(?! (of|who))/i, title: "단수와 복수", why: "one, a, each, every 뒤에는 단수명사가 옵니다.", fix: (m) => `${m[2]}를 단수형으로 바꾸거나 ${m[1]}를 빼세요.` },
  { re: /\b(two|three|four|five|six|seven|eight|nine|ten|many|several) (friend|book|year|day|week|month|hour|minute|student|child|person|thing|time|brother|sister|country|language)\b(?!-|'|s| (old|table|zone|limit|period|trip|holiday|course|plan|contract|room|store|shop|size))/i, title: "복수형", why: "둘 이상을 셀 때는 명사를 복수형으로 씁니다.", fix: (m) => `‘${m[1]} ${{ child: "children", person: "people", country: "countries" }[m[2].toLowerCase()] ?? `${m[2]}s`}’로 쓰세요.` },
  { re: /\b[Aa]lthough\b[^.!?]*, but\b/, title: "연결어 겹침", why: "although와 but은 같은 역할을 하므로 한 문장에 하나만 씁니다.", fix: () => "but을 빼거나 although를 빼세요." },
  { re: /\b[Bb]ecause (?!of\b)[^.!?]*, so\b(?! (that|much|many|far|as))/, title: "연결어 겹침", why: "because와 so는 한 문장에 하나만 씁니다.", fix: () => "so를 빼거나 because를 빼세요." },
  { re: /(^|[^\w'])i( |'m|'ve|'ll|'d)/, title: "대문자 I", why: "‘나’를 뜻하는 I는 문장 어디에서나 대문자로 씁니다.", fix: () => "i를 I로 고치세요." },
];

function baseOf(w: string): string {
  const l = w.toLowerCase();
  return base.find((b) => thirdPerson(b) === l || pastForms(b).includes(l)) ?? l;
}

/** Certain mistakes in a free answer, each with its fix. An empty list does not mean the text is perfect. */
export function proofread(text: string): Mistake[] {
  const t = text.replace(/[’‘]/g, "'").replace(/\s+/g, " ");
  const out: Mistake[] = [];
  for (const r of RULES) {
    const m = t.match(r.re);
    if (m && !out.some((x) => x.title === r.title)) out.push({ title: r.title, why: `‘${m[0].replace(/^[.!?,\s]+/, "").trim()}’: ${r.why}`, fix: r.fix(m) });
  }
  return out;
}
