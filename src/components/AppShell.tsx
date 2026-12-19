"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { BookOpen, Cloud, CloudOff, Dumbbell, Flame, Heart, Loader2, MessageCircleQuestion, ShoppingBag, Trophy, User } from "lucide-react";
import { useStore } from "@/lib/store";
import { currentHearts, dayKey, displayStreak } from "@/lib/gamification";
import { shopItemById } from "@/lib/catalog";
import { cn } from "./ui";
import { Onboarding } from "./Onboarding";
import { LanguagePicker } from "./LanguagePicker";
import { tr } from "@/lib/i18n";
import { Coin } from "@/components/art";

const NAV = [
  { href: "/", label: "학습", en: "Learn", icon: BookOpen },
  { href: "/practice", label: "연습", en: "Practice", icon: Dumbbell },
  { href: "/shop", label: "상점", en: "Shop", icon: ShoppingBag },
  { href: "/leaderboard", label: "랭킹", en: "Rank", icon: Trophy },
  { href: "/profile", label: "프로필", en: "Profile", icon: User },
];

export function useNow(intervalMs = 30_000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(t);
  }, [intervalMs]);
  return now;
}

function ThemeSync() {
  const { state } = useStore();
  const theme = state.profile.theme;
  const accent = shopItemById[state.inventory.equipped.theme]?.value ?? "#2f9ced";
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const apply = () => document.documentElement.classList.toggle("dark", theme === "dark" || (theme === "system" && mq.matches));
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", accent);
  }, [accent]);
  return null;
}

/** In-app streak reminder: after 8 p.m., if nothing was studied today (needs notification permission). */
function StreakReminder() {
  const { ready, state } = useStore();
  useEffect(() => {
    if (!ready || !state.profile.notifications || typeof Notification === "undefined" || Notification.permission !== "granted") return;
    const check = () => {
      const now = new Date();
      const today = dayKey(now);
      const key = "fluentpath:reminded";
      if (now.getHours() < 20 || state.streak.lastActive === today || localStorage.getItem(key) === today) return;
      if (state.streak.current === 0) return;
      localStorage.setItem(key, today);
      new Notification("FluentPath", { body: tr("{n}일 연속 학습이 끊기기 전에 레슨 하나만 해 볼까요?", { n: state.streak.current }), icon: "/icon.svg" });
    };
    check();
    const t = setInterval(check, 10 * 60 * 1000);
    return () => clearInterval(t);
  }, [ready, state.profile.notifications, state.streak.lastActive, state.streak.current]);
  return null;
}

export function StatsBar({ compact = false }: { compact?: boolean }) {
  const { state, sync, session, cloud } = useStore();
  const now = useNow();
  const hearts = currentHearts(state.hearts, now);
  const streak = displayStreak(state.streak, dayKey(new Date(now)));
  return (
    <div className={cn("flex items-center gap-1 sm:gap-2", compact && "text-sm")}>
      <Link href="/profile" className="flex items-center gap-1 rounded-xl px-2 py-1.5 font-extrabold text-orange-500 hover:bg-[var(--surface-2)]" title={streak.atRisk ? tr("오늘 학습하지 않으면 스트릭이 끊길 수 있어요") : tr("연속 학습일")}>
        <Flame size={20} className={cn(streak.value > 0 ? "fill-orange-400" : "opacity-40", streak.atRisk && "animate-pulse")} />
        {streak.value}
      </Link>
      <Link href="/shop" className="flex items-center gap-1 rounded-xl px-2 py-1.5 font-extrabold text-sky-600 hover:bg-[var(--surface-2)] dark:text-sky-300" title="Fish Coins">
        <Coin size={20} className="text-current" />
        {state.coins}
      </Link>
      <Link
        href="/practice"
        className="flex items-center gap-1 rounded-xl px-2 py-1.5 font-extrabold text-berry hover:bg-[var(--surface-2)]"
        title={hearts.nextInMs ? tr("다음 하트까지 {n}분", { n: Math.ceil(hearts.nextInMs / 60000) }) : tr("하트 가득")}
      >
        <Heart size={20} className="fill-berry" />
        {hearts.count}
      </Link>
      {cloud && (
        <span className="ml-1 hidden text-[var(--muted)] sm:inline" title={session ? { saving: tr("저장 중"), saved: tr("클라우드에 저장됨"), offline: tr("오프라인: 연결되면 저장"), error: tr("저장 실패: 자동 재시도"), local: "" }[sync] : tr("로그인하지 않음: 이 기기에만 저장")}>
          {!session ? <CloudOff size={16} /> : sync === "saving" ? <Loader2 size={16} className="animate-spin" /> : sync === "error" || sync === "offline" ? <CloudOff size={16} className="text-coral" /> : <Cloud size={16} />}
        </span>
      )}
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { ready, state } = useStore();
  const focus = path.startsWith("/lesson") || path.startsWith("/session");
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  if (focus) {
    return (
      <>
        <ThemeSync />
        <main className="mx-auto min-h-dvh max-w-2xl px-4">{children}</main>
      </>
    );
  }

  return (
    <>
      <ThemeSync />
      <StreakReminder />
      {ready && !state.profile.uiLang && <LanguagePicker />}
      {ready && !!state.profile.uiLang && !state.profile.onboarded && <Onboarding />}
      <div className="mx-auto flex min-h-dvh max-w-6xl">
        {/* Desktop / tablet sidebar */}
        <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-[var(--border)] px-4 py-6 md:flex">
          <Link href="/" className="mb-8 flex items-center gap-2 px-3 text-2xl font-black tracking-tight text-[var(--accent)]">
            <img src="/icon.svg" alt="" className="size-9" /> FluentPath
          </Link>
          <nav className="flex flex-col gap-1" aria-label={tr("주요 메뉴")}>
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border-2 px-4 py-3 font-extrabold uppercase tracking-wide transition",
                  active(n.href) ? "border-sky-300 bg-sky-100 text-sky-600 dark:border-sky-600 dark:bg-navy-800 dark:text-sky-300" : "border-transparent text-[var(--muted)] hover:bg-[var(--surface-2)]",
                )}
              >
                <n.icon size={22} /> {tr(n.label)}
              </Link>
            ))}
            <Link
              href="/tutor"
              className={cn(
                "mt-3 flex items-center gap-3 rounded-2xl border-2 px-4 py-3 font-extrabold tracking-wide transition",
                active("/tutor") ? "border-sky-300 bg-sky-100 text-sky-600 dark:border-sky-600 dark:bg-navy-800 dark:text-sky-300" : "border-transparent text-[var(--muted)] hover:bg-[var(--surface-2)]",
              )}
            >
              <MessageCircleQuestion size={22} /> {tr("AI 튜터")}
            </Link>
          </nav>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg)]/90 px-4 py-2 backdrop-blur md:justify-end md:px-8">
            <Link href="/" className="flex items-center gap-2 text-xl font-black text-[var(--accent)] md:hidden">
              <img src="/icon.svg" alt="" className="size-8" /> FluentPath
            </Link>
            <StatsBar />
          </header>
          <main className="flex-1 px-4 pb-28 pt-4 md:px-8 md:pb-10">{children}</main>
        </div>
      </div>

      {/* Mobile bottom navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--surface)] pb-[env(safe-area-inset-bottom)] md:hidden" aria-label={tr("주요 메뉴")}>
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={cn("flex flex-col items-center gap-0.5 py-2 text-[11px] font-extrabold", active(n.href) ? "text-[var(--accent)]" : "text-[var(--muted)]")} aria-current={active(n.href) ? "page" : undefined}>
              <span className={cn("grid h-8 w-12 place-items-center rounded-xl transition", active(n.href) && "bg-sky-100 dark:bg-navy-800")}>
                <n.icon size={22} />
              </span>
              {tr(n.label)}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
