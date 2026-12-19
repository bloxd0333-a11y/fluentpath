"use client";

import { AlertTriangle, ArrowLeftRight, Lightbulb, Volume2, Turtle, ListChecks, Sigma } from "lucide-react";
import type { GrammarTopic, PronunciationTopic, VocabEntry } from "@/content/types";
import { speak } from "@/lib/speech";
import { Card, Pill } from "@/components/ui";
import { pick, tr } from "@/lib/i18n";
import { IconText } from "@/components/art";

export function SpeakButton({ text, slow = false, size = 18, label }: { text: string; slow?: boolean; size?: number; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => speak(text, { slow })}
      className="inline-flex shrink-0 items-center gap-1 rounded-xl p-1.5 text-[var(--accent)] hover:bg-[var(--surface-2)]"
      aria-label={label ?? `${slow ? tr("천천히 듣기") : tr("듣기")}: ${text}`}
      title={slow ? tr("천천히 듣기") : tr("듣기")}
    >
      {slow ? <Turtle size={size} /> : <Volume2 size={size} />}
    </button>
  );
}

function Section({ letter, title, icon, children }: { letter: string; title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="animate-rise">
      <h3 className="mb-2 flex items-center gap-2 text-lg font-black">
        <span className="grid size-7 place-items-center rounded-lg bg-[var(--accent)] text-sm text-white">{letter}</span>
        {title} {icon}
      </h3>
      {children}
    </section>
  );
}

export function GrammarExplanation({ topic }: { topic: GrammarTopic }) {
  return (
    <div className="flex flex-col gap-7">
      <div>
        <Pill className="bg-sky-100 text-sky-700 dark:bg-navy-800 dark:text-sky-300">{topic.level} {tr("문법")}</Pill>
        <h2 className="mt-2 text-2xl font-black">{pick(topic.titleKo, topic.title)}</h2>
        <p className="font-bold text-[var(--muted)]">{pick(topic.title, topic.titleKo)}</p>
      </div>

      <Section letter="A" title={tr("개념 소개")}>
        <p className="keep-all leading-8">{topic.concept}</p>
      </Section>

      <Section letter="B" title={tr("문장 구조")} icon={<Sigma size={18} className="text-[var(--muted)]" />}>
        <div className="flex flex-col gap-2">
          {topic.structure.formulas.map((f) => (
            <code key={f} className="keep-all rounded-xl bg-navy-900 px-4 py-2.5 font-mono text-sm font-bold text-sky-200">{f}</code>
          ))}
        </div>
        <ul className="mt-3 grid gap-2 sm:grid-cols-3">
          {topic.structure.parts.map((p) => (
            <li key={p.label} className="rounded-xl bg-[var(--surface-2)] p-3 text-sm">
              <p className="font-extrabold">{p.label}</p>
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
              <h4 className="mb-1 font-extrabold text-[var(--accent)]">{s.heading}</h4>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section letter="D" title={tr("예문")}>
        <ul className="flex flex-col gap-3">
          {topic.examples.map((e) => (
            <li key={e.en}>
              <Card className="p-4">
                <div className="flex items-start gap-2">
                  <p className="flex-1 text-lg font-bold">{e.en}</p>
                  <SpeakButton text={e.en} />
                  <SpeakButton text={e.en} slow />
                </div>
                <p className="text-[var(--muted)]">{e.ko}</p>
                <p className="keep-all mt-2 flex gap-1.5 text-sm"><Lightbulb size={16} className="mt-0.5 shrink-0 text-gold" />{e.note}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section letter="E" title={tr("자주 하는 실수")} icon={<AlertTriangle size={18} className="text-coral" />}>
        <ul className="flex flex-col gap-2">
          {topic.mistakes.map((m) => (
            <li key={m.wrong} className="rounded-2xl border-2 border-[var(--border)] p-3">
              <p className="font-bold text-coral line-through decoration-2">✗ {m.wrong}</p>
              <p className="font-bold text-mint">✓ {m.right}</p>
              <p className="keep-all mt-1 text-sm text-[var(--muted)]">{m.why}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section letter="F" title={`${tr("비교")}: ${topic.comparison.title}`} icon={<ArrowLeftRight size={18} className="text-[var(--muted)]" />}>
        <div className="overflow-x-auto rounded-2xl border-2 border-[var(--border)]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[var(--surface-2)]">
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

      <Section letter="G" title={tr("이해도 확인")} icon={<ListChecks size={18} className="text-[var(--muted)]" />}>
        <p className="keep-all text-sm text-[var(--muted)]">{tr("다음 단계의 연습 문제가 이 문법을 다양한 방식(빈칸, 오류 수정, 문장 바꾸기, 번역 등)으로 확인합니다. 각 문제 뒤에 자세한 해설이 나옵니다.")}</p>
      </Section>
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
    <div className="flex flex-col gap-6">
      <div>
        <Pill className="bg-sky-100 text-sky-700 dark:bg-navy-800 dark:text-sky-300">{topic.level} {tr("발음")}</Pill>
        <h2 className="mt-2 text-2xl font-black">{pick(topic.titleKo, topic.title)}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {topic.sounds.map((s) => (
            <span key={s.symbol} className="rounded-2xl bg-navy-900 px-4 py-2 font-mono text-lg font-black text-sky-200">
              {s.symbol} <span className="font-sans text-sm font-bold text-sky-100/70">{s.label}</span>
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
        <ul className="grid gap-2 sm:grid-cols-2">
          {topic.examples.map((e) => (
            <li key={e.word} className="flex items-center gap-2 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] p-3">
              <div className="min-w-0 flex-1">
                <p className="text-lg font-black">{e.word}</p>
                <p className="text-sm text-[var(--muted)]"><span className="font-mono">{e.ipa}</span> · {e.ko}</p>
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
          <p className="text-2xl font-black">{v.word}</p>
          <p className="text-sm text-[var(--muted)]"><span className="font-mono">{v.ipa}</span> · {v.pos} · {v.level}</p>
        </div>
        <SpeakButton text={v.word} size={22} />
        <SpeakButton text={v.word} slow size={22} />
      </div>
      <p className="mt-2 text-lg font-extrabold text-[var(--accent)]">{v.ko}</p>
      <ul className="mt-3 flex flex-col gap-2">
        {v.examples.map((e) => (
          <li key={e.en} className="rounded-xl bg-[var(--surface-2)] p-3">
            <div className="flex items-start gap-1"><p className="flex-1 font-bold">{e.en}</p><SpeakButton text={e.en} size={16} /></div>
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
        {v.mistake && <div className="rounded-xl border-2 border-coral/30 p-2"><dt className="font-extrabold text-coral">{tr("주의할 실수")}</dt><dd className="keep-all">{v.mistake}</dd></div>}
      </dl>
    </Card>
  );
}
