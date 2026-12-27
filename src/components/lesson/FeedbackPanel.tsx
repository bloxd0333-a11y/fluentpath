"use client";

import { useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { Lightbulb } from "lucide-react";
import type { Exercise } from "@/content/types";
import { correctAnswerText, type GradeResult, type Response } from "@/lib/grading";
import { diagnose, type Diagnosis, type Mistake, type Piece } from "@/lib/diagnose";
import { Button, cn } from "@/components/ui";
import { PenRing, PenSlash } from "@/components/pen";
import { tr } from "@/lib/i18n";
import { SpeakButton } from "./Teaching";

function Line({ label, parts, wrong }: { label: string; parts: Piece[]; wrong?: boolean }) {
  return (
    <div>
      <p className="text-xs text-[var(--muted)]">{label}</p>
      <p className="font-study text-lg leading-snug">
        {parts.map((p, i) => (
          <span key={i}>
            {i > 0 && " "}
            {!p.mark ? p.text : wrong ? <del className="font-bold text-coral decoration-2">{p.text}</del> : <ins className="font-bold text-mint decoration-2 underline-offset-4">{p.text}</ins>}
          </span>
        ))}
      </p>
    </div>
  );
}

function MistakeNote({ m, n }: { m: Mistake; n: number | null }) {
  return (
    <li className="keep-all grid gap-1">
      <p className="font-bold text-coral">{n !== null && `${n}. `}{m.title}</p>
      <p>{m.why}</p>
      {m.fix && <p><b>{tr("고치는 법")}</b> · {m.fix}</p>}
    </li>
  );
}

/** What went wrong in this particular answer, before the general explanation. */
function Diagnosed({ d, speech, ok }: { d: Diagnosis; speech: boolean; ok: boolean }) {
  return (
    <section className="mt-3 grid gap-3 rounded-xl bg-[var(--surface)] p-3 text-sm">
      {d.compare && (
        <div className="grid gap-2 border-b border-[var(--border)] pb-3">
          <Line label={speech ? tr("인식된 문장") : tr("내가 쓴 답")} parts={d.compare.given} wrong />
          <Line label={tr("고친 문장")} parts={d.compare.right} />
        </div>
      )}
      {d.mistakes.length > 0 && (
        <div>
          <h3 className="mb-1.5 font-bold">{ok ? tr("이것도 고치면 더 좋아요") : speech ? tr("다시 연습할 단어") : tr("무엇이 틀렸나요")}</h3>
          <ol className="grid gap-3">{d.mistakes.map((m, i) => <MistakeNote key={i} m={m} n={d.mistakes.length > 1 ? i + 1 : null} />)}</ol>
        </div>
      )}
      {d.open && !ok && <p className="keep-all text-xs text-[var(--muted)]">{tr("다른 표현도 맞을 수 있어요. 여기서는 등록된 정답 가운데 내 답과 가장 가까운 문장과 비교했어요.")}</p>}
    </section>
  );
}

export function FeedbackPanel({ ex, result, response, onContinue }: { ex: Exercise; result: GradeResult; response: Response | null; onContinue: () => void }) {
  const ok = result.correct;
  const answer = correctAnswerText(ex);
  const diagnosis = useMemo(() => (response ? diagnose(ex, response, result) : null), [ex, response, result]);
  const choice = ex.type === "mcq" || ex.type === "read";
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    btn.current?.focus({ preventScroll: true });
  }, []);
  return (
    <div className={cn("animate-rise fixed inset-x-0 bottom-0 z-40 flex max-h-[70dvh] flex-col border-t pb-[env(safe-area-inset-bottom)]", ok ? "border-mint bg-[var(--right-bg)]" : "border-coral bg-[var(--wrong-bg)]")} role="status" aria-live="polite">
      <div className="mx-auto min-h-0 w-full max-w-2xl flex-1 overflow-y-auto px-4 pt-4">
        <div className={cn("flex items-center gap-3 font-display text-2xl font-bold", ok ? "text-mint" : "text-coral")}>
          {ok ? <PenRing className="size-8" /> : <PenSlash className="size-8" />}
          {ok ? (result.skipped ? tr("건너뜀") : tr("정답이에요!")) : result.skipped ? tr("건너뛰었어요") : tr("아쉬워요")}
        </div>

        {!ok && answer && !diagnosis?.compare && !(choice && diagnosis) && ex.type !== "write" && ex.type !== "speak" && (
          <p className="mt-2 font-bold">{tr("정답")}: <span className="font-study text-lg text-mint">{answer}</span></p>
        )}
        {ex.type === "speak" && ex.mode === "repeat" && result.speech && <p className="mt-2 text-sm font-bold">{tr("일치율")} {Math.round(result.speech.score * 100)}%</p>}
        {result.requirements && (
          <ul className="mt-2 grid gap-0.5 text-sm">
            {result.requirements.map((r) => <li key={r.label} className={cn("font-bold", r.met ? "text-mint" : "text-coral")}>{r.met ? "○" : "╱"} {r.label}</li>)}
          </ul>
        )}

        {diagnosis && <Diagnosed d={diagnosis} speech={ex.type === "speak" && ex.mode === "repeat"} ok={ok} />}

        <div className="mt-3 grid gap-2 pb-2 text-sm">
          {ex.type === "listen" && (
            <div className="flex items-start gap-2 rounded-xl bg-[var(--surface)] p-3">
              <div className="flex-1"><p className="text-xs text-[var(--muted)]">{tr("들려준 내용")}</p><p className="whitespace-pre-line font-study text-base">{ex.audio}</p></div>
              <SpeakButton text={ex.audio} slow />
            </div>
          )}
          <p className="keep-all"><b>{tr("해설")}</b> · {ex.feedback.explain}</p>
          <p className="keep-all"><b>{tr("규칙")}</b> · <span className="font-study">{ex.feedback.rule}</span></p>
          {choice && (
            <details className="rounded-xl bg-[var(--surface)] p-2 ">
              <summary className="cursor-pointer font-bold">{tr("선택지별 설명")}</summary>
              <ul className="mt-1 grid gap-1">
                {ex.options.map((o, i) => <li key={i} className="keep-all"><b className={i === ex.answer ? "text-mint" : ""}>{o.text}</b> — {o.why}</li>)}
              </ul>
            </details>
          )}
          <p className="keep-all flex gap-1.5"><Lightbulb size={16} className="mt-0.5 shrink-0 text-gold" /><span><b>{tr("다음엔 이렇게")}</b> · {ex.feedback.tip}</span></p>
          <div className="flex items-start gap-2 rounded-xl bg-[var(--surface)] p-3 ">
            <div className="flex-1"><p className="font-study text-base">{ex.feedback.extra.en}</p><p className="text-[var(--muted)]">{ex.feedback.extra.ko}</p></div>
            <SpeakButton text={ex.feedback.extra.en} />
          </div>
          {ex.type === "write" && (
            <div className="rounded-xl bg-[var(--surface)] p-3 ">
              <p className="font-bold">{tr("모범 답안")}</p>
              <p className="mt-1 leading-7">{ex.sample}</p>
              <p className="keep-all mt-2 text-xs text-[var(--muted)]">{tr("자동 점검은 핵심 조건만 확인합니다. 문법·자연스러움까지 자세한 첨삭은 AI 쓰기 첨삭을 이용하세요.")} <Link href="/tutor?mode=writing" className="font-bold text-[var(--accent-ink)] underline">{tr("AI 쓰기 첨삭")} →</Link></p>
            </div>
          )}
        </div>
      </div>
      <div className="mx-auto w-full max-w-2xl px-4 py-3">
        <Button ref={btn} variant={ok ? "success" : "danger"} className="w-full" onClick={onContinue}>{tr("계속")}</Button>
      </div>
    </div>
  );
}
