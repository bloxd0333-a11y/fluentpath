"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronRight, Lock } from "lucide-react";
import { useStore } from "@/lib/store";
import { AUTHORED_TOTAL, PLANNED_TOTAL, courses, lessonById, unitById } from "@/content/courses";
import type { CEFR, Lesson } from "@/content/types";
import { isLessonUnlocked, isUnitUnlocked, nextLesson, todaysQuests, type ProgressState } from "@/lib/progress";
import { levelFromXp } from "@/lib/gamification";
import { dueItems } from "@/lib/srs";
import { ButtonLink, Modal, Progress, SectionTitle, Spinner, cn } from "@/components/ui";
import { KIND_META } from "@/components/learn/LessonIcon";
import { useNow } from "@/components/AppShell";
import { pick, tr } from "@/lib/i18n";
import { DoodleArt, IconText } from "@/components/art";
import { PenCheck, PenRing } from "@/components/pen";

function greeting(h: number) {
  if (h < 5) return tr("늦은 밤에도 열공 중이네요");
  if (h < 12) return tr("좋은 아침이에요");
  if (h < 18) return tr("좋은 오후예요");
  return tr("좋은 저녁이에요");
}

type Unit = (typeof courses)[number]["units"][number];

/** One unit as a chapter of the workbook: its number, what it teaches, and a contents list of lessons. */
function UnitChapter({ unit: u, state, nextId, open, onToggle, onPick }: { unit: Unit; state: ProgressState; nextId?: string; open: boolean; onToggle: () => void; onPick: (l: Lesson) => void }) {
  const unlocked = isUnitUnlocked(state, u.id);
  const passed = u.lessonIds.filter((id) => state.lessons[id]?.passed).length;
  const authored = u.lessonIds.length > 0;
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
          {authored ? `${passed}/${u.lessonIds.length}` : tr("준비 중")}
          <ChevronDown size={18} className={cn("transition-transform", open && "rotate-180")} />
        </span>
      </button>
      {open && (
        <div id={`${u.id}-l`} className="pb-6 sm:pl-[4.5rem]">
          {authored && !unlocked && <p className="keep-all mb-2 text-sm text-[var(--muted)]"><Lock size={14} className="mr-1 inline align-[-0.1em]" />{tr("이전 단원을 마치면 열려요.")}</p>}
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

export default function LearnPage() {
  const { ready, state } = useStore();
  const now = useNow();
  const [level, setLevel] = useState<CEFR>(state.profile.cefr);
  const [open, setOpen] = useState<Lesson | null>(null);
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  useEffect(() => setLevel(state.profile.cefr), [state.profile.cefr]);

  const next = useMemo(() => nextLesson(state), [state]);
  const quests = todaysQuests(state);
  const lv = levelFromXp(state.xp);
  const due = dueItems(state.srs, now).length;
  const course = courses.find((c) => c.level === level)!;

  if (!ready) return <Spinner />;

  // The chapter being studied starts open; on other levels, the first one does.
  const homeUnit = next && course.units.some((u) => u.id === next.unitId) ? next.unitId : course.units[0]?.id;

  return (
    <div>
      <p className="mb-3 text-[var(--muted)]">{tr("{greeting}, {name}님!", { greeting: greeting(new Date(now).getHours()), name: state.profile.displayName })}</p>

      {next && (
        <section className="panel relative mb-8 overflow-hidden rounded-[var(--radius-card)]">
          <div className="grid md:grid-cols-[1fr_minmax(0,22rem)] lg:grid-cols-[1fr_minmax(0,27rem)]">
            <div className="relative z-10 p-5 pb-6 sm:p-8">
              <p className="text-sm">
                {tr("이어서 학습")} · {unitById[next.unitId].level} {tr("{n}단원", { n: unitById[next.unitId].index })} · {tr(KIND_META[next.kind].label)}
              </p>
              <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{pick(next.titleKo, next.title)}</h1>
              {pick(" ", "") && <p className="four-line mt-3 text-xl sm:text-2xl" lang="en">{next.title}</p>}
              <p className="keep-all mt-3 max-w-prose">{next.objective}</p>
              <ButtonLink href={`/lesson/${next.id}`} className="mt-5 !bg-[var(--panel-ink)] px-7 !text-white hover:!bg-[#1d3a66]">{tr("시작하기")}</ButtonLink>
            </div>
            <DoodleArt name="reading-side" className="absolute -bottom-5 right-0 w-40 md:static md:-mb-[13%] md:w-full md:self-end" />
          </div>
        </section>
      )}

      <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0">
          {due > 0 && (
            <Link href="/session/review" className="mb-6 flex items-center gap-3 border-y border-[var(--text)] py-3 font-bold hover:bg-[var(--surface-2)]">
              <span className="keep-all"><span className="marker">{tr("복습할 항목이 {n}개 있어요. 잊기 전에 복습하면 기억이 훨씬 오래가요.", { n: due })}</span></span>
              <ChevronRight size={18} className="ml-auto shrink-0" />
            </Link>
          )}

          <div className="mb-3 grid grid-cols-6 border-b border-[var(--border)]" role="tablist" aria-label={tr("CEFR 레벨")}>
            {courses.map((c) => (
              <button
                key={c.level}
                role="tab"
                aria-selected={level === c.level}
                title={pick(c.nameKo, c.name)}
                onClick={() => setLevel(c.level)}
                className={cn("-mb-px border-b-[3px] py-2 font-display text-xl sm:text-2xl", level === c.level ? "border-[var(--accent)] font-bold" : "border-transparent text-[var(--muted)] hover:text-[var(--text)]")}
              >
                {c.level}
              </button>
            ))}
          </div>
          <p className="keep-all mb-6 text-sm text-[var(--muted)]">
            <b className="text-[var(--text)]">{pick(course.nameKo, course.name)}</b> · {tr("이 레벨")} {course.units.reduce((n, u) => n + u.lessonIds.length, 0)}/{course.units.reduce((n, u) => n + u.planned.length, 0)}
            {AUTHORED_TOTAL < PLANNED_TOTAL && <> · {tr("전체 커리큘럼 {total}개 레슨 중 {done}개 작성 완료", { total: PLANNED_TOTAL.toLocaleString(), done: AUTHORED_TOTAL.toLocaleString() })}</>}
          </p>

          {course.units.map((u) => {
            const isOpen = toggled[u.id] ?? u.id === homeUnit;
            return <UnitChapter key={u.id} unit={u} state={state} nextId={next?.id} open={isOpen} onToggle={() => setToggled((t) => ({ ...t, [u.id]: !isOpen }))} onPick={setOpen} />;
          })}
        </div>

        {/* Today's checklist */}
        <aside className="order-first lg:order-none lg:sticky lg:top-20 lg:self-start">
          <SectionTitle action={<span className="text-sm tabular-nums text-[var(--muted)]">{state.daily.xp}/{state.profile.dailyGoalXp} XP</span>}>{tr("오늘의 목표")}</SectionTitle>
          <Progress value={state.daily.xp} max={state.profile.dailyGoalXp} label={tr("하루 XP 목표")} />
          <ul className="mt-3">
            {quests.map((q) => (
              <li key={q.id} className="flex items-center gap-3 border-b border-[var(--border)] py-2.5">
                <span className="relative size-5 shrink-0 rounded-[3px] border border-[var(--muted)]">{q.done && <PenCheck className="absolute -left-0.5 -top-2 size-7 text-coral" />}</span>
                <span className="keep-all min-w-0 flex-1">{tr(q.label)}</span>
                <span className="text-sm tabular-nums text-[var(--muted)]">{q.progress}/{q.target}</span>
              </li>
            ))}
          </ul>
          <p className="keep-all mt-3 text-sm text-[var(--muted)]"><IconText size={14} text={tr("퀘스트마다 🐟10, 세 개 모두 완료하면 +50 XP와 🐟20을 더 받아요.")} /></p>
          <p className="mt-5 hidden items-baseline justify-between text-sm lg:flex">
            <span className="font-bold">{tr("레벨 {n}", { n: lv.level })}</span>
            <span className="tabular-nums text-[var(--muted)]">{lv.into} / {lv.needed} XP</span>
          </p>
          <Progress value={lv.into} max={lv.needed} className="mt-1.5 hidden lg:block" label={tr("다음 레벨까지")} />
        </aside>
      </div>

      <Modal open={!!open} onClose={() => setOpen(null)} title={open ? pick(open.titleKo, open.title) : ""}>
        {open && <LessonPreview lesson={open} />}
      </Modal>
    </div>
  );
}

function LessonPreview({ lesson }: { lesson: Lesson }) {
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
      {rec && <p className="mt-1 text-sm text-[var(--muted)]">{tr("최고 정답률 {pct}% · 시도 {n}회", { pct: Math.round(rec.bestAccuracy * 100), n: rec.attempts })}</p>}
      <div className="mt-5 flex flex-col gap-2">
        {can ? (
          <ButtonLink href={`/lesson/${lesson.id}`}>{rec?.passed ? tr("다시 학습하기") : tr("시작하기")}</ButtonLink>
        ) : (
          <p className="rounded-xl bg-[var(--surface-2)] p-3 text-center text-sm text-[var(--muted)]">
            <Lock size={14} className="mr-1 inline" /> {tr("앞의 레슨을 먼저 통과하면 열려요.")}
          </p>
        )}
        {(lesson.grammarTopicId || lesson.pronunciationId || lesson.vocabIds) && (
          <ButtonLink href={`/lesson/${lesson.id}?study=1`} variant="secondary">{tr("설명만 읽기")}</ButtonLink>
        )}
      </div>
    </div>
  );
}
