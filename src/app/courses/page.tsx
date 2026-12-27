"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useStore } from "@/lib/store";
import { extraCourses } from "@/content/courses";
import type { CourseGroup } from "@/content/extra-courses/build";
import { Progress, SectionTitle, Spinner } from "@/components/ui";
import { CourseSwitch } from "@/components/learn/UnitChapter";
import { Doodle } from "@/components/art";
import { pick, tr } from "@/lib/i18n";

const groups = (): { id: CourseGroup; label: string }[] => [
  { id: "test", label: tr("시험 대비") },
  { id: "life", label: tr("생활·업무 영어") },
  { id: "stories", label: tr("짧은 이야기") },
];

export default function CoursesPage() {
  const { ready, state } = useStore();
  if (!ready) return <Spinner />;
  return (
    <div className="mx-auto max-w-3xl">
      <CourseSwitch active="extra" />
      <div className="mb-8 flex items-end justify-between gap-4 border-b border-[var(--text)]">
        <div className="pb-5">
          <h1 className="mb-1 text-3xl font-bold">{tr("추가 코스")}</h1>
          <p className="keep-all text-[var(--muted)]">{tr("모든 레슨이 열려 있어요. 필요한 것부터 골라서 시작하세요.")}</p>
        </div>
        <Doodle name="coffee" className="-mb-2 h-24 w-32 shrink-0 sm:h-36 sm:w-48" />
      </div>
      {groups().map((g) => (
        <section key={g.id} className="mb-10">
          <SectionTitle>{g.label}</SectionTitle>
          <ul>
            {extraCourses.filter((c) => c.group === g.id).map((c) => {
              const ids = c.units.flatMap((u) => u.lessonIds);
              const passed = ids.filter((id) => state.lessons[id]?.passed).length;
              return (
                <li key={c.id} className="border-b border-[var(--border)]">
                  <Link href={`/courses/${c.id}`} className="group flex items-center gap-3 py-4">
                    <span className="min-w-0 flex-1">
                      <span className="keep-all block font-display text-xl font-bold underline-offset-4 group-hover:underline">{pick(c.titleKo, c.title)}</span>
                      <span className="keep-all block text-sm text-[var(--muted)]">{c.description}</span>
                      {passed > 0 && <Progress value={passed} max={ids.length} className="mt-2 h-1.5" label={pick(c.titleKo, c.title)} />}
                    </span>
                    <span className="text-sm tabular-nums text-[var(--muted)]">{passed}/{ids.length}</span>
                    <ChevronRight size={18} className="text-[var(--muted)]" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
