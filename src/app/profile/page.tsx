"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { LogIn, LogOut, Pencil, Snowflake } from "lucide-react";
import { useStore } from "@/lib/store";
import { ACHIEVEMENTS, shopItemById } from "@/lib/catalog";
import { achievementStats, chooseLevel, weakestTags } from "@/lib/progress";
import { dayKey, levelFromXp, displayStreak } from "@/lib/gamification";
import { isMastered } from "@/lib/srs";
import { skillOfTag, tagLabel, lessonForTag } from "@/lib/tags";
import { courses, lessonById } from "@/content/courses";
import type { CEFR } from "@/content/types";
import { Button, Card, Icon, Modal, Progress, SectionTitle, Spinner, cn } from "@/components/ui";
import { DayBars, PercentBars } from "@/components/profile/Charts";
import { LANGUAGES, getLang, pick, tr, type Lang } from "@/lib/i18n";
import { DEFAULT_AVATAR, ItemArt } from "@/components/art";
import { PenRing } from "@/components/pen";

const SKILLS: { id: "grammar" | "vocabulary" | "pronunciation" | "reading" | "listening" | "writing" | "speaking"; label: string }[] = [
  { id: "grammar", label: "문법" },
  { id: "vocabulary", label: "어휘" },
  { id: "pronunciation", label: "발음" },
  { id: "reading", label: "읽기" },
  { id: "listening", label: "듣기" },
  { id: "writing", label: "쓰기" },
  { id: "speaking", label: "말하기" },
];

function lastDays(n: number, end = new Date()) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(end);
    d.setDate(d.getDate() - (n - 1 - i));
    return { key: dayKey(d), label: `${d.getMonth() + 1}/${d.getDate()} ${new Intl.DateTimeFormat(getLang(), { weekday: "narrow" }).format(d)}` };
  });
}

function fmtMinutes(sec: number) {
  const m = Math.round(sec / 60);
  return m >= 60 ? tr("{h}시간 {m}분", { h: Math.floor(m / 60), m: m % 60 }) : tr("{m}분", { m });
}

export default function ProfilePage() {
  const { ready, state, update, session, cloud, signOut, resetProgress } = useStore();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(state.profile.displayName);
  const [confirmReset, setConfirmReset] = useState(false);
  const [notifMsg, setNotifMsg] = useState<string | null>(null);
  useEffect(() => setName(state.profile.displayName), [state.profile.displayName]);

  const stats = useMemo(() => {
    const week = lastDays(7);
    const prevWeek = lastDays(7, new Date(Date.now() - 7 * 86_400_000));
    const sum = (days: { key: string }[], f: "xp" | "seconds" | "lessons" | "correct" | "total") => days.reduce((a, d) => a + (state.activity[d.key]?.[f] ?? 0), 0);
    const skill = SKILLS.map((s) => {
      let c = 0, t = 0;
      for (const [tag, v] of Object.entries(state.skills)) if (skillOfTag(tag) === s.id) { c += v.correct; t += v.total; }
      return { label: tr(s.label), pct: t ? Math.round((c / t) * 100) : null, detail: tr("{n}문제", { n: t }) };
    });
    const totalAnswers = Object.values(state.activity).reduce((a, d) => ({ c: a.c + d.correct, t: a.t + d.total }), { c: 0, t: 0 });
    const totalSeconds = Object.values(state.activity).reduce((a, d) => a + d.seconds, 0);
    const grammarTopics = new Set(Object.keys(state.skills).filter((t) => t.startsWith("grammar:")));
    const masteredGrammar = [...grammarTopics].filter((t) => state.skills[t].total >= 3 && state.skills[t].correct / state.skills[t].total >= 0.8).length;
    const pronLessons = Object.keys(state.lessons).filter((id) => lessonById[id]?.kind === "pronunciation" && state.lessons[id].passed).length;
    const vocabMastered = state.notebook.filter((id) => state.srs[`vocab:${id}`] && isMastered(state.srs[`vocab:${id}`])).length;
    return {
      week, weekXp: sum(week, "xp"), prevXp: sum(prevWeek, "xp"),
      weekLessons: sum(week, "lessons"), prevLessons: sum(prevWeek, "lessons"),
      weekAcc: sum(week, "total") ? Math.round((sum(week, "correct") / sum(week, "total")) * 100) : null,
      prevAcc: sum(prevWeek, "total") ? Math.round((sum(prevWeek, "correct") / sum(prevWeek, "total")) * 100) : null,
      weekSeconds: sum(week, "seconds"),
      skill, accuracy: totalAnswers.t ? Math.round((totalAnswers.c / totalAnswers.t) * 100) : null, totalSeconds,
      grammarTopics: grammarTopics.size, masteredGrammar, pronLessons, vocabMastered,
    };
  }, [state]);

  if (!ready) return <Spinner />;

  const lv = levelFromXp(state.xp);
  const ach = achievementStats(state);
  const streak = displayStreak(state.streak, dayKey());
  const eq = state.inventory.equipped;
  const lessonsDone = Object.values(state.lessons).filter((l) => l.passed).length;
  const weak = weakestTags(state, 3);
  const setProfile = (p: Partial<typeof state.profile>) => update((s) => ({ ...s, profile: { ...s.profile, ...p } }));
  const trend = (a: number | null, b: number | null) => (a === null || b === null ? "" : a > b ? "▲" : a < b ? "▼" : "＝");

  const toggleNotifications = async () => {
    if (state.profile.notifications) return setProfile({ notifications: false });
    if (!("Notification" in window)) return setNotifMsg(tr("이 브라우저는 알림을 지원하지 않아요."));
    const p = await Notification.requestPermission();
    if (p === "granted") {
      setProfile({ notifications: true });
      setNotifMsg(tr("켜졌어요. 저녁 8시 이후 FluentPath를 열었을 때 오늘 학습하지 않았다면 알림을 보내요. (앱을 닫은 상태의 푸시 알림은 아직 지원하지 않아요.)"));
    } else setNotifMsg(tr("알림 권한이 거부되었어요. 브라우저 설정에서 허용할 수 있어요."));
  };

  return (
    <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[320px_1fr] lg:gap-10">
      <div className="flex flex-col gap-5">
        <Card className="overflow-hidden">
          <div className="relative h-28" style={{ background: shopItemById[eq.background]?.value }}>
            <div className="absolute -bottom-10 left-5 grid size-20 place-items-center rounded-full border-4 border-[var(--surface)] bg-[var(--surface)] text-5xl">
              <span className="grid size-full place-items-center overflow-hidden rounded-full"><ItemArt item={shopItemById[eq.avatar]} size={eq.avatar === DEFAULT_AVATAR ? 72 : 44} seed={state.profile.displayName} /></span>
              {eq.accessory && <span className="absolute -right-2 -top-3 grid size-10 place-items-center rounded-full bg-[var(--surface)] text-3xl shadow"><ItemArt item={shopItemById[eq.accessory]} size={26} /></span>}
            </div>
          </div>
          <div className="px-5 pb-5 pt-12">
            {editing ? (
              <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setProfile({ displayName: name.trim() || "Learner" }); setEditing(false); }}>
                <input value={name} onChange={(e) => setName(e.target.value.slice(0, 24))} className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-bold" autoFocus />
                <Button className="!px-3 !py-1">{tr("저장")}</Button>
              </form>
            ) : (
              <button onClick={() => setEditing(true)} className="flex items-center gap-2 text-2xl font-black">{state.profile.displayName} <Pencil size={16} className="text-[var(--muted)]" /></button>
            )}
            <p className="text-sm text-[var(--muted)]">{session ? session.user.email : tr("게스트 · 이 기기에만 저장")}</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="rounded-xl bg-[var(--accent)] px-2 py-0.5 text-sm font-bold text-[var(--on-accent)]">{state.profile.cefr}</span>
              <span className="font-extrabold">{tr("레벨 {n}", { n: lv.level })}</span>
            </div>
            <Progress value={lv.into} max={lv.needed} className="mt-2" label={tr("다음 레벨까지")} />
            <p className="mt-1 text-xs text-[var(--muted)]">{tr("다음 레벨까지")} {lv.needed - lv.into} XP</p>
          </div>
        </Card>

        <dl className="border-t border-[var(--text)]">
          {[
            { v: streak.value, l: tr("현재 스트릭") },
            { v: state.xp.toLocaleString(), l: tr("총 XP") },
            { v: lessonsDone, l: tr("완료한 레슨") },
            { v: state.notebook.length, l: tr("학습한 단어") },
            { v: stats.accuracy === null ? "–" : `${stats.accuracy}%`, l: tr("전체 정답률") },
            { v: fmtMinutes(stats.totalSeconds), l: tr("총 학습 시간") },
          ].map((s) => (
            <div key={s.l} className="flex items-baseline justify-between gap-3 border-b border-[var(--border)] py-2">
              <dt className="text-[var(--muted)]">{s.l}</dt>
              <dd className="font-display text-xl font-bold tabular-nums">{s.v}</dd>
            </div>
          ))}
        </dl>
        <p className="flex items-center gap-1.5 text-sm text-[var(--muted)]"><Snowflake size={16} /> {tr("스트릭 보호 {n}개 · 최장 스트릭 {d}일", { n: state.streak.freezes, d: state.streak.longest })}</p>

        <Card className="p-5">
          <SectionTitle>{tr("설정")}</SectionTitle>
          <div className="flex flex-col gap-4 text-sm">
            <label className="flex items-center justify-between gap-3 font-bold">
              <span className="flex items-center gap-1.5">{tr("앱 언어")}</span>
              <select value={state.profile.uiLang ?? "ko"} onChange={(e) => setProfile({ uiLang: e.target.value as Lang })} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2 py-1">
                {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.native}</option>)}
              </select>
            </label>
            <label className="flex items-center justify-between gap-3 font-bold">
              {tr("화면 모드")}
              <select value={state.profile.theme} onChange={(e) => setProfile({ theme: e.target.value as "light" })} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2 py-1">
                <option value="system">{tr("시스템 설정")}</option><option value="light">{tr("라이트")}</option><option value="dark">{tr("다크")}</option>
              </select>
            </label>
            <label className="flex items-center justify-between gap-3 font-bold">
              {tr("현재 레벨")}
              <select value={state.profile.cefr} onChange={(e) => update((s) => chooseLevel(s, e.target.value as CEFR))} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2 py-1">
                {courses.map((c) => <option key={c.level} value={c.level}>{c.level} {pick(c.nameKo, c.name)}</option>)}
              </select>
            </label>
            <Link href="/placement" className="font-bold text-[var(--accent-ink)] underline">{tr("레벨 테스트 보기")}</Link>
            <label className="flex items-center justify-between gap-3 font-bold">
              {tr("하루 목표")}
              <select value={state.profile.dailyGoalXp} onChange={(e) => setProfile({ dailyGoalXp: Number(e.target.value) })} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2 py-1">
                {[30, 50, 100, 150].map((x) => <option key={x} value={x}>{x} XP</option>)}
              </select>
            </label>
            <Toggle label={tr("도전 모드 (일반 레슨에서도 하트 사용)")} on={state.profile.challengeMode} onChange={(v) => setProfile({ challengeMode: v })} />
            <Toggle label={tr("랭킹 비공개 (친구에게만 표시)")} on={state.profile.leaderboardPrivate} onChange={(v) => setProfile({ leaderboardPrivate: v })} />
            <Toggle label={tr("스트릭 알림")} on={state.profile.notifications} onChange={toggleNotifications} />
            {notifMsg && <p className="keep-all text-xs text-[var(--muted)]">{notifMsg}</p>}
            <div className="border-t border-[var(--border)] pt-4">
              {session ? (
                <Button variant="secondary" className="w-full" onClick={signOut}><LogOut size={18} /> {tr("로그아웃")}</Button>
              ) : cloud ? (
                <Link href="/login" className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-5 py-3 font-bold text-[var(--on-accent)]"><LogIn size={18} /> {tr("로그인 / 계정 만들기")}</Link>
              ) : (
                <p className="keep-all text-xs text-[var(--muted)]">{tr("이 버전은 계정 서버가 아직 연결되지 않아 진도가 이 브라우저에만 저장돼요.")}</p>
              )}
              <button onClick={() => setConfirmReset(true)} className="mt-3 w-full text-xs font-bold text-coral underline">{tr("학습 기록 초기화")}</button>
            </div>
          </div>
        </Card>
      </div>

      <div className="flex min-w-0 flex-col gap-9">
        <section className="border-t border-[var(--text)] pt-4">
          <SectionTitle action={<span className="text-sm font-bold text-[var(--muted)]">{tr("이번 주")} {stats.weekXp.toLocaleString()} XP</span>}>{tr("최근 7일 학습 (XP)")}</SectionTitle>
          <DayBars data={stats.week.map((d) => ({ ...d, value: state.activity[d.key]?.xp ?? 0 }))} unit=" XP" label={tr("최근 7일 XP")} />
        </section>

        <section className="border-t border-[var(--text)] pt-4">
          <SectionTitle>{tr("주간 리포트")}</SectionTitle>
          <div className="grid grid-cols-3 divide-x divide-[var(--border)] text-center">
            <div className="px-2"><p className="text-xs font-bold text-[var(--muted)]">XP</p><p className="font-display text-2xl font-bold tabular-nums">{stats.weekXp} <span className="text-sm">{trend(stats.weekXp, stats.prevXp)}</span></p><p className="text-xs text-[var(--muted)]">{tr("지난주")} {stats.prevXp}</p></div>
            <div className="px-2"><p className="text-xs font-bold text-[var(--muted)]">{tr("레슨")}</p><p className="font-display text-2xl font-bold tabular-nums">{stats.weekLessons} <span className="text-sm">{trend(stats.weekLessons, stats.prevLessons)}</span></p><p className="text-xs text-[var(--muted)]">{tr("지난주")} {stats.prevLessons}</p></div>
            <div className="px-2"><p className="text-xs font-bold text-[var(--muted)]">{tr("정답률")}</p><p className="font-display text-2xl font-bold tabular-nums">{stats.weekAcc ?? "–"}{stats.weekAcc !== null && "%"} <span className="text-sm">{trend(stats.weekAcc, stats.prevAcc)}</span></p><p className="text-xs text-[var(--muted)]">{tr("지난주")} {stats.prevAcc ?? "–"}{stats.prevAcc !== null && "%"}</p></div>
          </div>
          <p className="mt-3 text-sm">{tr("이번 주 학습 시간")}: <b>{fmtMinutes(stats.weekSeconds)}</b></p>
          {weak.length > 0 ? (
            <div className="mt-3 text-sm">
              <p className="font-bold">{tr("아직 어려운 부분")}</p>
              <ul className="mt-1 list-disc pl-5">
                {weak.map((w) => {
                  const lid = lessonForTag(w.tag);
                  return <li key={w.tag}>{tagLabel(w.tag)} ({Math.round(w.accuracy * 100)}%){lid && <> → <Link className="font-bold text-[var(--accent-ink)] underline" href={`/lesson/${lid}?study=1`}>{pick(lessonById[lid].titleKo, lessonById[lid].title)}</Link></>}</li>;
                })}
              </ul>
            </div>
          ) : (
            <p className="keep-all mt-3 text-sm text-[var(--muted)]">{tr("문제를 더 풀면 약점과 다음에 공부할 레슨을 추천해 드려요.")}</p>
          )}
        </section>

        <section className="border-t border-[var(--text)] pt-4">
          <SectionTitle>{tr("영역별 정답률")}</SectionTitle>
          <PercentBars rows={stats.skill} />
          <div className="mt-4 grid grid-cols-3 gap-3 text-center text-sm">
            <div><p className="text-lg font-black">{stats.masteredGrammar}/{stats.grammarTopics}</p><p className="text-xs text-[var(--muted)]">{tr("숙달한 문법 항목")}</p></div>
            <div><p className="text-lg font-black">{stats.pronLessons}</p><p className="text-xs text-[var(--muted)]">{tr("완료한 발음 레슨")}</p></div>
            <div><p className="text-lg font-black">{stats.vocabMastered}</p><p className="text-xs text-[var(--muted)]">{tr("숙달한 단어")}</p></div>
          </div>
        </section>

        <section className="border-t border-[var(--text)] pt-4">
          <SectionTitle action={<span className="text-sm font-bold text-[var(--muted)]">{Object.keys(state.achievements).length}/{ACHIEVEMENTS.length}</span>}>{tr("업적")}</SectionTitle>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {ACHIEVEMENTS.map((a) => {
              const got = !!state.achievements[a.id];
              const v = Math.min(a.value(ach), a.target);
              return (
                <li key={a.id} className="flex items-start gap-3 border-t border-[var(--border)] pt-3">
                  <span className={cn("relative grid size-11 shrink-0 place-items-center", got ? "text-[var(--text)]" : "text-[var(--muted)] opacity-60")}>
                    <Icon name={a.icon} size={22} />
                    {got && <PenRing className="absolute inset-0 size-11 text-coral" width={3.5} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-extrabold">{pick(a.titleKo, a.title)} {pick(" ", "") && <span className="text-xs font-bold text-[var(--muted)]">{a.title}</span>}</p>
                    <p className="keep-all text-xs text-[var(--muted)]">{tr(a.description)}</p>
                    {!got && <Progress value={v} max={a.target} className="mt-1 h-2" label={pick(a.titleKo, a.title)} />}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <Modal open={confirmReset} onClose={() => setConfirmReset(false)} title={tr("학습 기록 초기화")}>
        <p className="keep-all">{tr("XP, 코인, 스트릭, 레슨 기록, 단어장, 복습 일정이 모두 삭제돼요. 되돌릴 수 없습니다.")}</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button variant="secondary" onClick={() => setConfirmReset(false)}>{tr("취소")}</Button>
          <Button variant="danger" onClick={() => { resetProgress(); setConfirmReset(false); }}>{tr("초기화")}</Button>
        </div>
      </Modal>
    </div>
  );
}

function Toggle({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 font-bold">
      <span className="keep-all">{label}</span>
      <button type="button" role="switch" aria-checked={on} onClick={() => onChange(!on)} className={cn("relative h-7 w-12 shrink-0 rounded-full transition", on ? "bg-[var(--accent)]" : "bg-[var(--border)]")}>
        <span className={cn("absolute top-1 size-5 rounded-full bg-white transition-all", on ? "left-6" : "left-1")} />
      </button>
    </label>
  );
}
