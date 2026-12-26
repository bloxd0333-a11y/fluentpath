import { lessons, unitById } from "@/content/courses";
import { grammarById } from "@/content/grammar";
import { vocabById } from "@/content/vocabulary";
import { pronunciationById } from "@/content/pronunciation";
import { getLang, pick, tr } from "./i18n";

const SKILL_KO: Record<string, string> = { reading: "읽기", listening: "듣기", speaking: "말하기", writing: "쓰기" };

const LABELS: Record<string, string> = {
  "grammar:articles": "관사 a·an·the",
  "grammar:be-vs-verb": "be동사와 일반동사 구별",
  "grammar:3rd-person-s": "3인칭 단수 -s",
  "grammar:do-does": "do / does 부정문·의문문",
  "grammar:simple-vs-continuous": "현재시제 vs 현재진행형",
  "grammar:short-answers": "짧은 대답 (Yes, I am)",
  "grammar:wh-questions": "의문사 의문문",
  "grammar:frequency-adverbs": "빈도부사 위치",
  "grammar:time-prepositions": "시간 전치사 in / on / at",
  "grammar:did": "did 부정문·의문문",
  "grammar:subject-questions": "주어를 묻는 의문문 (Who took…?)",
  "pron:past-vowels": "과거형 모음 변화 발음",
  "pron:v-b": "/v/ · /b/ 발음",
  "pron:i-ee": "/ɪ/ · /iː/ 발음",
  "pron:plural-s": "복수형 -s 발음",
  "pron:ing": "-ing /ŋ/ 발음",
  "pron:word-stress": "단어 강세",
  "pron:teen-ty": "-teen / -ty 숫자",
  "pron:can-cant": "can / can't 구별",
  "grammar:can": "조동사 can",
  "pron:ordinal-th": "서수와 /θ/",
  "pron:schwa": "약모음 /ə/",
  "pron:w-sound": "/w/ 발음",
  "pron:question-intonation": "의문문 억양",
  "pron:weak-was-were": "was·were 약형",
  "pron:ed-endings": "-ed 발음",
  "pron:linking": "연음",
  "pron:gonna-wanna": "gonna·wanna",
  "pron:weak-than": "약형 than",
  "pron:superlative-stress": "최상급 강세",
  "pron:silent-letters": "묵음",
  "pron:have-to-hafta": "have to 발음",
  "pron:directions-stress": "길 안내 강세",
  "pron:past-continuous-rhythm": "과거진행형 리듬",
  "pron:job-word-stress": "직업 이름 강세",
  "pron:ae-vs-e": "/æ/와 /e/",
  "pron:polite-intonation": "공손한 억양",
  "pron:storytelling-rhythm": "이야기의 리듬",
  "pron:pp-contractions": "현재완료 축약형",
  "pron:ly-adverb-stress": "-ly 부사 강세",
  "pron:phrasal-verb-linking": "구동사 연음과 강세",
  "pron:if-clause-intonation": "조건문 억양",
  "pron:emphasis-stress": "강조 강세",
  "pron:will-contractions": "will 축약형",
  "pron:thought-groups": "긴 문장 끊어 읽기",
  "pron:participle-endings": "과거분사 어미",
  "pron:used-to-weak": "used to 발음",
  "pron:to-weak": "to 약형",
  "pron:deduction-stress": "추측 강세",
  "pron:reported-intonation": "전달 억양",
  "pron:id-contractions": "I'd 축약",
  "pron:been-weak": "been 약형",
  "pron:fall-rise-tone": "정중한 억양",
  "pron:dates-times-stress": "날짜·시간 강세",
  "pron:either-neither": "either / neither 발음",
  "pron:particle-stress": "구동사 강세",
  "pron:emotional-intonation": "감정 억양",
  "pron:contracted-had": "had 축약",
  "pron:would-have-weak": "would have 약형",
  "pron:formal-rhythm": "격식체 리듬",
  "pron:pausing-linkers": "연결어 끊어 읽기",
  "pron:will-have-contraction": "will have 축약",
  "pron:debate-contrastive-stress": "토론 대조 강세",
  "pron:reading-aloud-formally": "격식 낭독",
  "pron:phrasal-noun-stress": "구동사 명사 강세",
  "pron:long-conditional-rhythm": "긴 조건문 리듬",
  "pron:newsreader-intonation": "앵커 억양",
  "grammar:demonstratives": "this·that·these·those",
  "grammar:how-much-many": "How much / How many",
  "grammar:ing-spelling": "-ing 철자 규칙",
  "grammar:stative-verbs": "상태동사 (진행형 불가)",
  "grammar:been-gone": "been to vs gone to",
  "grammar:past-participle": "과거분사 형태",
  "grammar:since-for": "since vs for",
  "grammar:finished-time": "끝난 과거 시점과 시제",
  "pron:r-l": "/r/ · /l/ 발음",
  "pron:f-p": "/f/ · /p/ 발음",
  "pron:th": "th 발음",
  reading: "읽기 이해",
  listening: "듣기 이해",
  writing: "쓰기",
  speaking: "말하기",
};

export function tagLabel(tag: string): string {
  const [kind, id] = tag.split(":");
  if (kind === "course" && unitById[id]) return pick(unitById[id].titleKo, unitById[id].title);
  if (getLang() !== "ko") {
    if (kind === "grammar" && grammarById[id]) return grammarById[id].title;
    if (kind === "pron" && pronunciationById[id]) return `${tr("발음")}: ${pronunciationById[id].title}`;
    if (kind === "vocab" && vocabById[id]) return `${tr("단어")}: ${vocabById[id].word}`;
    if (!id && SKILL_KO[kind]) return tr(SKILL_KO[kind]);
  }
  if (LABELS[tag]) return LABELS[tag];
  if (kind === "grammar" && grammarById[id]) return grammarById[id].titleKo;
  if (kind === "vocab" && vocabById[id]) return `단어: ${vocabById[id].word}`;
  if (kind === "pron" && pronunciationById[id]) return pronunciationById[id].titleKo.split(" (")[0];
  return tag;
}

/** The lesson that teaches a tag, used for "targeted revision" recommendations. */
export function lessonForTag(tag: string): string | null {
  const [kind, id] = tag.split(":");
  if (kind === "grammar") {
    const direct = lessons.find((l) => l.grammarTopicId === id);
    if (direct) return direct.id;
  }
  if (kind === "vocab") {
    const l = lessons.find((x) => x.vocabIds?.includes(id));
    if (l) return l.id;
  }
  if (kind === "pron") {
    const l = lessons.find((x) => x.exercises.some((e) => e.tags.includes(tag)) && x.pronunciationId);
    if (l) return l.id;
    if (pronunciationById[id]) return lessons.find((x) => x.pronunciationId === id)?.id ?? null;
  }
  // Fall back to the teaching lesson (not exam) that uses this tag most.
  let best: { id: string; n: number } | null = null;
  for (const l of lessons) {
    if (l.kind === "exam") continue;
    const n = l.exercises.filter((e) => e.tags.includes(tag)).length;
    if (n && (!best || n > best.n)) best = { id: l.id, n };
  }
  return best?.id ?? null;
}

export function skillOfTag(tag: string): "grammar" | "vocabulary" | "pronunciation" | "reading" | "listening" | "writing" | "speaking" | null {
  if (tag.startsWith("grammar:")) return "grammar";
  if (tag.startsWith("vocab:")) return "vocabulary";
  if (tag.startsWith("pron:")) return "pronunciation";
  if (["reading", "listening", "writing", "speaking"].includes(tag)) return tag as "reading";
  return null;
}
