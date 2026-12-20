"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Check, ChevronRight, Lock, Sparkles, Star } from "lucide-react";
import { useStore } from "@/lib/store";
import { AUTHORED_TOTAL, PLANNED_TOTAL, courses, lessonById, unitById } from "@/content/courses";
import type { CEFR, Lesson } from "@/content/types";
import { isLessonUnlocked, isUnitUnlocked, nextLesson, todaysQuests } from "@/lib/progress";
import { levelFromXp } from "@/lib/gamification";
import { dueItems } from "@/lib/srs";
import { ButtonLink, Card, Modal, Pill, Progress, SectionTitle, Spinner, cn } from "@/components/ui";
import { KIND_META, LessonIcon } from "@/components/learn/LessonIcon";
import { useNow } from "@/components/AppShell";
import { pick, tr } from "@/lib/i18n";
import { IconText } from "@/components/art";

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
  useEffect(() => setLevel(state.profile.cefr), [state.profile.cefr]);

  const next = useMemo(() => nextLesson(state), [state]);
  const quests = todaysQuests(state);
  const lv = levelFromXp(state.xp);
  const due = dueItems(state.srs, now).length;
  const course = courses.find((c) => c.level === level)!;

  if (!ready) return <Spinner />;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="min-w-0">
        <div className="mb-5">
          <p className="text-sm font-bold text-[var(--muted)]">{tr("{greeting}, {name}님!", { greeting: greeting(new Date(now).getHours()), name: state.profile.displayName })}</p>
          <h1 className="text-2xl font-black">{tr("오늘도 한 걸음 나아가 볼까요?")}</h1>
        </div>

        {next && (
          <Card className="animate-rise mb-8 overflow-hidden">
            <div className="@container bg-gradient-to-br from-sky-400 to-sky-600 p-6 text-white sm:p-7">
              <div className="flex flex-col gap-5 @3xl:flex-row @3xl:items-center @3xl:gap-8">
                <div className="flex min-w-0 flex-1 flex-col gap-4 @lg:flex-row @lg:items-start @lg:gap-5">
                  <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/20">
                    <LessonIcon kind={next.kind} size={30} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold opacity-90">
                      {tr("이어서 학습")} · {unitById[next.unitId].level} · {tr("{n}단원", { n: unitById[next.unitId].index })} · {tr(KIND_META[next.kind].label)}
                    </p>
                    <p className="mt-1 text-xl font-black leading-snug">{pick(next.titleKo, next.title)}</p>
                    <p className="keep-all mt-2 max-w-prose text-sm leading-relaxed opacity-90">{next.objective}</p>
                  </div>
                </div>
                <ButtonLink href={`/lesson/${next.id}`} variant="secondary" className="shrink-0 self-start !border-white/0 !text-sky-600 @3xl:self-center">
                  {tr("시작하기")} <ChevronRight size={18} />
                </ButtonLink>
              </div>
            </div>
          </Card>
        )}

        {due > 0 && (
          <Link href="/session/review" className="mb-6 flex items-center gap-3 rounded-2xl border-2 border-dashed border-gold bg-amber-50 px-4 py-3 font-bold text-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
            <Sparkles size={20} /> {tr("복습할 항목이 {n}개 있어요. 잊기 전에 복습하면 기억이 훨씬 오래가요.", { n: due })}
            <ChevronRight size={18} className="ml-auto" />
          </Link>
        )}

        <div className="@container mb-4">
          <div className="grid grid-cols-3 gap-2 @2xl:grid-cols-6" role="tablist" aria-label={tr("CEFR 레벨")}>
            {courses.map((c) => (
              <button
                key={c.level}
                role="tab"
                aria-selected={level === c.level}
                onClick={() => setLevel(c.level)}
                className={cn(
                  "flex min-w-0 flex-col items-center rounded-2xl border-2 px-2 py-2 transition",
                  level === c.level ? "border-[var(--accent)] bg-[var(--accent)] text-white" : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:bg-[var(--surface-2)]",
                )}
              >
                <span className="text-base font-black">{c.level}</span>
                <span className="w-full truncate text-xs font-bold opacity-90">{pick(c.nameKo, c.name)}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="keep-all mb-4 text-sm font-bold text-[var(--muted)]">
          {tr("전체 커리큘럼 {total}개 레슨 중 {done}개 작성 완료", { total: PLANNED_TOTAL.toLocaleString(), done: AUTHORED_TOTAL.toLocaleString() })} · {tr("이 레벨")} {course.units.reduce((n, u) => n + u.lessonIds.length, 0)}/{course.units.reduce((n, u) => n + u.planned.length, 0)}
        </p>
        <div className="flex flex-col gap-5">
          {course.units.map((u) => {
            const unlocked = isUnitUnlocked(state, u.id);
            const passed = u.lessonIds.filter((id) => state.lessons[id]?.passed).length;
            const authored = u.lessonIds.length > 0;
            return (
              <section key={u.id} aria-labelledby={`${u.id}-t`}>
                <div className={cn("rounded-3xl p-4 text-white", authored && unlocked ? "bg-[var(--accent)]" : "bg-navy-600/70")}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider opacity-85">{u.level} · Unit {u.index}</p>
                      <h3 id={`${u.id}-t`} className="text-lg font-black">{pick(u.titleKo, u.title)}{pick(" · ", "") && <span className="font-bold opacity-80">· {u.title}</span>}</h3>
                      <p className="keep-all text-sm opacity-90">{u.objective}</p>
                    </div>
                    <Pill className="shrink-0 bg-white/20">
                      {authored ? `${passed}/${u.lessonIds.length}` : tr("준비 중")}
                      {u.lessonIds.length < u.planned.length && <span className="ml-1 opacity-75">· {tr("계획 {n}", { n: u.planned.length })}</span>}
                    </Pill>
                  </div>
                </div>
                <div className="relative mx-auto flex max-w-sm flex-col items-center gap-4 py-5">
                  {u.planned.map((p, i) => {
                    const offset = [0, 48, 72, 48, 0, -48, -72, -48][i % 8];
                    const l = lessonById[p.id];
                    if (!l) {
                      return (
                        <div key={p.id} style={{ transform: `translateX(${offset}px)` }} className="flex flex-col items-center">
                          <div
                            role="img"
                            aria-label={`${pick(p.titleKo, p.title)} (${tr("준비 중")})`}
                            title={`${pick(p.titleKo, p.title)} · ${tr("준비 중")}`}
                            className="grid size-[60px] place-items-center rounded-full border-2 border-dashed border-[var(--border)] text-[var(--muted)] opacity-70"
                          >
                            <LessonIcon kind={p.kind} size={24} />
                          </div>
                          <span className="mt-1 max-w-[9rem] truncate text-[11px] font-bold text-[var(--muted)]">{pick(p.titleKo, p.title)} · {tr("준비 중")}</span>
                        </div>
                      );
                    }
                    const id = l.id;
                    const rec = state.lessons[id];
                    const can = isLessonUnlocked(state, id);
                    const done = rec?.passed;
                    const current = next?.id === id;
                    return (
                      <div key={id} style={{ transform: `translateX(${offset}px)` }} className="relative">
                        {current && <span className="animate-rise absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-black text-[var(--accent)]">START</span>}
                        <button
                          onClick={() => setOpen(l)}
                          aria-label={`${pick(l.titleKo, l.title)} ${done ? tr("(완료)") : can ? "" : tr("(잠김)")}`}
                          className={cn(
                            "grid size-[72px] place-items-center rounded-full border-b-[6px] transition active:translate-y-1 active:border-b-2",
                            done ? "border-amber-500 bg-gold text-white" : can ? "border-black/20 bg-[var(--accent)] text-white" : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)]",
                            current && "ring-8 ring-sky-200 dark:ring-navy-700",
                          )}
                        >
                          {done ? (l.kind === "exam" ? <Star size={30} className="fill-white" /> : <Check size={32} strokeWidth={3} />) : can ? <LessonIcon kind={l.kind} size={30} /> : <Lock size={26} />}
                        </button>
                      </div>
                    );
                  })}
                </div>
                {authored && !unlocked && <p className="keep-all -mt-2 mb-2 text-center text-sm text-[var(--muted)]">{tr("이전 단원을 마치면 열려요.")}</p>}
              </section>
            );
          })}
        </div>
      </div>

      {/* Right column: goals */}
      <aside className="flex flex-col gap-4 lg:sticky lg:top-20 lg:self-start">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <p className="font-extrabold">{tr("레벨 {n}", { n: lv.level })}</p>
            <p className="text-sm font-bold text-[var(--muted)]">{lv.into} / {lv.needed} XP</p>
          </div>
          <Progress value={lv.into} max={lv.needed} className="mt-2" label={tr("다음 레벨까지")} />
          <p className="mt-2 text-sm text-[var(--muted)]">{tr("총")} <IconText text="⭐" /> {state.xp.toLocaleString()} XP</p>
        </Card>
        <Card className="p-4">
          <SectionTitle action={<span className="text-sm font-bold text-[var(--muted)]">{state.daily.xp}/{state.profile.dailyGoalXp} XP</span>}>{tr("오늘의 목표")}</SectionTitle>
          <Progress value={state.daily.xp} max={state.profile.dailyGoalXp} color="var(--color-gold)" label={tr("하루 XP 목표")} />
          <ul className="mt-4 flex flex-col gap-3">
            {quests.map((q) => (
              <li key={q.id}>
                <div className="mb-1 flex items-center justify-between text-sm font-bold">
                  <span className={cn(q.done && "text-mint")}>{q.done && <><IconText text="✓" /> </>}{tr(q.label)}</span>
                  <span className="text-[var(--muted)]">{q.progress}/{q.target}</span>
                </div>
                <Progress value={q.progress} max={q.target} color={q.done ? "var(--color-mint)" : "var(--accent)"} className="h-2.5" label={tr(q.label)} />
              </li>
            ))}
          </ul>
          <p className="keep-all mt-3 text-xs text-[var(--muted)]"><IconText size={13} text={tr("퀘스트마다 🐟10, 세 개 모두 완료하면 +50 XP와 🐟20을 더 받아요.")} /></p>
        </Card>
      </aside>

      <Modal open={!!open} onClose={() => setOpen(null)} title={open ? pick(open.titleKo, open.title) : ""}>
        {open && <LessonPreview lesson={open} onClose={() => setOpen(null)} />}
      </Modal>
    </div>
  );
}

function LessonPreview({ lesson }: { lesson: Lesson; onClose: () => void }) {
  const { state } = useStore();
  const can = isLessonUnlocked(state, lesson.id);
  const rec = state.lessons[lesson.id];
  const xp = lesson.kind === "exam" ? 100 : lesson.kind === "grammar" || lesson.kind === "pronunciation" ? 25 : 20;
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <Pill className="bg-sky-100 text-sky-700 dark:bg-navy-800 dark:text-sky-300">{tr(KIND_META[lesson.kind].label)}</Pill>
        <Pill className="bg-[var(--surface-2)] text-[var(--muted)]">{tr("난이도")} {"●".repeat(lesson.difficulty)}{"○".repeat(5 - lesson.difficulty)}</Pill>
        <Pill className="bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">+{xp} XP</Pill>
        <Pill className="bg-[var(--surface-2)] text-[var(--muted)]">{tr("{n}문제", { n: lesson.exercises.length })}</Pill>
      </div>
      <p className="mt-3 text-sm font-bold text-[var(--muted)]">{lesson.title}</p>
      <p className="keep-all mt-2">{lesson.objective}</p>
      <p className="mt-2 text-sm text-[var(--muted)]">{tr("통과 기준: 정답률 {n}% 이상", { n: Math.round(lesson.passAccuracy * 100) })}</p>
      {rec && <p className="mt-1 text-sm text-[var(--muted)]">{tr("최고 정답률 {pct}% · 시도 {n}회", { pct: Math.round(rec.bestAccuracy * 100), n: rec.attempts })}</p>}
      <div className="mt-5 flex flex-col gap-2">
        {can ? (
          <ButtonLink href={`/lesson/${lesson.id}`}>{rec?.passed ? tr("다시 학습하기") : tr("시작하기")}</ButtonLink>
        ) : (
          <p className="rounded-2xl bg-[var(--surface-2)] p-3 text-center text-sm font-bold text-[var(--muted)]">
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
