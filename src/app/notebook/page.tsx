"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, RotateCcw, Search } from "lucide-react";
import { useStore } from "@/lib/store";
import { vocabById } from "@/content/vocabulary";
import { INTERVAL_DAYS } from "@/lib/srs";
import { reviewKey } from "@/lib/progress";
import { Button, ButtonLink, Card, Empty, Pill, Spinner, cn } from "@/components/ui";
import { SpeakButton, VocabCard } from "@/components/lesson/Teaching";
import { tr } from "@/lib/i18n";

function Flashcards({ ids, onDone }: { ids: string[]; onDone: () => void }) {
  const { getState, commit } = useStore();
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const v = vocabById[ids[i]];
  const answer = (knew: boolean) => {
    commit(reviewKey(getState(), `vocab:${v.id}`, knew));
    setFlipped(false);
    if (i + 1 >= ids.length) onDone();
    else setI(i + 1);
  };
  return (
    <div className="mx-auto max-w-md">
      <p className="mb-2 text-center text-sm font-bold text-[var(--muted)]">{i + 1} / {ids.length}</p>
      <button onClick={() => setFlipped(!flipped)} className="block w-full [perspective:1000px]" aria-label={tr("카드 뒤집기")}>
        <div className={cn("relative h-72 transition-transform duration-500 [transform-style:preserve-3d]", flipped && "[transform:rotateY(180deg)]")}>
          <Card className="absolute inset-0 flex flex-col items-center justify-center p-6 [backface-visibility:hidden]">
            <p className="text-4xl font-black">{v.word}</p>
            <p className="mt-2 font-mono text-[var(--muted)]">{v.ipa}</p>
            <p className="mt-6 text-sm text-[var(--muted)]">{tr("눌러서 뜻 확인")}</p>
          </Card>
          <Card className="absolute inset-0 flex flex-col items-center justify-center p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <p className="text-2xl font-black text-[var(--accent)]">{v.ko}</p>
            <p className="mt-3 text-center font-bold">{v.examples[0].en}</p>
            <p className="text-center text-sm text-[var(--muted)]">{v.examples[0].ko}</p>
          </Card>
        </div>
      </button>
      <div className="mt-2 flex justify-center"><SpeakButton text={v.word} size={22} /><SpeakButton text={v.examples[0].en} size={22} label={tr("예문 듣기")} /></div>
      {flipped && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Button variant="danger" onClick={() => answer(false)}>{tr("몰랐어요")}</Button>
          <Button variant="success" onClick={() => answer(true)}>{tr("알았어요")}</Button>
        </div>
      )}
    </div>
  );
}

export default function NotebookPage() {
  const { ready, state } = useStore();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [cards, setCards] = useState(false);
  const list = useMemo(
    () => state.notebook.map((id) => vocabById[id]).filter(Boolean).filter((v) => !q || v.word.includes(q.toLowerCase()) || v.ko.includes(q)),
    [state.notebook, q],
  );
  if (!ready) return <Spinner />;

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/practice" className="mb-3 inline-flex items-center gap-1 font-bold text-[var(--muted)]"><ArrowLeft size={18} /> {tr("연습")}</Link>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black">{tr("단어장")}</h1>
          <p className="text-[var(--muted)]">{tr("어휘 레슨에서 학습한 단어가 자동으로 저장돼요. {n}개", { n: state.notebook.length })}</p>
        </div>
        {state.notebook.length > 0 && !cards && <Button onClick={() => setCards(true)}><RotateCcw size={18} /> {tr("플래시카드")}</Button>}
      </div>

      {cards ? (
        <>
          <Flashcards ids={list.map((v) => v.id)} onDone={() => setCards(false)} />
          <div className="mt-6 text-center"><Button variant="ghost" onClick={() => setCards(false)}>{tr("목록으로")}</Button></div>
        </>
      ) : state.notebook.length === 0 ? (
        <Empty icon="Library" doodle="sitting-reading" title={tr("아직 저장된 단어가 없어요")} body={tr("어휘 레슨을 완료하면 단어와 예문이 여기에 쌓이고, 간격 반복으로 복습 일정이 잡혀요.")} action={<ButtonLink href="/" className="mt-3">{tr("레슨 하러 가기")}</ButtonLink>} />
      ) : (
        <>
          <label className="mb-4 flex items-center gap-2 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-4 py-2">
            <Search size={18} className="text-[var(--muted)]" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={tr("단어 또는 뜻 검색")} className="flex-1 bg-transparent py-1 font-bold outline-none" />
          </label>
          <ul className="flex flex-col gap-2">
            {list.map((v) => {
              const item = state.srs[`vocab:${v.id}`];
              const days = item ? INTERVAL_DAYS[item.stage] : 0;
              return (
                <li key={v.id}>
                  {open === v.id ? (
                    <div onClick={() => setOpen(null)}><VocabCard v={v} /></div>
                  ) : (
                    <button onClick={() => setOpen(v.id)} className="flex w-full items-center gap-3 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left hover:bg-[var(--surface-2)]">
                      <span className="min-w-0 flex-1"><b>{v.word}</b> <span className="text-[var(--muted)]">· {v.ko}</span></span>
                      {item && <Pill className={item.stage >= 4 ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300" : "bg-[var(--surface-2)] text-[var(--muted)]"}>{item.stage >= 4 ? tr("숙달") : tr("{n}일 간격", { n: days })}</Pill>}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
