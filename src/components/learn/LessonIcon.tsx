import { BookA, BookOpenText, Ear, GraduationCap, Mic, PenLine, ScrollText, Speech } from "lucide-react";
import type { LessonKind } from "@/content/types";

export const KIND_META: Record<LessonKind, { label: string; icon: typeof BookA }> = {
  grammar: { label: "문법", icon: ScrollText },
  vocabulary: { label: "어휘", icon: BookA },
  pronunciation: { label: "발음", icon: Mic },
  reading: { label: "읽기", icon: BookOpenText },
  listening: { label: "듣기", icon: Ear },
  writing: { label: "쓰기", icon: PenLine },
  speaking: { label: "말하기", icon: Speech },
  exam: { label: "단원 시험", icon: GraduationCap },
};

export function LessonIcon({ kind, size = 26, className }: { kind: LessonKind; size?: number; className?: string }) {
  const I = KIND_META[kind].icon;
  return <I size={size} className={className} />;
}
