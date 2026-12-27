"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { BookOpen, Heart, Lightbulb, Flag, X, Bot } from "lucide-react";
import type { Exercise } from "@/content/types";
import { correctAnswerText, grade, type GradeResult, type Response } from "@/lib/grading";
import { recordAnswer, type AnswerMode, type LessonSummary } from "@/lib/progress";
import { currentHearts } from "@/lib/gamification";
import { useStore } from "@/lib/store";
import { Button, cn } from "@/components/ui";
import { ExerciseView, canSubmit, exerciseTitle } from "./Exercises";
import { SpeakButton } from "./Teaching";
import { PenRing, PenSlash } from "@/components/pen";
import { tr } from "@/lib/i18n";

export interface SessionItem {
  ex: Exercise;
  /** Custom bookkeeping (e.g. vocabulary SRS cards) instead of the default answer record. */
  onAnswer?: (correct: boolean) => void;
}

interface Props {
  items: SessionItem[];
  mode: AnswerMode;
  lessonId: string | null;
  useHearts: boolean;
  onExit: () => void;
  onFinish: (tally: { correct: number; total: number; missedTags: string[] }) => LessonSummary | null;
  renderSummary: (s: LessonSummary | null, tally: { correct: number; total: number; missedTags: string[] }) => React.ReactNode;
}

function FeedbackPanel({ ex, result, onContinue }: { ex: Exercise; result: GradeResult; onContinue: () => void }) {
  const ok = result.correct;
  const answer = correctAnswerText(ex);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    btn.current?.focus();
  }, []);
  return (
    <div className={cn("animate-rise fixed inset-x-0 bottom-0 z-40 max-h-[70dvh] overflow-y-auto border-t pb-[env(safe-area-inset-bottom)]", ok ? "border-mint bg-[var(--right-bg)]" : "border-coral bg-[var(--wrong-bg)]")} role="status" aria-live="polite">
      <div className="mx-auto max-w-2xl px-4 py-4">
        <div className={cn("flex items-center gap-3 font-display text-2xl font-bold", ok ? "text-mint" : "text-coral")}>
          {ok ? <PenRing className="size-8" /> : <PenSlash className="size-8" />}
          {ok ? (result.skipped ? tr("건너뜀") : tr("정답이에요!")) : result.skipped ? tr("건너뛰었어요") : tr("아쉬워요")}
        </div>

        {!ok && answer && ex.type !== "write" && ex.type !== "speak" && (
          <p className="mt-2 font-bold">{tr("정답")}: <span className="font-study text-lg text-mint">{answer}</span></p>
        )}
        {!ok && ex.type === "speak" && ex.mode === "repeat" && result.speech && (
          <p className="mt-2 text-sm font-bold">
            {tr("일치율")} {Math.round(result.speech.score * 100)}%{result.speech.missed.length > 0 && <> · {tr("다시 연습할 단어")}: <span className="text-coral">{result.speech.missed.join(", ")}</span></>}
          </p>
        )}
        {ok && ex.type === "speak" && ex.mode === "repeat" && result.speech && <p className="mt-1 text-sm font-bold">{tr("일치율")} {Math.round(result.speech.score * 100)}%</p>}
        {result.note && <p className="keep-all mt-2 rounded-xl bg-[var(--surface)] p-3 text-sm "><b>{tr("내 답이 틀린 이유")}:</b> {result.note}</p>}
        {result.requirements && (
          <ul className="mt-2 grid gap-0.5 text-sm">
            {result.requirements.map((r) => <li key={r.label} className={cn("font-bold", r.met ? "text-mint" : "text-coral")}>{r.met ? "○" : "╱"} {r.label}</li>)}
          </ul>
        )}

        <div className="mt-3 grid gap-2 text-sm">
          <p className="keep-all"><b>{tr("해설")}</b> · {ex.feedback.explain}</p>
          <p className="keep-all"><b>{tr("규칙")}</b> · <span className="font-study">{ex.feedback.rule}</span></p>
          {(ex.type === "mcq" || ex.type === "read") && (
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
        <Button ref={btn} variant={ok ? "success" : "danger"} className="mt-4 w-full" onClick={onContinue}>{tr("계속")}</Button>
      </div>
    </div>
  );
}

export function Session({ items, mode, lessonId, useHearts, onExit, onFinish, renderSummary }: Props) {
  const { state, commit, getState } = useStore();
  const [queue, setQueue] = useState<SessionItem[]>(items);
  const [idx, setIdx] = useState(0);
  const [response, setResponse] = useState<Response | null>(null);
  const [result, setResult] = useState<GradeResult | null>(null);
  const [tally, setTally] = useState({ correct: 0, total: 0, missedTags: [] as string[] });
  const [answered, setAnswered] = useState<Set<string>>(new Set());
  const [done, setDone] = useState<{ summary: LessonSummary | null } | null>(null);
  const [outOfHearts, setOutOfHearts] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);

  const item = queue[idx];
  const hearts = currentHearts(state.hearts).count;
  const firstPassTotal = items.length;
  const progress = Math.min(answered.size, firstPassTotal);

  const check = useCallback(() => {
    if (!item || result || !canSubmit(response)) return;
    const r = grade(item.ex, response!);
    setResult(r);
    const first = !answered.has(item.ex.id);
    if (first && !r.skipped) {
      if (item.onAnswer) item.onAnswer(r.correct);
      else {
        const given = response!.kind === "text" ? response!.value : response!.kind === "speech" ? response!.transcript : undefined;
        commit(recordAnswer(getState(), item.ex, r.correct, { mode, lessonId, answer: given, useHearts }));
      }
      setTally((t) => ({ correct: t.correct + (r.correct ? 1 : 0), total: t.total + 1, missedTags: r.correct ? t.missedTags : [...t.missedTags, ...item.ex.tags] }));
    }
    if (first) setAnswered((s) => new Set(s).add(item.ex.id));
    // Missed items come back once at the end of the session (not counted again).
    if (!r.correct && first && !r.skipped) setQueue((q) => [...q, item]);
    if (useHearts && !r.correct && !r.skipped && first && currentHearts(getState().hearts).count <= 1) setOutOfHearts(true);
  }, [item, result, response, answered, commit, getState, mode, lessonId, useHearts]);

  const skip = () => {
    if (!item || result) return;
    setResult({ correct: false, skipped: true });
    setAnswered((s) => new Set(s).add(item.ex.id));
  };

  const finish = useCallback(() => {
    // Out of hearts: the questions that were not reached count as wrong.
    const missing = outOfHearts ? items.filter((i) => !answered.has(i.ex.id)).length : 0;
    const final = { ...tally, total: tally.total + missing };
    setTally(final);
    setDone({ summary: onFinish(final) });
  }, [onFinish, tally, outOfHearts, items, answered]);

  const next = () => {
    setResult(null);
    setResponse(null);
    if (outOfHearts) {
      finish();
      return;
    }
    if (idx + 1 >= queue.length) finish();
    else setIdx(idx + 1);
  };

  // Keyboard: Enter to check / continue.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || e.shiftKey) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "TEXTAREA") return;
      if (tag === "BUTTON") return;
      if (result) next();
      else if (tag !== "INPUT") check();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const isRetry = item ? answered.has(item.ex.id) && !result : false;
  const speakEx = item?.ex.type === "speak";

  if (done) return <>{renderSummary(done.summary, tally)}</>;
  if (!item) return null;

  return (
    <div className={cn("flex min-h-dvh flex-col pt-4", result ? "pb-[72dvh]" : "pb-40")}>
      <div className="mb-6 flex items-center gap-3">
        <button onClick={() => (tally.total > 0 ? setConfirmExit(true) : onExit())} className="rounded-xl p-2 text-[var(--muted)] hover:bg-[var(--surface-2)]" aria-label={tr("나가기")}><X /></button>
        <div className="flex h-2.5 flex-1 gap-[3px]" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={firstPassTotal} aria-label={tr("진행도")}>
          {items.map((it, i) => <span key={it.ex.id + i} className={cn("flex-1 rounded-[1px] transition-colors", i < progress ? "bg-[var(--accent)]" : "bg-[color-mix(in_oklab,var(--border)_55%,transparent)]")} />)}
        </div>
        {useHearts ? (
          <span className="flex items-center gap-1 font-black text-berry"><Heart className="fill-berry" size={22} />{hearts}</span>
        ) : (
          <span className="whitespace-nowrap text-xs text-[var(--muted)]" title={tr("이 모드에서는 하트가 줄지 않아요")}>{tr("하트 없음")}</span>
        )}
      </div>

      <div key={`${item.ex.id}-${idx}`} className="animate-rise flex-1">
        {isRetry && <p className="mb-2 flex items-center gap-1 text-sm font-extrabold text-coral">{tr("앞에서 틀린 문제예요. 다시 도전!")}</p>}
        <h2 className="mb-5 text-lg font-bold">{exerciseTitle(item.ex)}</h2>
        <ExerciseView ex={item.ex} response={response} setResponse={setResponse} locked={!!result} onEnter={check} />
      </div>

      {!result && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-[var(--bg)] pb-[env(safe-area-inset-bottom)]">
          <div className="mx-auto flex max-w-2xl gap-3 px-4 py-4">
            {(speakEx || item.ex.type === "listen") && (
              <Button variant="secondary" onClick={skip} title={tr("지금은 듣거나 말할 수 없어요")}>{tr("건너뛰기")}</Button>
            )}
            <Button className="flex-1" onClick={check} disabled={!canSubmit(response)}>{tr("확인")}</Button>
          </div>
        </div>
      )}
      {result && <FeedbackPanel ex={item.ex} result={result} onContinue={next} />}

      {outOfHearts && result && (
        <div className="fixed inset-x-0 top-16 z-50 mx-auto max-w-md px-4">
          <div className="animate-pop rounded-xl border border-berry/40 bg-[var(--surface)] p-4 text-center shadow-xl">
            <Heart size={28} className="mx-auto text-berry" />
            <p className="mt-1 font-black">{tr("하트를 모두 사용했어요")}</p>
            <p className="keep-all text-sm text-[var(--muted)]">{tr("이 해설을 확인한 뒤 시험이 종료됩니다. 복습을 하면 하트를 얻을 수 있고, 30분마다 1개씩 자동으로 회복돼요.")}</p>
          </div>
        </div>
      )}

      {confirmExit && (
        <div className="fixed inset-0 z-50 grid place-items-end bg-navy-950/60 sm:place-items-center" onClick={() => setConfirmExit(false)}>
          <div className="animate-rise w-full rounded-t-2xl bg-[var(--surface)] p-6 text-center sm:max-w-sm sm:rounded-2xl" onClick={(e) => e.stopPropagation()}>
            <Flag className="mx-auto text-[var(--accent-ink)]" size={32} />
            <p className="mt-2 text-lg font-black">{tr("정말 그만둘까요?")}</p>
            <p className="keep-all mt-1 text-sm text-[var(--muted)]">{tr("지금 나가면 이번 레슨은 완료되지 않아요. 지금까지 푼 문제의 기록과 복습 항목은 저장됩니다.")}</p>
            <div className="mt-5 grid gap-2">
              <Button onClick={() => setConfirmExit(false)}>{tr("계속 학습하기")}</Button>
              <Button variant="ghost" onClick={onExit}>{tr("나가기")}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function StudyLink({ href }: { href: string }) {
  return <Link href={href} className="inline-flex items-center gap-1 text-sm font-bold text-[var(--accent-ink)]"><BookOpen size={16} /> {tr("설명 다시 보기")}</Link>;
}

export function TutorLink({ q }: { q: string }) {
  return <Link href={`/tutor?q=${encodeURIComponent(q)}`} className="inline-flex items-center gap-1 text-sm font-bold text-[var(--accent-ink)]"><Bot size={16} /> {tr("AI 튜터에게 물어보기")}</Link>;
}

export function useStableItems(factory: () => SessionItem[], deps: unknown[]) {
  // Build the session once per mount so later state changes don't reshuffle it.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(factory, deps);
}
