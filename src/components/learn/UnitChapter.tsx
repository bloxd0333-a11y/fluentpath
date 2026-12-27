"use client";

import Link from "next/link";
import { ChevronDown, Lock } from "lucide-react";
import { useStore } from "@/lib/store";
import { lessonById } from "@/content/courses";
import type { Lesson, Unit } from "@/content/types";
import { isLessonUnlocked, isSkipTest, isUnitUnlocked, unitSkip, type ProgressState } from "@/lib/progress";
import { ButtonLink, cn } from "@/components/ui";
import { KIND_META } from "@/components/learn/LessonIcon";
import { PenRing } from "@/components/pen";
import { pick, tr } from "@/lib/i18n";

/** Switches the Learn section between the A1–C2 curriculum and the extra courses. */
export function CourseSwitch({ active }: { active: "core" | "extra" }) {
  const item = (href: string, label: string, on: boolean) => (
    <Link href={href} aria-current={on ? "page" : undefined} className={cn("flex-1 rounded-xl px-3 py-2.5 text-center", on ? "bg-[var(--panel)] font-bold text-[var(--panel-ink)]" : "text-[var(--muted)] hover:text-[var(--text)]")}>
      {label}
    </Link>
  );
  return (
    <nav className="mb-6 flex gap-1 rounded-2xl border border-[var(--border)] p-1" aria-label={tr("코스 선택")}>
      {item("/", tr("기본 과정"), active === "core")}
      {item("/courses", tr("추가 코스"), active === "extra")}
    </nav>
  );
}

/** One unit as a chapter of the workbook: its number, what it teaches, and a contents list of lessons. */
export function UnitChapter({ unit: u, state, nextId, open, onToggle, onPick }: { unit: Unit; state: ProgressState; nextId?: string; open: boolean; onToggle: () => void; onPick: (l: Lesson) => void }) {
  const unlocked = isUnitUnlocked(state, u.id);
  const passed = u.lessonIds.filter((id) => state.lessons[id]?.passed).length;
  const authored = u.lessonIds.length > 0;
  const skipped = unitSkip(state, u.id) !== null;
  const exam = u.lessonIds.map((id) => lessonById[id]).find((l) => l.kind === "exam");
  return (
    <section aria-labelledby={`${u.id}-t`} className="border-t border-[var(--text)] last:border-b">
      <button onClick={onToggle} aria-expanded={open} aria-controls={`${u.id}-l`} className="group grid w-full grid-cols-[3rem_1fr_auto] items-start gap-x-3 py-5 text-left sm:grid-cols-[4.5rem_1fr_auto]">
        <span aria-hidden className={cn("font-display text-[2.6rem] font-bold leading-[0.95] tabular-nums sm:text-[3.4rem]", unlocked ? "text-[var(--accent-ink)]" : "text-[var(--border)]")}>{u.index}</span>
        <span className="min-w-0">
          <span id={`${u.id}-t`} className="keep-all block font-display text-xl font-bold leading-snug group-hover:underline group-hover:underline-offset-4 sm:text-[1.4rem]">{pick(u.titleKo, u.title)}</span>
          {pick(" ", "") && <span className="block font-study text-[var(--muted)]">{u.title}</span>}
          <span className="keep-all mt-1 block text-sm text-[var(--muted)]">{u.objective}</span>
        </span>
        <span className="flex items-center gap-2 pt-1 text-sm tabular-nums text-[var(--muted)]">
          {skipped ? tr("건너뜀") : authored ? `${passed}/${u.lessonIds.length}` : tr("준비 중")}
          <ChevronDown size={18} className={cn("transition-transform", open && "rotate-180")} />
        </span>
      </button>
      {open && (
        <div id={`${u.id}-l`} className="pb-6 sm:pl-[4.5rem]">
          {authored && !unlocked && <p className="keep-all mb-2 text-sm text-[var(--muted)]"><Lock size={14} className="mr-1 inline align-[-0.1em]" />{tr("이전 단원을 마치면 열려요.")}</p>}
          {skipped && <p className="keep-all mb-3 text-sm text-[var(--muted)]">{tr("이 단원을 건너뛰었어요. 레슨은 언제든 다시 볼 수 있어요.")}</p>}
          {!skipped && exam && isSkipTest(state, exam) && (
            <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl bg-[var(--surface-2)] p-4">
              <p className="keep-all min-w-52 flex-1 text-sm">{tr("이미 아는 단원인가요? 시험에 통과하면 단원 전체를 건너뛸 수 있어요.")}</p>
              <ButtonLink href={`/lesson/${exam.id}`} variant="secondary" className="px-4 py-2 text-sm">{tr("시험 보고 건너뛰기")}</ButtonLink>
            </div>
          )}
          <ol>
            {u.planned.map((p, i) => {
              const l = lessonById[p.id];
              const can = !!l && isLessonUnlocked(state, p.id);
              const done = !!l && !!state.lessons[p.id]?.passed;
              const current = nextId === p.id;
              const title = pick(p.titleKo, p.title);
              return (
                <li key={p.id} className="border-t border-[var(--border)]">
                  <button
                    onClick={() => l && onPick(l)}
                    disabled={!l}
                    aria-label={`${i + 1}. ${title} ${!l ? `(${tr("준비 중")})` : done ? tr("(완료)") : can ? "" : tr("(잠김)")}`}
                    className={cn("grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-x-2 px-1 py-3 text-left", current ? "bg-[var(--accent-soft)]" : "enabled:hover:bg-[var(--surface-2)]")}
                  >
                    <span className="relative grid size-9 place-items-center">
                      <span className={cn("font-study text-lg tabular-nums", can || done ? "font-bold" : "text-[var(--muted)]")}>{i + 1}</span>
                      {done && <PenRing className="absolute inset-0 size-9 text-coral" width={4} />}
                    </span>
                    <span className="min-w-0">
                      <span className={cn("keep-all block leading-snug", current || p.kind === "exam" ? "font-bold" : "", !can && !done && "text-[var(--muted)]")}>{title}</span>
                      <span className="text-sm text-[var(--muted)]">{tr(KIND_META[p.kind].label)}</span>
                    </span>
                    {current ? (
                      <span className="mr-2 text-sm font-bold text-[var(--accent-ink)]">{tr("시작하기")}</span>
                    ) : done ? (
                      <span className="mr-2 font-study text-coral">{Math.round(state.lessons[p.id].bestAccuracy * 100)}</span>
                    ) : !l ? (
                      <span className="mr-2 text-xs text-[var(--muted)]">{tr("준비 중")}</span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </section>
  );
}

export function LessonPreview({ lesson }: { lesson: Lesson }) {
  const { state } = useStore();
  const can = isLessonUnlocked(state, lesson.id);
  const rec = state.lessons[lesson.id];
  const xp = lesson.kind === "exam" ? 100 : lesson.kind === "grammar" || lesson.kind === "pronunciation" ? 25 : 20;
  return (
    <div>
      {pick(" ", "") && <p className="four-line -mt-1 text-lg" lang="en">{lesson.title}</p>}
      <p className="keep-all mt-3">{lesson.objective}</p>
      <p className="mt-3 text-sm text-[var(--muted)]">
        {tr(KIND_META[lesson.kind].label)} · {tr("{n}문제", { n: lesson.exercises.length })} · +{xp} XP · {tr("난이도")} {lesson.difficulty}/5
      </p>
      <p className="mt-1 text-sm text-[var(--muted)]">{tr("통과 기준: 정답률 {n}% 이상", { n: Math.round(lesson.passAccuracy * 100) })}</p>
      {isSkipTest(state, lesson) && <p className="keep-all mt-1 text-sm text-[var(--muted)]">{tr("지금 통과하면 이 단원을 건너뛰어요. 하트는 줄지 않아요.")}</p>}
      {rec && <p className="mt-1 text-sm text-[var(--muted)]">{tr("최고 정답률 {pct}% · 시도 {n}회", { pct: Math.round(rec.bestAccuracy * 100), n: rec.attempts })}</p>}
      <div className="mt-5 flex flex-col gap-2">
        {can ? (
          <ButtonLink href={`/lesson/${lesson.id}`}>{rec?.passed ? tr("다시 학습하기") : tr("시작하기")}</ButtonLink>
        ) : (
          <p className="rounded-xl bg-[var(--surface-2)] p-3 text-center text-sm text-[var(--muted)]">
            <Lock size={14} className="mr-1 inline" /> {tr("앞의 레슨을 먼저 통과하면 열려요.")}
          </p>
        )}
        {(lesson.grammarTopicId || lesson.pronunciationId || lesson.vocabIds || lesson.guide || lesson.kind === "exam") && (
          <ButtonLink href={`/lesson/${lesson.id}?study=1`} variant="secondary">{tr("설명만 읽기")}</ButtonLink>
        )}
      </div>
    </div>
  );
}
