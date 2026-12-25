"use client";

import { useState } from "react";
import { tr } from "@/lib/i18n";

/** Single-series vertical bars (e.g. XP per day). One hue, hover tooltip, table view. */
export function DayBars({ data, unit, label }: { data: { key: string; label: string; value: number }[]; unit: string; label: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value), 1);
  const total = data.reduce((a, d) => a + d.value, 0);
  return (
    <figure>
      <div className="relative flex h-36 items-end gap-2 border-b border-[var(--border)] px-1" role="img" aria-label={`${label}: ${tr("합계")} ${total}${unit}`}>
        {data.map((d, i) => (
          <div
            key={d.key}
            className="relative flex h-full flex-1 cursor-default items-end justify-center"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
            tabIndex={0}
          >
            <div
              className="w-full max-w-7 rounded-t-[2px] transition-[height] duration-500"
              style={{ height: `${(d.value / max) * 100}%`, minHeight: d.value ? 3 : 0, background: "var(--accent)", opacity: hover === null || hover === i ? 1 : 0.45 }}
            />
            {hover === i && (
              <div className="pointer-events-none absolute -top-9 z-10 whitespace-nowrap rounded-lg bg-[var(--text)] px-2 py-1 text-xs font-bold text-[var(--bg)]">
                {d.label} · {d.value.toLocaleString()}{unit}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-1 flex gap-2 px-1">
        {data.map((d) => <span key={d.key} className="flex-1 text-center text-xs font-bold text-[var(--muted)]">{d.label.split(" ").pop()}</span>)}
      </div>
      <details className="mt-2 text-xs text-[var(--muted)]">
        <summary className="cursor-pointer">{tr("표로 보기")}</summary>
        <table className="mt-1 w-full">
          <tbody>{data.map((d) => <tr key={d.key}><td>{d.label}</td><td className="text-right">{d.value.toLocaleString()}{unit}</td></tr>)}</tbody>
        </table>
      </details>
    </figure>
  );
}

/** Horizontal bars for a 0–100% measure per category. Labels in text ink, single hue. */
export function PercentBars({ rows }: { rows: { label: string; pct: number | null; detail: string }[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {rows.map((r) => (
        <li key={r.label} title={r.detail}>
          <div className="mb-1 flex justify-between text-sm">
            <span className="font-bold">{r.label}</span>
            <span className="text-[var(--muted)]">{r.pct === null ? tr("기록 없음") : `${r.pct}%`} · {r.detail}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-[2px] bg-[color-mix(in_oklab,var(--border)_55%,transparent)]">
            {r.pct !== null && <div className="h-full rounded-[2px]" style={{ width: `${Math.max(r.pct, 2)}%`, background: "var(--accent)" }} />}
          </div>
        </li>
      ))}
    </ul>
  );
}
