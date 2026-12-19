"use client";

import { useParams, useRouter } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { buildPractice, type PracticeKind } from "@/lib/practice";
import { completeReview, recordAnswer, reviewKey } from "@/lib/progress";
import { ButtonLink, Empty, Spinner } from "@/components/ui";
import { Session, type SessionItem } from "@/components/lesson/Session";
import { SummaryScreen } from "@/components/lesson/Summary";
import { tr } from "@/lib/i18n";

const TITLES: Record<PracticeKind, { title: string; empty: string }> = {
  review: { title: "간격 반복 복습", empty: "지금 복습할 항목이 없어요. 레슨을 학습하면 1일·3일·7일·14일·30일 뒤에 다시 나타나요." },
  weak: { title: "약점 집중 연습", empty: "아직 약점을 판단할 만큼 문제를 풀지 않았어요. 레슨을 몇 개 더 풀어 보세요." },
  mistakes: { title: "자주 틀린 문제", empty: "틀린 문제가 없어요. 훌륭해요!" },
  vocab: { title: "단어장 복습", empty: "단어장이 비어 있어요. 어휘 레슨을 완료하면 단어가 저장돼요." },
  free: { title: "자유 연습 (하트 없음)", empty: "통과한 레슨이 아직 없어요. 레슨을 하나 통과하면 자유 연습을 할 수 있어요." },
};

export default function PracticeSessionPage() {
  const { kind } = useParams<{ kind: string }>();
  const router = useRouter();
  const { ready, state, getState, commit } = useStore();
  const k = (kind in TITLES ? kind : "review") as PracticeKind;
  const [run, setRun] = useState(0);

  // Built once per run so the queue doesn't change while answering.
  const items: SessionItem[] = useMemo(() => {
    if (!ready) return [];
    return buildPractice(k, getState()).map((p) => ({
      ex: p.ex,
      onAnswer: (correct: boolean) => {
        if (p.vocabKey) commit(reviewKey(getState(), p.vocabKey, correct));
        else commit(recordAnswer(getState(), p.ex, correct, { mode: "review", lessonId: p.lessonId, useHearts: false }));
      },
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, k, run]);

  const finish = useCallback(
    (t: { correct: number; total: number }) => {
      if (t.total === 0) return null;
      const r = completeReview(getState(), t);
      commit(r);
      return r.summary;
    },
    [commit, getState],
  );

  if (!ready) return <Spinner />;
  if (items.length === 0)
    return <div className="pt-20"><Empty icon="Sparkles" doodle="plant" title={tr(TITLES[k].title)} body={tr(TITLES[k].empty)} action={<ButtonLink href="/practice" className="mt-4">{tr("연습 페이지로")}</ButtonLink>} /></div>;

  return (
    <Session
      key={run}
      items={items}
      mode="review"
      lessonId={null}
      useHearts={false}
      onExit={() => router.push("/practice")}
      onFinish={finish}
      renderSummary={(summary, tally) => (
        <SummaryScreen summary={summary} tally={tally} title={tr(TITLES[k].title)} continueHref="/practice" onRetry={() => setRun((r) => r + 1)} />
      )}
    />
  );
}
