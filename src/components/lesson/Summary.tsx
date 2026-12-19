"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Award, Flame, Target, Zap, TrendingUp } from "lucide-react";
import type { LessonSummary } from "@/lib/progress";
import { ACHIEVEMENTS, shopItemById } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import { lessonForTag, tagLabel } from "@/lib/tags";
import { lessonById } from "@/content/courses";
import { Button, ButtonLink, cn } from "@/components/ui";
import { pick, tr } from "@/lib/i18n";
import { Coin, Doodle, IconText } from "@/components/art";
import { Fish, PartyPopper, Sparkles, Star } from "lucide-react";

function Confetti({ i, size }: { i: number; size: number }) {
  const colors = ["text-gold", "text-coral", "text-sky-500", "text-mint"];
  const c = colors[i % 4];
  return i % 3 === 0 ? <PartyPopper size={size} className={c} /> : i % 3 === 1 ? <Star size={size} className={`fill-current ${c}`} /> : <Sparkles size={size} className={`fill-current ${c}`} />;
}

function Celebration({ emoji }: { emoji: string }) {
  const pieces = useMemo(
    () => Array.from({ length: 28 }, (_, i) => ({ left: (i * 37) % 100, delay: (i % 7) * 0.18, dur: 2.2 + ((i * 13) % 10) / 10, size: 18 + ((i * 7) % 14) })),
    [],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {pieces.map((p, i) => (
        <span key={i} className="absolute -top-10" style={{ left: `${p.left}%`, fontSize: p.size, animation: `fall ${p.dur}s ${p.delay}s ease-in forwards` }}>
          {emoji === "🎉" ? <Confetti i={i} size={p.size} /> : emoji === "🐠" ? <Fish size={p.size} className={["text-sky-500", "text-sky-300", "text-coral"][i % 3]} /> : emoji === "🎆" ? <Sparkles size={p.size} className={["fill-gold text-amber-500", "fill-coral text-coral", "fill-sky-400 text-sky-500"][i % 3]} /> : emoji}
        </span>
      ))}
    </div>
  );
}

export function SummaryScreen({
  summary, tally, title, passAccuracy, onRetry, continueHref = "/",
}: {
  summary: LessonSummary | null;
  tally: { correct: number; total: number; missedTags: string[] };
  title: string;
  passAccuracy?: number;
  onRetry?: () => void;
  continueHref?: string;
}) {
  const { state } = useStore();
  const accuracy = tally.total ? Math.round((tally.correct / tally.total) * 100) : 0;
  const passed = summary?.passed ?? false;
  const anim = shopItemById[state.inventory.equipped.animation]?.value ?? "🎉";

  // Repeated-mistake detection: tags missed in this session that are weak overall.
  const weak = useMemo(() => {
    const counts = new Map<string, number>();
    for (const t of tally.missedTags) counts.set(t, (counts.get(t) ?? 0) + 1);
    return [...counts.keys()]
      .filter((t) => !["reading", "listening", "speaking", "writing"].includes(t))
      .map((t) => {
        const s = state.skills[t];
        return { tag: t, misses: counts.get(t)!, acc: s ? s.correct / s.total : 1, total: s?.total ?? 0 };
      })
      .filter((w) => w.misses >= 2 || (w.total >= 3 && w.acc < 0.6))
      .sort((a, b) => a.acc - b.acc)
      .slice(0, 2);
  }, [tally.missedTags, state.skills]);

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center py-10 text-center">
      {passed && <Celebration emoji={anim} />}
      <div className="relative z-10 w-full max-w-md">
        <Doodle name={passed ? (summary?.perfect ? "loving" : "jumping") : "meditating"} className="animate-pop mx-auto h-44 w-60" />
        <h1 className="mt-3 text-3xl font-black">{passed ? (summary?.perfect ? tr("완벽해요!") : tr("레슨 완료!")) : tr("조금만 더!")}</h1>
        <p className="mt-1 font-bold text-[var(--muted)]">{title}</p>
        {!passed && passAccuracy !== undefined && (
          <p className="keep-all mt-2 text-sm">{tr("통과 기준은 정답률 {n}%예요. 틀린 문제는 복습 목록에 추가되었으니, 설명을 다시 보고 도전해 보세요.", { n: Math.round(passAccuracy * 100) })}</p>
        )}

        <div className="mt-6 grid grid-cols-3 gap-3">
          <Stat icon={<Zap size={18} />} label="XP" value={`+${summary?.xp ?? 0}`} color="bg-gold" />
          <Stat icon={<Target size={18} />} label={tr("정답률")} value={`${accuracy}%`} color={accuracy >= 80 ? "bg-mint" : "bg-coral"} />
          <Stat icon={<Coin size={14} className="text-white" />} label={tr("코인")} value={`+${summary?.coins ?? 0}`} color="bg-sky-500" />
        </div>

        {summary?.levelUp && (
          <div className="animate-pop mt-4 rounded-2xl bg-gradient-to-r from-sky-400 to-violet-500 p-4 font-black text-white">
            <TrendingUp className="mx-auto" /> {tr("레벨 업! 이제 레벨 {n}이에요", { n: summary.levelUp })}
          </div>
        )}
        {passed && summary && summary.streak > 0 && (
          <p className="mt-4 flex items-center justify-center gap-1 font-black text-orange-500"><Flame className="fill-orange-400" /> {tr("{n}일 연속 학습", { n: summary.streak })}{summary.streakMilestone ? ` ${tr("달성!")}` : ""}</p>
        )}
        {summary?.achievements.map((id) => {
          const a = ACHIEVEMENTS.find((x) => x.id === id)!;
          return (
            <div key={id} className="animate-pop mt-3 flex items-center gap-3 rounded-2xl border-2 border-gold bg-amber-50 p-3 text-left dark:bg-amber-950/30">
              <Award className="shrink-0 text-gold" size={30} />
              <div><p className="font-black">{tr("업적 달성")}: {pick(a.titleKo, a.title)}</p><p className="text-sm text-[var(--muted)]">{tr(a.description)} (+25 <Coin size={13} />)</p></div>
            </div>
          );
        })}
        {summary?.notes.map((n) => <p key={n} className="mt-2 text-sm font-bold text-[var(--muted)]"><IconText size={14} text={n} /></p>)}

        {weak.length > 0 && (
          <div className="mt-5 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] p-4 text-left">
            <p className="font-black">{tr("반복되는 실수를 발견했어요")}</p>
            {weak.map((w) => {
              const lid = lessonForTag(w.tag);
              return (
                <div key={w.tag} className="mt-2 flex items-center justify-between gap-2 text-sm">
                  <span className="keep-all"><b>{tagLabel(w.tag)}</b> · {tr("누적 정답률")} {Math.round(w.acc * 100)}%</span>
                  {lid && <Link href={`/lesson/${lid}?study=1`} className="shrink-0 font-bold text-[var(--accent)] underline">{tr("{title} 복습", { title: pick(lessonById[lid].titleKo, lessonById[lid].title) })}</Link>}
                </div>
              );
            })}
            <Link href="/session/weak" className="mt-3 block font-bold text-[var(--accent)]">{tr("약점 집중 연습")} →</Link>
          </div>
        )}

        <div className="mt-8 grid gap-2">
          <ButtonLink href={continueHref}>{tr("계속하기")}</ButtonLink>
          {onRetry && <Button variant="secondary" onClick={onRetry}>{tr("다시 하기")}</Button>}
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  return (
    <div className={cn("animate-rise overflow-hidden rounded-2xl border-2 border-[var(--border)]")}>
      <p className={cn("flex items-center justify-center gap-1 py-1 text-xs font-black text-white", color)}>{icon}{label}</p>
      <p className="bg-[var(--surface)] py-3 text-2xl font-black">{value}</p>
    </div>
  );
}
