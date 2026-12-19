"use client";

import Link from "next/link";
import { BookMarked, ChevronRight, Dumbbell, Heart, Mic, PenLine, RotateCcw, ScanText, Target, XCircle } from "lucide-react";
import { useStore } from "@/lib/store";
import { dueItems, upcoming } from "@/lib/srs";
import { weakestTags } from "@/lib/progress";
import { lessonForTag, tagLabel } from "@/lib/tags";
import { currentHearts, MAX_HEARTS } from "@/lib/gamification";
import { lessonById } from "@/content/courses";
import { Card, Empty, Progress, SectionTitle, Spinner, cn } from "@/components/ui";
import { useNow } from "@/components/AppShell";
import { pick, tr } from "@/lib/i18n";

function Tile({ href, icon, title, desc, badge, tone = "sky" }: { href: string; icon: React.ReactNode; title: string; desc: string; badge?: string | number; tone?: "sky" | "coral" | "gold" | "mint" | "violet" }) {
  const tones = { sky: "bg-sky-100 text-sky-600 dark:bg-navy-800 dark:text-sky-300", coral: "bg-red-100 text-coral dark:bg-red-950/40", gold: "bg-amber-100 text-amber-600 dark:bg-amber-950/40", mint: "bg-emerald-100 text-mint dark:bg-emerald-950/40", violet: "bg-violet-100 text-violet-600 dark:bg-violet-950/40 dark:text-violet-300" };
  return (
    <Link href={href} className="group">
      <Card className="flex h-full items-center gap-3 p-4 transition group-hover:-translate-y-0.5 group-hover:border-[var(--accent)]">
        <span className={cn("grid size-12 shrink-0 place-items-center rounded-2xl", tones[tone])}>{icon}</span>
        <span className="min-w-0 flex-1">
          <span className="block font-extrabold">{title}</span>
          <span className="keep-all block text-sm text-[var(--muted)]">{desc}</span>
        </span>
        {badge !== undefined && <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-sm font-black text-white">{badge}</span>}
        <ChevronRight size={18} className="text-[var(--muted)]" />
      </Card>
    </Link>
  );
}

export default function PracticePage() {
  const { ready, state } = useStore();
  const now = useNow(15_000);
  if (!ready) return <Spinner />;

  const due = dueItems(state.srs, now).length;
  const weak = weakestTags(state, 5);
  const missedCount = Object.keys(state.missed).length;
  const buckets = upcoming(state.srs, now);
  const hearts = currentHearts(state.hearts, now);

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-1 text-2xl font-black">{tr("연습")}</h1>
      <p className="keep-all mb-6 text-[var(--muted)]">{tr("복습은 하트를 쓰지 않아요. 복습을 마치면 하트 1개를 돌려받습니다.")}</p>

      <div className="grid gap-3 sm:grid-cols-2">
        <Tile href="/session/review" icon={<RotateCcw />} title={tr("간격 반복 복습")} desc={due ? tr("잊어버리기 전에 지금 복습하세요") : tr("지금은 복습할 항목이 없어요")} badge={due || undefined} tone="gold" />
        <Tile href="/session/weak" icon={<Target />} title={tr("약점 집중 연습")} desc={tr("정답률이 낮은 문법·어휘만 모아서")} tone="coral" />
        <Tile href="/session/mistakes" icon={<XCircle />} title={tr("자주 틀린 문제")} desc={tr("틀린 적 있는 문제 {n}개", { n: missedCount })} tone="coral" />
        <Tile href="/session/free" icon={<Dumbbell />} title={tr("자유 연습")} desc={tr("통과한 레슨에서 무작위로, 하트 없이")} tone="mint" />
        <Tile href="/notebook" icon={<BookMarked />} title={tr("단어장")} desc={`${tr("저장된 단어 {n}개", { n: state.notebook.length })} · ${tr("플래시카드")}`} tone="sky" />
        <Tile href="/pronunciation" icon={<Mic />} title={tr("발음 연구실")} desc={tr("소리별 연습, 녹음하고 비교하기")} tone="violet" />
        <Tile href="/tutor?mode=analyze" icon={<ScanText />} title={tr("문장 분석기")} desc={tr("영어 문장을 구조별로 한국어 해설")} tone="sky" />
        <Tile href="/tutor?mode=writing" icon={<PenLine />} title={tr("쓰기 연구실")} desc={tr("글을 쓰면 첨삭과 점수를 받아요")} tone="violet" />
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card className="p-5">
          <SectionTitle>{tr("가장 약한 부분")}</SectionTitle>
          {weak.length === 0 ? (
            <p className="keep-all text-sm text-[var(--muted)]">{tr("같은 유형을 3문제 이상 풀면 약점을 분석해 드려요.")}</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {weak.map((w) => {
                const lid = lessonForTag(w.tag);
                return (
                  <li key={w.tag}>
                    <div className="mb-1 flex items-center justify-between gap-2 text-sm">
                      <span className="font-bold">{tagLabel(w.tag)}</span>
                      <span className="text-[var(--muted)]">{Math.round(w.accuracy * 100)}% · {tr("{n}문제", { n: w.total })}</span>
                    </div>
                    <Progress value={w.accuracy * 100} max={100} color={w.accuracy < 0.5 ? "var(--color-coral)" : "var(--color-gold)"} className="h-2" label={tagLabel(w.tag)} />
                    {lid && <Link href={`/lesson/${lid}?study=1`} className="mt-1 inline-block text-xs font-bold text-[var(--accent)]">{tr("추천: {title} 설명 다시 보기 →", { title: pick(lessonById[lid].titleKo, lessonById[lid].title) })}</Link>}
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <Card className="p-5">
          <SectionTitle>{tr("다가오는 복습")}</SectionTitle>
          {Object.keys(state.srs).length === 0 ? (
            <Empty icon="CalendarCheck" doodle="meditating" title={tr("아직 복습 일정이 없어요")} body={tr("레슨을 완료하면 학습한 단어와 틀린 문제가 1·3·7·14·30일 간격으로 다시 나타나요.")} />
          ) : (
            <ul className="grid gap-2">
              {buckets.map((b) => (
                <li key={b.label} className="flex items-center gap-3 text-sm">
                  <span className="w-16 font-bold">{tr(b.label)}</span>
                  <Progress value={b.count} max={Math.max(...buckets.map((x) => x.count), 1)} className="h-2.5" label={tr(b.label)} />
                  <span className="w-6 text-right font-bold">{b.count}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-5 md:col-span-2">
          <SectionTitle>{tr("하트")}</SectionTitle>
          <div className="flex items-center gap-1">
            {Array.from({ length: MAX_HEARTS }, (_, i) => <Heart key={i} size={28} className={i < hearts.count ? "fill-berry text-berry" : "text-[var(--border)]"} />)}
          </div>
          <p className="keep-all mt-2 text-sm text-[var(--muted)]">
            {tr("하트는 단원 시험(그리고 프로필에서 켤 수 있는 도전 모드)에서만 줄어요. 일반 레슨과 모든 연습은 하트 없이 할 수 있어요.")}
            {hearts.nextInMs && ` ${tr("다음 하트까지 약 {n}분.", { n: Math.ceil(hearts.nextInMs / 60000) })}`}
          </p>
        </Card>
      </div>
    </div>
  );
}
