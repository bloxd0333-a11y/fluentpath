"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useStore } from "@/lib/store";
import { extraCourses } from "@/content/courses";
import type { Lesson } from "@/content/types";
import { ButtonLink, Empty, Modal, Spinner } from "@/components/ui";
import { LessonPreview, UnitChapter } from "@/components/learn/UnitChapter";
import { pick, tr } from "@/lib/i18n";

export default function CoursePage() {
  const { id } = useParams<{ id: string }>();
  const { ready, state } = useStore();
  const [open, setOpen] = useState<Lesson | null>(null);
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  if (!ready) return <Spinner />;

  const course = extraCourses.find((c) => c.id === id);
  if (!course)
    return <Empty icon="BookOpen" doodle="clumsy" title={tr("코스를 찾을 수 없어요")} body={tr("주소가 올바른지 확인해 주세요.")} action={<ButtonLink href="/courses" className="mt-3">{tr("추가 코스")}</ButtonLink>} />;

  const nextId = course.units.flatMap((u) => u.lessonIds).find((l) => !state.lessons[l]?.passed);
  const homeUnit = course.units.find((u) => nextId && u.lessonIds.includes(nextId))?.id ?? course.units[0]?.id;
  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/courses" className="mb-4 inline-flex items-center gap-1 font-bold text-[var(--muted)] hover:text-[var(--text)]"><ArrowLeft size={18} /> {tr("추가 코스")}</Link>
      <h1 className="keep-all text-3xl font-bold sm:text-4xl">{pick(course.titleKo, course.title)}</h1>
      <p className="keep-all mb-8 mt-2 text-[var(--muted)]">{course.description}</p>
      {course.units.map((u) => {
        const isOpen = toggled[u.id] ?? u.id === homeUnit;
        return <UnitChapter key={u.id} unit={u} state={state} nextId={nextId} open={isOpen} onToggle={() => setToggled((t) => ({ ...t, [u.id]: !isOpen }))} onPick={setOpen} />;
      })}
      <Modal open={!!open} onClose={() => setOpen(null)} title={open ? pick(open.titleKo, open.title) : ""}>
        {open && <LessonPreview lesson={open} />}
      </Modal>
    </div>
  );
}
