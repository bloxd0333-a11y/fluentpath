"use client";

import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { placementUnits, type PlacementItem } from "@/content/placement";
import { correctAnswerText, grade, type Response } from "@/lib/grading";
import { diagnose, type Mistake } from "@/lib/diagnose";
import { MAX_QUESTIONS, MIN_QUESTIONS, nextQuestion, startUnit, type PlacementAnswer } from "@/lib/placement";
import { pick, tr } from "@/lib/i18n";
import { DoodleArt } from "./art";
import { ExerciseView, canSubmit, exerciseTitle } from "./lesson/Exercises";
import { Button, Modal, Progress } from "./ui";

interface Answer extends PlacementAnswer {
  given?: string;
  mistakes?: Mistake[];
}

interface Props {
  /** Leaving before the result. */
  onExit: () => void;
  /** The learner accepts the recommended starting unit. */
  onStart: (unitId: string) => void;
  /** The other choice on the result screen. */
  decline: { label: string; onClick: () => void };
}

/** Level test: no right/wrong marks while it runs, then a starting unit and the missed questions. */
export function PlacementTest({ onExit, onStart, decline }: Props) {
  const [seed] = useState(() => String(Date.now()));
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [confirmExit, setConfirmExit] = useState(false);
  const item = useMemo(() => (started ? nextQuestion(answers, seed) : null), [started, answers, seed]);

  if (!started) {
    return (
      <div className="flex min-h-dvh flex-col pb-10 pt-4">
        <button onClick={onExit} className="w-fit rounded-xl p-2 text-[var(--muted)] hover:bg-[var(--surface-2)]" aria-label={tr("나가기")}><X /></button>
        <div className="panel mb-7 mt-4 flex h-52 items-end justify-center overflow-hidden rounded-[var(--radius-card)]">
          <DoodleArt name="reading-side" className="-mb-8 h-60" />
        </div>
        <h1 className="text-3xl font-black">{tr("레벨 테스트")}</h1>
        <p className="keep-all mt-3">{tr("문법과 어휘 문제 {min}~{max}개를 풀어요. 답에 따라 문제가 쉬워지거나 어려워져요.", { min: MIN_QUESTIONS, max: MAX_QUESTIONS })}</p>
        <p className="keep-all mt-3 text-[var(--muted)]">{tr("모르는 문제는 찍지 말고 '모르겠어요'를 누르세요. 그래야 결과가 더 정확해요.")}</p>
        <div className="flex-1" />
        <Button className="mt-8 w-full" onClick={() => setStarted(true)}>{tr("테스트 시작하기")}</Button>
      </div>
    );
  }

  if (!item) return <PlacementResult answers={answers} onStart={onStart} decline={decline} />;

  return (
    <div className="flex min-h-dvh flex-col pb-40 pt-4">
      <div className="mb-6 flex items-center gap-3">
        <button onClick={() => (answers.length ? setConfirmExit(true) : onExit())} className="rounded-xl p-2 text-[var(--muted)] hover:bg-[var(--surface-2)]" aria-label={tr("나가기")}><X /></button>
        <Progress value={answers.length} max={MAX_QUESTIONS} label={tr("진행도")} />
        <span className="shrink-0 text-sm tabular-nums text-[var(--muted)]">{tr("문제 {n}", { n: answers.length + 1 })}</span>
      </div>
      <Question key={item.ex.id} item={item} onAnswer={(a) => { setAnswers((list) => [...list, a]); scrollTo(0, 0); }} paused={confirmExit} />
      <Modal open={confirmExit} onClose={() => setConfirmExit(false)} title={tr("정말 그만둘까요?")}>
        <div className="grid gap-2">
          <Button onClick={() => setConfirmExit(false)}>{tr("계속하기")}</Button>
          <Button variant="ghost" onClick={onExit}>{tr("나가기")}</Button>
        </div>
      </Modal>
    </div>
  );
}

function Question({ item, onAnswer, paused }: { item: PlacementItem; onAnswer: (a: Answer) => void; paused: boolean }) {
  const [response, setResponse] = useState<Response | null>(null);
  const submit = () => {
    if (!canSubmit(response)) return;
    const r = grade(item.ex, response!);
    onAnswer({ item, correct: r.correct, unsure: false, given: r.given, mistakes: diagnose(item.ex, response!, r)?.mistakes });
  };

  // Enter confirms a chosen option; text fields and buttons handle the key themselves.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (e.key === "Enter" && !paused && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "BUTTON") submit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <>
      <h1 className="keep-all mb-5 text-sm font-bold text-[var(--muted)]">{exerciseTitle(item.ex)}</h1>
      <ExerciseView ex={item.ex} response={response} setResponse={setResponse} locked={false} onEnter={submit} />
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-[var(--bg)] pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex max-w-2xl gap-3 px-4 py-4">
          <Button variant="secondary" onClick={() => onAnswer({ item, correct: false, unsure: true })}>{tr("모르겠어요")}</Button>
          <Button className="flex-1" onClick={submit} disabled={!canSubmit(response)}>{tr("확인")}</Button>
        </div>
      </div>
    </>
  );
}

function PlacementResult({ answers, onStart, decline }: { answers: Answer[]; onStart: Props["onStart"]; decline: Props["decline"] }) {
  const unit = startUnit(answers);
  const before = placementUnits.indexOf(unit);
  const missed = answers.filter((a) => !a.correct);
  return (
    <div className="flex min-h-dvh flex-col pb-10 pt-10">
      <section className="panel rounded-[var(--radius-card)] p-6 sm:p-8">
        <p className="text-sm">{tr("추천 시작 지점")}</p>
        <h1 className="mt-1 font-display text-5xl font-bold">{unit.level}</h1>
        <p className="keep-all mt-3 text-xl font-bold">{tr("{n}단원", { n: unit.index })} · {pick(unit.titleKo, unit.title)}</p>
        <p className="keep-all mt-1">{unit.objective}</p>
      </section>
      <p className="keep-all mt-5">
        {before > 0
          ? tr("앞의 {n}개 단원은 이미 아는 내용으로 보고 건너뛰어요. 원하면 언제든 열어 볼 수 있어요.", { n: before })
          : tr("기초부터 차근차근 시작하는 것이 가장 좋아요.")}
      </p>
      <p className="mt-2 text-sm text-[var(--muted)]">{tr("{total}문제 중 {n}개 정답", { total: answers.length, n: answers.length - missed.length })}</p>
      <div className="mt-6 grid gap-2">
        <Button onClick={() => onStart(unit.id)}>{tr("여기서 시작하기")}</Button>
        {before > 0 && <Button variant="secondary" onClick={decline.onClick}>{decline.label}</Button>}
      </div>
      {missed.length > 0 && (
        <details className="mt-8 border-y border-[var(--text)] py-4">
          <summary className="cursor-pointer font-bold">{tr("틀린 문제 {n}개 다시 보기", { n: missed.length })}</summary>
          <ol className="mt-3">
            {missed.map(({ item: { ex }, given, mistakes }) => (
              <li key={ex.id} className="border-t border-[var(--border)] py-4">
                <p className="font-study text-lg">{ex.type === "mcq" ? ex.prompt : ex.sentence}</p>
                {given && <p className="mt-1 font-study text-coral line-through">{given}</p>}
                <p className="mt-1 font-bold">{tr("정답")}: <span className="font-study text-mint">{correctAnswerText(ex)}</span></p>
                {mistakes?.map((m, i) => (
                  <p key={i} className="keep-all mt-2 text-sm">{ex.type === "mcq" ? m.why : <><b>{m.title}</b> · {m.why} {m.fix}</>}</p>
                ))}
                <p className="keep-all mt-2 text-sm text-[var(--muted)]">{ex.feedback.explain}</p>
              </li>
            ))}
          </ol>
        </details>
      )}
    </div>
  );
}
