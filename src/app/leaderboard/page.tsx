"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Copy, Shield, UserPlus, Users } from "lucide-react";
import { useStore } from "@/lib/store";
import { supabase } from "@/lib/supabase";
import { DEMOTE_BOTTOM, LEAGUE_KO, PROMOTE_TOP, weekKey } from "@/lib/gamification";
import { shopItemById } from "@/lib/catalog";
import { Button, ButtonLink, Card, Empty, Spinner, cn } from "@/components/ui";
import { tr } from "@/lib/i18n";
import { IconText, ItemArt } from "@/components/art";

interface Row { user_id: string; display_name: string; avatar: string | null; xp: number; is_me: boolean }
interface Board { league: number; rows: Row[]; friend_code: string | null; last_result: string | null }

const LEAGUE_COLORS = ["#c47a3d", "#9aa7b8", "#f2b51d", "#2f6fed", "#e0344f", "#1fbf9f", "#7ec8ff"];

function daysLeft() {
  const now = new Date();
  const end = new Date(weekKey(now) + "T00:00:00");
  end.setDate(end.getDate() + 7);
  const ms = end.getTime() - now.getTime();
  const d = Math.floor(ms / 86_400_000);
  const h = Math.floor((ms % 86_400_000) / 3_600_000);
  return d > 0 ? tr("{d}일 {h}시간", { d, h }) : tr("{h}시간", { h });
}

export default function LeaderboardPage() {
  const { ready, state, session, cloud, sync } = useStore();
  const [tab, setTab] = useState<"league" | "friends">("league");
  const [board, setBoard] = useState<Board | null>(null);
  const [friends, setFriends] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  const load = useCallback(async () => {
    const sb = supabase();
    if (!sb || !session) return;
    setError(null);
    // Close last week's league for this user (promotion/demotion) before reading this week.
    const week = state.weekly.week;
    const settle = await sb.rpc("settle_league", { p_week: week });
    if (settle.error) return setError(settle.error.message);
    const b = await sb.rpc("league_board", { p_week: week });
    if (b.error) return setError(b.error.message);
    setBoard(b.data as Board);
    const f = await sb.rpc("friends_board", { p_week: week });
    if (f.error) return setError(f.error.message);
    setFriends(f.data as Row[]);
  }, [session, state.weekly.week]);

  // Reload after our own XP has been saved.
  useEffect(() => {
    if (sync === "saved" || sync === "local") load();
  }, [load, sync, state.weekly.xp]);

  const addFriend = async () => {
    const sb = supabase();
    if (!sb || !code.trim()) return;
    const r = await sb.rpc("add_friend", { code: code.trim().toUpperCase() });
    if (r.error) setMsg(r.error.message.includes("not_found") ? tr("그 코드를 가진 학습자를 찾지 못했어요.") : tr("친구를 추가하지 못했어요."));
    else {
      setMsg(tr("친구를 추가했어요!"));
      setCode("");
      load();
    }
  };

  if (!ready) return <Spinner />;

  if (!cloud || !session) {
    return (
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-4 text-3xl font-bold">{tr("랭킹")}</h1>
        <section className="border-y border-[var(--text)] py-5">
          <p className="text-sm text-[var(--muted)]">{tr("이번 주 내 XP")}</p>
          <p className="font-display text-5xl font-bold tabular-nums">{state.weekly.xp.toLocaleString()} XP</p>
          <p className="mt-1 text-sm text-[var(--muted)]">{tr("주간 리그 종료까지 {time}", { time: daysLeft() })}</p>
        </section>
        <Empty
          icon="Trophy"
          doodle="unboxing"
          title={tr("리그와 친구 랭킹은 계정이 필요해요")}
          body={cloud ? tr("로그인하면 비슷한 학습자들과 주간 XP로 경쟁하고, 상위 5명은 다음 리그로 승급해요. 친구 코드로 친구 랭킹도 만들 수 있어요.") : tr("이 버전은 아직 계정 서버가 연결되지 않았어요. 서버가 연결되면 실제 학습자들과의 주간 리그가 열립니다. 가짜 순위는 보여 드리지 않아요.")}
          action={cloud ? <ButtonLink href="/login" className="mt-3">{tr("로그인 / 계정 만들기")}</ButtonLink> : undefined}
        />
      </div>
    );
  }

  const rows = tab === "league" ? board?.rows : friends;
  const league = board?.league ?? 0;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-5 flex items-center gap-4">
        <div className="grid size-16 place-items-center " style={{ color: LEAGUE_COLORS[league] }}><Shield size={56} strokeWidth={1.5} className="fill-current stroke-[var(--text)]" /></div>
        <div>
          <h1 className="text-3xl font-bold">{tr("{name} 리그", { name: tr(LEAGUE_KO[league]) })}</h1>
          <p className="text-sm text-[var(--muted)]">{tr("종료까지 {time} · 상위 {up}명 승급, 하위 {down}명 강등", { time: daysLeft(), up: PROMOTE_TOP, down: DEMOTE_BOTTOM })}</p>
        </div>
      </div>
      {board?.last_result && (
        <p className="animate-rise mb-4 rounded-2xl bg-[var(--surface-2)] p-3 text-center font-bold">
          {board.last_result === "promoted" ? <IconText text={tr("🎉 지난주 결과: 승급했어요!")} /> : board.last_result === "demoted" ? tr("지난주 결과: 강등되었어요. 이번 주에 다시 올라가 봐요!") : tr("지난주 결과: 리그를 유지했어요.")}
        </p>
      )}

      <div className="mb-4 flex gap-2">
        {(["league", "friends"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={cn("flex-1 rounded-xl border py-2 font-extrabold", tab === t ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]")}>
            {t === "league" ? tr("리그") : tr("친구")}
          </button>
        ))}
      </div>

      {error && <p className="mb-4 rounded-2xl bg-[var(--wrong-bg)] p-3 text-sm font-bold text-coral ">{tr("랭킹을 불러오지 못했어요")}: {error}</p>}
      {!rows && !error && <Spinner />}

      {rows && (
        <Card className="overflow-hidden">
          {rows.length === 0 ? (
            <Empty icon="Users" doodle="dancing" title={tab === "friends" ? tr("아직 친구가 없어요") : tr("이번 주 리그에 아직 아무도 없어요")} body={tab === "friends" ? tr("아래 친구 코드를 공유하거나, 친구의 코드를 입력하세요.") : tr("레슨을 완료해 XP를 얻으면 리그에 참가해요.")} />
          ) : (
            <ol>
              {rows.map((r, i) => {
                const promote = tab === "league" && i < PROMOTE_TOP && league < LEAGUE_KO.length - 1 && r.xp > 0;
                const demote = tab === "league" && rows.length > PROMOTE_TOP + DEMOTE_BOTTOM && i >= rows.length - DEMOTE_BOTTOM && league > 0;
                return (
                  <li key={r.user_id} className={cn("flex items-center gap-3 border-b border-[var(--border)] px-4 py-3 last:border-0", r.is_me && "bg-[var(--accent-soft)]")}>
                    <span className={cn("w-6 text-center font-display text-xl font-bold", i < 3 ? "text-coral" : "text-[var(--muted)]")}>{i + 1}</span>
                    <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-[var(--surface-2)] text-2xl"><ItemArt item={shopItemById[r.avatar ?? ""]} size={r.avatar && r.avatar !== "avatar-fish" ? 24 : 40} seed={r.display_name} /></span>
                    <span className="min-w-0 flex-1 truncate font-extrabold">{r.display_name}{r.is_me && ` (${tr("나")})`}</span>
                    {promote && <ArrowUp size={16} className="text-mint" aria-label={tr("승급권")} />}
                    {demote && <ArrowDown size={16} className="text-coral" aria-label={tr("강등권")} />}
                    <span className="font-bold text-[var(--muted)]">{r.xp.toLocaleString()} XP</span>
                  </li>
                );
              })}
            </ol>
          )}
        </Card>
      )}

      {tab === "friends" && (
        <Card className="mt-4 p-4">
          <p className="flex items-center gap-2 font-extrabold"><Users size={18} /> {tr("내 친구 코드")}</p>
          <div className="mt-2 flex items-center gap-2">
            <code className="flex-1 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-lg font-black tracking-widest">{board?.friend_code ?? "…"}</code>
            <Button variant="secondary" className="!px-3 !py-2" onClick={() => board?.friend_code && navigator.clipboard.writeText(board.friend_code).then(() => setMsg(tr("복사했어요.")))} aria-label={tr("복사")}><Copy size={18} /></Button>
          </div>
          <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); addFriend(); }}>
            <input value={code} onChange={(e) => setCode(e.target.value.slice(0, 12))} placeholder={tr("친구 코드 입력")} className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-bold uppercase" />
            <Button className="!px-3 !py-2" disabled={!code.trim()}><UserPlus size={18} /> {tr("추가")}</Button>
          </form>
          {msg && <p className="mt-2 text-sm font-bold text-[var(--muted)]">{msg}</p>}
          <p className="keep-all mt-3 text-xs text-[var(--muted)]">{tr("프로필에서 ‘랭킹 비공개’를 켜면 리그에는 표시되지 않고 친구에게만 보여요.")} <Link href="/profile" className="underline">{tr("설정")}</Link></p>
        </Card>
      )}
    </div>
  );
}
