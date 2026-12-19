"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import {
  Award, BookOpen, BookOpenCheck, CalendarCheck, Circle, Flame, Footprints, GraduationCap, Library, Loader2, Mic, Rocket,
  RotateCcw, Sparkles, Sprout, Target, Trophy, Users, X, type LucideIcon,
} from "lucide-react";
import { tr } from "@/lib/i18n";
import { Doodle, type DoodleName } from "../art";

const ICONS: Record<string, LucideIcon> = {
  Award, BookOpen, BookOpenCheck, CalendarCheck, Flame, Footprints, GraduationCap, Library, Mic, Rocket, RotateCcw, Sparkles, Sprout, Target, Trophy, Users,
};

export function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function Card({ children, className, ...rest }: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] shadow-[0_2px_0_var(--border)]", className)} {...rest}>
      {children}
    </div>
  );
}

type Variant = "primary" | "secondary" | "ghost" | "danger" | "success";
const VARIANTS: Record<Variant, string> = {
  primary: "bg-[var(--accent)] text-white shadow-[0_4px_0_rgba(0,0,0,0.18)] hover:brightness-105 active:translate-y-[2px] active:shadow-[0_2px_0_rgba(0,0,0,0.18)]",
  secondary: "bg-[var(--surface)] text-[var(--text)] border-2 border-[var(--border)] shadow-[0_3px_0_var(--border)] hover:bg-[var(--surface-2)] active:translate-y-[2px] active:shadow-none",
  ghost: "text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]",
  danger: "bg-coral text-white shadow-[0_4px_0_#d9584b] active:translate-y-[2px] active:shadow-[0_2px_0_#d9584b]",
  success: "bg-mint text-white shadow-[0_4px_0_#16977d] active:translate-y-[2px] active:shadow-[0_2px_0_#16977d]",
};

export function Button({ variant = "primary", className, children, ...rest }: { variant?: Variant } & React.ComponentProps<"button">) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 font-extrabold tracking-wide transition disabled:cursor-not-allowed disabled:opacity-45 disabled:active:translate-y-0 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]",
        VARIANTS[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export function ButtonLink({ href, variant = "primary", className, children }: { href: string; variant?: Variant; className?: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 font-extrabold tracking-wide transition focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function Progress({ value, max, className, color = "var(--accent)", label }: { value: number; max: number; className?: string; color?: string; label?: string }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className={cn("h-3 w-full overflow-hidden rounded-full bg-[var(--surface-2)]", className)} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-label={label}>
      <div className="h-full rounded-full transition-[width] duration-500 ease-out" style={{ width: `${pct}%`, background: color }}>
        <div className="mx-2 mt-[3px] h-1 rounded-full bg-white/35" />
      </div>
    </div>
  );
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold", className)}>{children}</span>;
}

export function Icon({ name, className, size = 20 }: { name: string; className?: string; size?: number }) {
  const C = ICONS[name] ?? Circle;
  return <C className={className} size={size} />;
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-lg font-extrabold">{children}</h2>
      {action}
    </div>
  );
}

export function Empty({ icon, doodle, title, body, action }: { icon: string; doodle?: DoodleName; title: string; body: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-8 text-center">
      {doodle ? (
        <Doodle name={doodle} className="mb-2 h-36 w-48" />
      ) : (
        <div className="grid size-14 place-items-center rounded-2xl bg-[var(--surface-2)] text-[var(--accent)]">
          <Icon name={icon} size={28} />
        </div>
      )}
      <p className="font-extrabold">{title}</p>
      <p className="keep-all max-w-sm text-sm text-[var(--muted)]">{body}</p>
      {action}
    </div>
  );
}

export function Spinner({ label }: { label?: string }) {
  label ??= tr("불러오는 중…");
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-[var(--muted)]" role="status">
      <Loader2 className="animate-spin" />
      <span className="font-bold">{label}</span>
    </div>
  );
}

export function Modal({ open, onClose, children, title }: { open: boolean; onClose: () => void; children: ReactNode; title: string }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-navy-950/60 p-0 backdrop-blur-sm sm:place-items-center sm:p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className="animate-rise max-h-[90dvh] w-full overflow-y-auto rounded-t-3xl bg-[var(--surface)] p-6 sm:max-w-md sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-extrabold">{title}</h3>
          <button onClick={onClose} className="rounded-xl p-2 text-[var(--muted)] hover:bg-[var(--surface-2)]" aria-label={tr("닫기")}>
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
