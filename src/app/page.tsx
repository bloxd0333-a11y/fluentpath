"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ChevronRight } from "lucide-react";
import { useStore } from "@/lib/store";
import { AUTHORED_TOTAL, PLANNED_TOTAL, courses, unitById } from "@/content/courses";
import type { CEFR, Lesson } from "@/content/types";
import { nextLesson, todaysQuests } from "@/lib/progress";
import { levelFromXp } from "@/lib/gamification";
import { dueItems } from "@/lib/srs";
import { ButtonLink, Modal, Progress, SectionTitle, Spinner, cn } from "@/components/ui";
import { KIND_META } from "@/components/learn/LessonIcon";
import { useNow } from "@/components/AppShell";
import { pick, tr } from "@/lib/i18n";
import { DoodleArt, IconText } from "@/components/art";
import { PenCheck } from "@/components/pen";
import { CourseSwitch, LessonPreview, UnitChapter } from "@/components/learn/UnitChapter";

function greeting(h: number) {
  if (h < 5) return tr("늦은 밤에도 열공 중이네요");
  if (h < 12) return tr("좋은 아침이에요");
  if (h < 18) return tr("좋은 오후예요");
  return tr("좋은 저녁이에요");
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

          <CourseSwitch active="core" />
          {!state.placement && (
            <Link href="/placement" className="mb-6 flex items-center gap-3 border-y border-[var(--border)] py-3 hover:bg-[var(--surface-2)]">
              <span className="keep-all">{tr("이미 아는 내용이 있나요?")} <b>{tr("레벨 테스트로 시작 지점 찾기")}</b></span>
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
