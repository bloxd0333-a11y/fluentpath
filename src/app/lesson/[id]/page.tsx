"use client";

import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useMemo, useState } from "react";
import { ArrowLeft, Heart, Lock } from "lucide-react";
import { extraCourseByUnit, lessonById, unitById } from "@/content/courses";
import { grammarById } from "@/content/grammar";
import { pronunciationById } from "@/content/pronunciation";
import { vocabById } from "@/content/vocabulary";
import { completeLesson, isLessonUnlocked, isSkipTest } from "@/lib/progress";
import { skipTestExercises } from "@/lib/practice";
import { currentHearts } from "@/lib/gamification";
import { useStore } from "@/lib/store";
import { Button, ButtonLink, Empty, Spinner, cn } from "@/components/ui";
import { ExamReview, GrammarExplanation, GuideView, PronunciationGuide, VocabCard } from "@/components/lesson/Teaching";
import { Session, type SessionItem } from "@/components/lesson/Session";
import { SummaryScreen } from "@/components/lesson/Summary";
import { KIND_META } from "@/components/learn/LessonIcon";
import { pick, tr } from "@/lib/i18n";

function LessonInner() {
  const { id } = useParams<{ id: string }>();
  const search = useSearchParams();
  const router = useRouter();
  const { ready, state, getState, commit } = useStore();
  const lesson = lessonById[id];
  const studyOnly = search.get("study") === "1";
  const hasTeaching = !!(lesson?.grammarTopicId || lesson?.pronunciationId || lesson?.vocabIds?.length || lesson?.guide || lesson?.kind === "exam");
  const [phase, setPhase] = useState<"teach" | "practice">(hasTeaching ? "teach" : "practice");
  const [run, setRun] = useState(0);

  // An exam taken early to skip its unit. Decided once per run: finishing the exam changes the answer.
  const { skipTest, items } = useMemo(() => {
    const s = getState();
    const early = ready && !!lesson && isSkipTest(s, lesson);
    const exercises = early ? skipTestExercises(s, lesson) : lesson?.exercises ?? [];
    return { skipTest: early, items: exercises.map((ex): SessionItem => ({ ex })) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, lesson, run]);
  // Unit exams use hearts, except when trying to skip a unit; normal lessons only in challenge mode.
  const useHearts = !skipTest && (lesson?.kind === "exam" || state.profile.challengeMode);
  const finish = useCallback(
    (t: { correct: number; total: number }) => {
      const r = completeLesson(getState(), lesson, t);
      commit(r);
      return r.summary;
    },
    [lesson, commit, getState],
  );

  if (!ready) return <Spinner />;
  if (!lesson)
    return <Empty icon="BookOpen" doodle="clumsy" title={tr("레슨을 찾을 수 없어요")} body={tr("주소가 올바른지 확인해 주세요.")} action={<ButtonLink href="/" className="mt-3">{tr("학습으로 돌아가기")}</ButtonLink>} />;

  const unit = unitById[lesson.unitId];
  const extra = extraCourseByUnit[lesson.unitId];
  const home = extra ? `/courses/${extra.id}` : "/";
  const unlocked = isLessonUnlocked(state, lesson.id);

  const teaching = (
    <>
      {lesson.guide && (
        <>
          <h2 className="mb-6 text-3xl font-bold">{pick(lesson.titleKo, lesson.title)}</h2>
          <GuideView guide={lesson.guide} />
        </>
      )}
      {!lesson.guide && lesson.kind === "exam" && <ExamReview lessons={unit.lessonIds.map((l) => lessonById[l])} />}
      {lesson.grammarTopicId && <GrammarExplanation topic={grammarById[lesson.grammarTopicId]} />}
      {lesson.pronunciationId && <PronunciationGuide topic={pronunciationById[lesson.pronunciationId]} />}
      {lesson.vocabIds && (
        <div className={cn("flex flex-col gap-4", lesson.guide && "mt-9 border-t border-[var(--text)] pt-4")}>
          <div>
            <h2 className={cn("font-bold", lesson.guide ? "text-xl" : "text-3xl")}>{lesson.guide ? tr("어휘") : pick(lesson.titleKo, lesson.title)}</h2>
            <p className="keep-all text-[var(--muted)]">{tr("단어를 따로 외우기보다, 예문과 자주 쓰는 표현(연어) 속에서 익혀 보세요. 학습한 단어는 단어장에 저장되어 간격 반복으로 다시 나옵니다.")}</p>
          </div>
          {lesson.vocabIds.map((v) => <VocabCard key={v} v={vocabById[v]} />)}
        </div>
      )}
    </>
  );

  if (studyOnly || phase === "teach") {
    const hearts = currentHearts(state.hearts).count;
    return (
      <div className="pb-32 pt-4">
        <button onClick={() => router.back()} className="mb-4 flex items-center gap-1 font-bold text-[var(--muted)] hover:text-[var(--text)]"><ArrowLeft size={18} /> {tr("뒤로")}</button>
        <p className="mb-1 text-sm text-[var(--muted)]">{extra ? pick(extra.titleKo, extra.title) : unit.level} · {tr("{n}단원", { n: unit.index })} · {tr(KIND_META[lesson.kind].label)}</p>
        <div className="mb-8">
          <p className="text-sm font-bold">{tr("학습 목표")}</p>
          <p className="keep-all">{lesson.objective}</p>
        </div>
        {teaching}
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-[var(--bg)] pb-[env(safe-area-inset-bottom)]">
          <div className="mx-auto max-w-2xl px-4 py-4">
            {unlocked ? (
              lesson.kind === "exam" && hearts === 0 ? (
                <p className="text-center font-bold text-berry"><Heart className="mr-1 inline" size={18} />{tr("하트가 없어요. 복습으로 하트를 얻은 뒤 시험을 볼 수 있어요.")}</p>
              ) : studyOnly ? (
                <ButtonLink href={`/lesson/${lesson.id}`} className="w-full">{tr("연습 문제 풀기 ({n}문제)", { n: lesson.exercises.length })}</ButtonLink>
              ) : (
                <Button className="w-full" onClick={() => setPhase("practice")}>{tr("연습 문제 풀기 ({n}문제)", { n: lesson.exercises.length })}</Button>
              )
            ) : (
              <p className="text-center text-sm font-bold text-[var(--muted)]"><Lock size={14} className="mr-1 inline" />{tr("설명은 언제든 읽을 수 있어요. 연습 문제는 앞 레슨을 통과하면 열립니다.")}</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (!unlocked) {
    return <Empty icon="BookOpen" doodle="sitting" title={tr("아직 잠긴 레슨이에요")} body={tr("같은 단원의 앞 레슨을 먼저 통과해 주세요.")} action={<ButtonLink href="/" className="mt-3">{tr("학습으로 돌아가기")}</ButtonLink>} />;
  }
  if (lesson.kind === "exam" && useHearts && currentHearts(state.hearts).count === 0) {
    return <Empty icon="BookOpen" doodle="laying" title={tr("하트가 없어요")} body={tr("단원 시험에는 하트가 필요해요. 복습을 하면 하트 1개를 얻고, 30분마다 1개씩 회복됩니다.")} action={<ButtonLink href="/session/review" className="mt-3">{tr("복습하고 하트 얻기")}</ButtonLink>} />;
  }

  return (
    <Session
      key={run}
      items={items}
      mode="lesson"
      lessonId={lesson.id}
      useHearts={useHearts}
      onExit={() => router.push(home)}
      onFinish={finish}
      renderSummary={(summary, tally) => (
        <SummaryScreen summary={summary} tally={tally} title={pick(lesson.titleKo, lesson.title)} passAccuracy={lesson.passAccuracy} continueHref={home} onRetry={() => setRun((r) => r + 1)} />
      )}
    />
  );
}

export default function LessonPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <LessonInner />
    </Suspense>
  );
}
