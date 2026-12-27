"use client";

import { Volume2, Turtle } from "lucide-react";
import type { GrammarTopic, Lesson, LessonGuide, Mistake, PronunciationTopic, VocabEntry } from "@/content/types";
import { grammarById } from "@/content/grammar";
import { pronunciationById } from "@/content/pronunciation";
import { vocabById } from "@/content/vocabulary";
import { speak } from "@/lib/speech";
import { Card } from "@/components/ui";
import { pick, tr } from "@/lib/i18n";
import { IconText } from "@/components/art";

export function SpeakButton({ text, slow = false, size = 18, label }: { text: string; slow?: boolean; size?: number; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => speak(text, { slow })}
      className="inline-flex shrink-0 items-center gap-1 rounded-xl p-1.5 text-[var(--accent-ink)] hover:bg-[var(--surface-2)]"
      aria-label={label ?? `${slow ? tr("천천히 듣기") : tr("듣기")}: ${text}`}
      title={slow ? tr("천천히 듣기") : tr("듣기")}
    >
      {slow ? <Turtle size={size} /> : <Volume2 size={size} />}
    </button>
  );
}

function Section({ letter, title, children }: { letter: string; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-[var(--text)] pt-4">
      <h3 className="mb-3 flex items-baseline gap-3 text-xl font-bold">
        <span className="text-[var(--accent-ink)]">{letter}</span>
        {title}
      </h3>
      {children}
    </section>
  );
}

function MistakeList({ mistakes }: { mistakes: Mistake[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {mistakes.map((m) => (
        <li key={m.wrong} className="border-b border-[var(--border)] pb-3 last:border-0">
          <p className="font-study text-lg text-[var(--muted)] line-through decoration-[var(--pen)] decoration-2">{m.wrong}</p>
          <p className="font-study text-lg text-coral">{m.right}</p>
          <p className="keep-all mt-1 text-sm text-[var(--muted)]">{m.why}</p>
        </li>
      ))}
    </ul>
  );
}

/** Teaching page: the explanation, the English to know, then common mistakes. */
export function GuideView({ guide }: { guide: LessonGuide }) {
  return (
    <div className="flex flex-col gap-9">
      <div className="prose-ko flex flex-col gap-5">
        {guide.points.map((p) => (
          <div key={p.heading}>
            <h3 className="mb-1 text-lg font-bold"><span className="marker">{p.heading}</span></h3>
            <p className="keep-all">{p.body}</p>
          </div>
        ))}
      </div>
      {guide.phrases.length > 0 && <section className="border-t border-[var(--text)] pt-4">
        <h3 className="text-xl font-bold">{tr("핵심 표현")}</h3>
        <ul>
          {guide.phrases.map((e) => (
            <li key={e.en} className="border-b border-[var(--border)] py-3 last:border-0">
              <div className="flex items-start gap-1">
                <p className="flex-1 font-study text-xl">{e.en}</p>
                <SpeakButton text={e.en} />
                <SpeakButton text={e.en} slow />
              </div>
              <p className="keep-all text-[var(--muted)]">{e.ko}</p>
              {e.note && <p className="keep-all mt-1 text-sm">{e.note}</p>}
            </li>
          ))}
        </ul>
      </section>}
      {!!guide.mistakes?.length && (
        <section className="border-t border-[var(--text)] pt-4">
          <h3 className="mb-3 text-xl font-bold">{tr("자주 하는 실수")}</h3>
          <MistakeList mistakes={guide.mistakes} />
        </section>
      )}
    </div>
  );
}

export function GrammarExplanation({ topic }: { topic: GrammarTopic }) {
  return (
    <div className="flex flex-col gap-9">
      <div>
        <p className="text-sm text-[var(--muted)]">{topic.level} {tr("문법")}</p>
        <h2 className="mt-1 text-3xl font-bold">{pick(topic.titleKo, topic.title)}</h2>
        <p className={pick("four-line mt-2 text-xl", "text-[var(--muted)]")}>{pick(topic.title, topic.titleKo)}</p>
      </div>

      <Section letter="A" title={tr("개념 소개")}>
        <p className="keep-all leading-8">{topic.concept}</p>
      </Section>

      <Section letter="B" title={tr("문장 구조")}>
        <div className="flex flex-col gap-2">
          {topic.structure.formulas.map((f) => (
            <code key={f} className="keep-all rounded-xl bg-[var(--accent-soft)] px-4 py-3 font-study text-lg">{f}</code>
          ))}
        </div>
        <ul className="mt-3 grid gap-2 sm:grid-cols-3">
          {topic.structure.parts.map((p) => (
            <li key={p.label} className="border-t border-[var(--border)] pt-2 text-sm">
              <p className="font-bold">{p.label}</p>
              <p className="keep-all text-[var(--muted)]">{p.ko}</p>
            </li>
          ))}
        </ul>
        <p className="keep-all mt-3 text-sm leading-7"><b>{tr("어순")}:</b> {topic.structure.wordOrder}</p>
      </Section>

      <Section letter="C" title={tr("자세한 설명")}>
        <div className="prose-ko flex flex-col gap-4">
          {topic.explanation.map((s) => (
            <div key={s.heading}>
              <h4 className="mb-1 font-bold"><span className="marker">{s.heading}</span></h4>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section letter="D" title={tr("예문")}>
        <ol className="-mt-2">
          {topic.examples.map((e, i) => (
            <li key={e.en} className="grid grid-cols-[1.75rem_1fr] border-b border-[var(--border)] py-4 last:border-0">
              <span className="pt-0.5 font-study text-[var(--muted)]">{i + 1}</span>
              <div>
                <div className="flex items-start gap-1">
                  <p className="flex-1 font-study text-xl">{e.en}</p>
                  <SpeakButton text={e.en} />
                  <SpeakButton text={e.en} slow />
                </div>
                <p>{e.ko}</p>
                <p className="keep-all mt-1.5 text-sm text-[var(--muted)]">{e.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section letter="E" title={tr("자주 하는 실수")}>
        <MistakeList mistakes={topic.mistakes} />
      </Section>

      <Section letter="F" title={`${tr("비교")}: ${topic.comparison.title}`}>
        <div className="overflow-x-auto border-y border-[var(--border)]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--text)]">
              <tr>{topic.comparison.headers.map((h) => <th key={h} className="p-3 font-extrabold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {topic.comparison.rows.map((r) => (
                <tr key={r.a} className="border-t border-[var(--border)]">
                  <td className="keep-all p-3 align-top">{r.a}</td>
                  <td className="keep-all p-3 align-top">{r.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="keep-all mt-3 text-sm leading-7">{topic.comparison.summary}</p>
      </Section>

      <Section letter="G" title={tr("이해도 확인")}>
        <p className="keep-all text-sm text-[var(--muted)]">{tr("다음 단계의 연습 문제가 이 문법을 다양한 방식(빈칸, 오류 수정, 문장 바꾸기, 번역 등)으로 확인합니다. 각 문제 뒤에 자세한 해설이 나옵니다.")}</p>
      </Section>
    </div>
  );
}

/** Before a unit exam: everything the unit taught, on one page. */
export function ExamReview({ lessons }: { lessons: Lesson[] }) {
  const unique = <T,>(list: (T | undefined)[]) => [...new Set(list.filter((x) => x !== undefined))] as T[];
  const grammar = unique(lessons.map((l) => l.grammarTopicId)).map((id) => grammarById[id]);
  const pronunciation = unique(lessons.map((l) => l.pronunciationId)).map((id) => pronunciationById[id]);
  const words = unique(lessons.flatMap((l) => l.vocabIds ?? [])).map((id) => vocabById[id]);
  return (
    <div className="flex flex-col gap-9">
      <div>
        <h2 className="text-3xl font-bold">{tr("시험 전 총정리")}</h2>
        <p className="keep-all mt-2 text-[var(--muted)]">{tr("시험에는 이 단원에서 배운 내용이 나와요. 아래 내용을 훑어보고 시작하세요.")}</p>
      </div>
      {grammar.length > 0 && (
        <section className="border-t border-[var(--text)] pt-4">
          <h3 className="mb-3 text-xl font-bold">{tr("문법")}</h3>
          <div className="flex flex-col gap-7">
            {grammar.map((g) => (
              <div key={g.id}>
                <h4 className="mb-1 text-lg font-bold"><span className="marker">{pick(g.titleKo, g.title)}</span></h4>
                <p className="keep-all">{g.concept}</p>
                <div className="my-3 flex flex-col gap-2">
                  {g.structure.formulas.map((f) => <code key={f} className="keep-all rounded-xl bg-[var(--accent-soft)] px-4 py-2 font-study">{f}</code>)}
                </div>
                <div className="flex items-start gap-1"><p className="flex-1 font-study text-lg">{g.examples[0].en}</p><SpeakButton text={g.examples[0].en} /></div>
                <p className="mb-3 text-sm text-[var(--muted)]">{g.examples[0].ko}</p>
                <MistakeList mistakes={g.mistakes.slice(0, 2)} />
              </div>
            ))}
          </div>
        </section>
      )}
      {words.length > 0 && (
        <section className="border-t border-[var(--text)] pt-4">
          <h3 className="text-xl font-bold">{tr("어휘")}</h3>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {words.map((v) => (
              <li key={v.id} className="flex items-center gap-2 border-b border-[var(--border)] py-2">
                <div className="min-w-0 flex-1"><p className="font-study text-lg">{v.word}</p><p className="keep-all text-sm text-[var(--muted)]">{v.ko}</p></div>
                <SpeakButton text={v.word} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {pronunciation.map((p) => (
        <section key={p.id} className="border-t border-[var(--text)] pt-4">
          <h3 className="mb-2 text-xl font-bold">{tr("발음")}: {pick(p.titleKo, p.title)}</h3>
          <p className="keep-all">{p.mouth}</p>
          <p className="keep-all mt-2">{p.koreanDifficulty}</p>
        </section>
      ))}
    </div>
  );
}

export function PronunciationGuide({ topic }: { topic: PronunciationTopic }) {
  const rows: [string, string][] = [
    ["입과 혀의 위치", topic.mouth],
    ["유성음 vs 무성음", topic.voicing],
    ["한국어 화자가 어려워하는 점", topic.koreanDifficulty],
    ["강세", topic.stress],
    ["연음 (connected speech)", topic.linking],
    ["억양", topic.intonation],
  ];
  return (
    <div className="flex flex-col gap-9">
      <div>
        <p className="text-sm text-[var(--muted)]">{topic.level} {tr("발음")}</p>
        <h2 className="mt-1 text-3xl font-bold">{pick(topic.titleKo, topic.title)}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {topic.sounds.map((s) => (
            <span key={s.symbol} className="rounded-xl border border-[var(--text)] px-4 py-2 font-study text-2xl">
              {s.symbol} <span className="font-sans text-sm text-[var(--muted)]">{s.label}</span>
            </span>
          ))}
        </div>
      </div>
      {rows.map(([h, b], i) => (
        <Section key={h} letter={String.fromCharCode(65 + i)} title={tr(h)}>
          <p className="keep-all leading-8">{b}</p>
        </Section>
      ))}
      <Section letter="G" title={tr("발음 예시 {n}개", { n: topic.examples.length })}>
        <p className="mb-3 text-sm text-[var(--muted)]"><IconText text={tr("🔊를 눌러 듣고, 소리 내어 따라 해 보세요. 🐢는 천천히 듣기입니다.")} /></p>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {topic.examples.map((e) => (
            <li key={e.word} className="flex items-center gap-2 border-b border-[var(--border)] py-3">
              <div className="min-w-0 flex-1">
                <p className="font-study text-xl">{e.word}</p>
                <p className="text-sm text-[var(--muted)]"><span className="font-study">{e.ipa}</span> · {e.ko}</p>
              </div>
              <SpeakButton text={e.word} />
              <SpeakButton text={e.word} slow />
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

export function VocabCard({ v }: { v: VocabEntry }) {
  return (
    <Card className="p-5">
      <div className="flex items-start gap-2">
        <div className="flex-1">
          <p className="four-line text-3xl">{v.word}</p>
          <p className="mt-2 text-sm text-[var(--muted)]"><span className="font-study text-base">{v.ipa}</span>{v.pos && <> · {v.pos}</>} · {v.level}</p>
        </div>
        <SpeakButton text={v.word} size={22} />
        <SpeakButton text={v.word} slow size={22} />
      </div>
      <p className="mt-2 text-xl font-bold"><span className="marker">{v.ko}</span></p>
      <ul className="mt-3 flex flex-col gap-2">
        {v.examples.map((e) => (
          <li key={e.en} className="border-t border-[var(--border)] pt-2.5">
            <div className="flex items-start gap-1"><p className="flex-1 font-study text-lg">{e.en}</p><SpeakButton text={e.en} size={16} /></div>
            <p className="text-sm text-[var(--muted)]">{e.ko}</p>
          </li>
        ))}
      </ul>
      <dl className="mt-3 grid gap-2 text-sm">
        {v.collocations.length > 0 && <div><dt className="font-extrabold">{tr("자주 쓰는 표현")}</dt><dd className="text-[var(--muted)]">{v.collocations.join(" · ")}</dd></div>}
        {(v.synonyms.length > 0 || v.antonyms.length > 0) && (
          <div className="flex flex-wrap gap-x-6">
            {v.synonyms.length > 0 && <div><dt className="inline font-extrabold">{tr("유의어")} </dt><dd className="inline text-[var(--muted)]">{v.synonyms.join(", ")}</dd></div>}
            {v.antonyms.length > 0 && <div><dt className="inline font-extrabold">{tr("반의어")} </dt><dd className="inline text-[var(--muted)]">{v.antonyms.join(", ")}</dd></div>}
          </div>
        )}
        <div><dt className="font-extrabold">{tr("실제 사용")}</dt><dd className="keep-all text-[var(--muted)]">{v.usage}</dd></div>
        {v.register && <div><dt className="font-extrabold">{tr("격식 / 비격식")}</dt><dd className="keep-all text-[var(--muted)]">{v.register}</dd></div>}
        {v.mistake && <div className="border-t border-[var(--border)] pt-2"><dt className="font-extrabold text-coral">{tr("주의할 실수")}</dt><dd className="keep-all">{v.mistake}</dd></div>}
      </dl>
    </Card>
  );
}
