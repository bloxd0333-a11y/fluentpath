// Red-pen marks, drawn the way a Korean teacher grades a workbook: a ring for right, a slash for wrong.
const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

function Mark({ d, className, width = 5 }: { d: string; className?: string; width?: number }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" className={cn("overflow-visible", className)} aria-hidden>
      <path d={d} pathLength={100} strokeDasharray={100} className="animate-draw" />
    </svg>
  );
}

const RING = "M40 7C22 3 6 14 6 33c0 16 13 25 28 24 15-1 25-12 24-27C57 15 44 5 27 9";

export function PenRing({ className, width }: { className?: string; width?: number }) {
  return <Mark d={RING} className={className} width={width} />;
}
export function PenSlash({ className }: { className?: string }) {
  return <Mark d="M52 7C40 22 26 40 12 58" className={className} />;
}
export function PenCheck({ className }: { className?: string }) {
  return <Mark d="M8 34c6 5 10 11 14 19C29 34 41 18 58 7" className={className} width={7} />;
}
export function PenUnderline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 10" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" className={cn("overflow-visible", className)} aria-hidden>
      <path d="M2 5C30 1 68 1 98 4M10 9C38 6 62 6 90 8" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
