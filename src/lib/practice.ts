import type { Exercise, Lesson, VocabEntry } from "@/content/types";
import { lessonById, lessons, unitById } from "@/content/courses";
import { vocabById, vocabulary } from "@/content/vocabulary";
import { dueItems } from "./srs";
import { weakestTags, type ProgressState } from "./progress";
import { tr } from "./i18n";

const exerciseById: Record<string, Exercise> = Object.fromEntries(lessons.flatMap((l) => l.exercises.map((e) => [e.id, e])));
const lessonOfExercise: Record<string, string> = Object.fromEntries(lessons.flatMap((l) => l.exercises.map((e) => [e.id, l.id])));

export const getExercise = (id: string) => exerciseById[id];
export const getLessonOfExercise = (id: string) => lessonOfExercise[id];

function h(s: string) {
  let x = 0;
  for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0;
  return x;
}

/** Build a review exercise from a vocabulary entry (meaning check or in-sentence gap). */
export function vocabExercise(v: VocabEntry, salt = ""): Exercise {
  const fb = {
    explain: `${v.word} ${v.ipa}: ${v.ko}. ${v.usage}`,
    rule: v.collocations.slice(0, 3).join(" · ") || v.pos,
    tip: v.mistake ?? "예문을 소리 내어 읽으며 문장 속에서 단어를 익히세요.",
    extra: v.examples[v.examples.length - 1],
  };
  const sentence = v.examples.find((e) => new RegExp(`\\b${v.word.split(" ")[0]}\\w*`, "i").test(e.en));
  const useFill = sentence && h(v.id + salt) % 2 === 0;
  if (useFill && sentence) {
    const re = new RegExp(`\\b(${v.word.replace(/ /g, "\\s+")}\\w*)`, "i");
    const m = sentence.en.match(re);
    if (m) {
      return {
        id: `vocab-${v.id}-fill`, type: "fill", tags: [`vocab:${v.id}`], feedback: fb,
        sentence: sentence.en.replace(m[1], "___"), hint: `${v.ko} (${sentence.ko})`, answers: [m[1]],
      };
    }
  }
  const others = vocabulary.filter((o) => o.id !== v.id && o.level === v.level).sort((a, b) => h(a.id + v.id) - h(b.id + v.id)).slice(0, 3);
  const opts = [v, ...others].sort((a, b) => h(a.id + salt) - h(b.id + salt));
  return {
    id: `vocab-${v.id}-mcq`, type: "mcq", tags: [`vocab:${v.id}`], feedback: fb,
    prompt: v.level === "A0" ? v.word : `What does “${v.word}” mean?`, promptKo: tr("알맞은 뜻을 고르세요."),
    options: opts.map((o) => ({ text: o.ko, why: o.id === v.id ? tr("정답입니다.") : tr("이것은 '{word}'의 뜻입니다.", { word: o.word }) })),
    answer: opts.findIndex((o) => o.id === v.id),
  };
}

export type PracticeKind = "review" | "weak" | "mistakes" | "vocab" | "free";

export interface PracticeItem {
  ex: Exercise;
  /** SRS key for vocab items; exercises use recordAnswer. */
  vocabKey?: string;
  lessonId: string | null;
}

const MAX = 12;

/** Exercises from lessons the learner has opened (attempted or passed). */
function seenExercises(s: ProgressState): Exercise[] {
  return lessons.filter((l) => s.lessons[l.id]).flatMap((l) => l.exercises);
}

export function buildPractice(kind: PracticeKind, s: ProgressState, now = Date.now()): PracticeItem[] {
  if (kind === "review") {
    return dueItems(s.srs, now)
      .slice(0, 15)
      .map((i): PracticeItem | null => {
        const [type, id] = [i.key.slice(0, i.key.indexOf(":")), i.key.slice(i.key.indexOf(":") + 1)];
        if (type === "vocab" && vocabById[id]) return { ex: vocabExercise(vocabById[id], String(i.reviews)), vocabKey: i.key, lessonId: null };
        if (type === "ex" && exerciseById[id]) return { ex: exerciseById[id], lessonId: lessonOfExercise[id] };
        return null;
      })
      .filter((x): x is PracticeItem => !!x);
  }
  if (kind === "weak") {
    const tags = weakestTags(s, 4).map((t) => t.tag);
    const pool = seenExercises(s).filter((e) => e.tags.some((t) => tags.includes(t)));
    return pool.sort((a, b) => (s.missed[b.id] ?? 0) - (s.missed[a.id] ?? 0)).slice(0, MAX).map((ex) => ({ ex, lessonId: lessonOfExercise[ex.id] }));
  }
  if (kind === "mistakes") {
    return Object.entries(s.missed)
      .sort((a, b) => b[1] - a[1])
      .map(([id]) => exerciseById[id])
      .filter(Boolean)
      .slice(0, MAX)
      .map((ex) => ({ ex, lessonId: lessonOfExercise[ex.id] }));
  }
  if (kind === "vocab") {
    return [...s.notebook]
      .sort((a, b) => (s.srs[`vocab:${a}`]?.due ?? 0) - (s.srs[`vocab:${b}`]?.due ?? 0))
      .slice(0, MAX)
      .map((id) => ({ ex: vocabExercise(vocabById[id], "nb"), vocabKey: `vocab:${id}`, lessonId: null }));
  }
  // free: a mixed set from lessons already passed, no hearts
  const pool = lessons.filter((l) => s.lessons[l.id]?.passed && l.kind !== "exam").flatMap((l) => l.exercises);
  return pool.sort((a, b) => h(a.id + s.daily.day + s.xp) - h(b.id + s.daily.day + s.xp)).slice(0, 10).map((ex) => ({ ex, lessonId: lessonOfExercise[ex.id] }));
}

/**
 * Questions for a unit's exam taken early to skip the unit. The first try is the exam itself;
 * later tries draw new questions from the unit's lessons, because the answers have been shown.
 */
export function skipTestExercises(s: ProgressState, exam: Lesson): Exercise[] {
  const tries = s.lessons[exam.id]?.attempts ?? 0;
  if (tries === 0) return exam.exercises;
  const pools = unitById[exam.unitId].lessonIds
    .filter((id) => id !== exam.id)
    .map((id) => lessonById[id].exercises.filter((e) => e.type !== "speak" && e.type !== "write").sort((a, b) => h(a.id) - h(b.id)))
    .filter((p) => p.length > 0);
  // One question per lesson in turn, so every topic of the unit is covered; each try moves on in every pool.
  const out: Exercise[] = [];
  for (let round = 0; out.length < exam.exercises.length && round < 10; round++)
    for (const p of pools) {
      const ex = p[(tries - 1 + round) % p.length];
      if (out.length < exam.exercises.length && !out.includes(ex)) out.push(ex);
    }
  return out;
}
