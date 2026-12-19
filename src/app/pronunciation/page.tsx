"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Mic, Square } from "lucide-react";
import { pronunciationTopics } from "@/content/pronunciation";
import { lessons } from "@/content/courses";
import { speechScore } from "@/lib/grading";
import { listenOnce, sttSupported } from "@/lib/speech";
import { Card, Pill, SectionTitle, cn } from "@/components/ui";
import { SpeakButton } from "@/components/lesson/Teaching";
import { pick, tr } from "@/lib/i18n";
import { IconText } from "@/components/art";

const DRILLS = [
  { label: "문장 강세", text: "I didn't say she stole the money.", note: "강세를 두는 단어에 따라 뜻이 달라집니다. 'I'를 강조하면 '내가 말한 게 아니야', 'stole'을 강조하면 '훔친 게 아니라 빌렸다'는 뜻이 됩니다." },
  { label: "연음", text: "Pick it up and put it on.", note: "자음으로 끝나는 단어 + 모음으로 시작하는 단어는 이어서 발음합니다: pi-ki-tup, pu-ti-ton." },
  { label: "억양 (Yes/No 질문)", text: "Are you coming tonight?", note: "Yes/No 질문은 끝을 올립니다 ↗." },
  { label: "억양 (Wh- 질문)", text: "Where are you going tonight?", note: "Wh- 의문문은 보통 끝을 내립니다 ↘." },
  { label: "약형 (weak forms)", text: "I want to go to the shop for a cup of tea.", note: "to, the, for, a, of 같은 기능어는 /tə/, /ðə/, /fər/, /ə/, /əv/처럼 약하게 발음합니다." },
];

function Recorder({ target }: { target: string }) {
  const [listening, setListening] = useState(false);
  const [said, setSaid] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const stop = useRef<() => void>(() => {});
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => setSupported(sttSupported()), []);
  const result = said !== null ? speechScore(said, target) : null;
  if (supported === null) return null;
  if (!supported) return <p className="text-xs text-[var(--muted)]">{tr("이 브라우저는 음성 인식을 지원하지 않아요 (Chrome·Edge·Safari 권장).")}</p>;
  return (
    <div className="mt-2">
      <button
        onClick={async () => {
          if (listening) return stop.current();
          setErr(null);
          setSaid(null);
          setListening(true);
          try {
            const l = listenOnce();
            stop.current = l.stop;
            setSaid(await l.promise);
          } catch {
            setErr(tr("마이크를 사용할 수 없어요. 브라우저의 마이크 권한을 확인하세요."));
          } finally {
            setListening(false);
          }
        }}
        className={cn("inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-extrabold text-white", listening ? "animate-pulse bg-coral" : "bg-[var(--accent)]")}
      >
        {listening ? <><Square size={14} className="fill-white" /> {tr("멈추기")}</> : <><Mic size={16} /> {tr("녹음하고 비교")}</>}
      </button>
      {err && <p className="mt-1 text-xs font-bold text-coral">{err}</p>}
      {result && (
        <p className="mt-2 text-sm">
          {tr("인식")}: <b>“{said || "…"}”</b> · {tr("일치율")} <b className={result.score >= 0.75 ? "text-mint" : "text-coral"}>{Math.round(result.score * 100)}%</b>
          {result.missed.length > 0 && <> · {tr("다시")}: <span className="font-bold text-coral">{result.missed.join(", ")}</span></>}
        </p>
      )}
    </div>
  );
}

export default function PronunciationLab() {
  const [custom, setCustom] = useState("");
  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/practice" className="mb-3 inline-flex items-center gap-1 font-bold text-[var(--muted)]"><ArrowLeft size={18} /> {tr("연습")}</Link>
      <h1 className="text-2xl font-black">{tr("발음 연구실")}</h1>
      <p className="keep-all mb-6 text-[var(--muted)]"><IconText text={tr("듣고(🔊), 천천히 듣고(🐢), 녹음해서 비교해 보세요. 비교는 브라우저 음성 인식이 알아들은 단어를 기준으로 하므로, 소리 하나하나의 정밀 평가가 아닌 '알아듣기 쉬운 발음인지'를 확인하는 용도입니다.")} /></p>

      <SectionTitle>{tr("소리별 레슨")}</SectionTitle>
      <div className="mb-8 grid gap-3 sm:grid-cols-3">
        {pronunciationTopics.map((p) => {
          const l = lessons.find((x) => x.pronunciationId === p.id);
          return (
            <Link key={p.id} href={l ? `/lesson/${l.id}?study=1` : "#"}>
              <Card className="h-full p-4 transition hover:border-[var(--accent)]">
                <Pill className="bg-sky-100 text-sky-700 dark:bg-navy-800 dark:text-sky-300">{p.level}</Pill>
                <p className="mt-2 font-mono text-xl font-black">{p.sounds.map((s) => s.symbol).join(" ")}</p>
                <p className="font-bold">{pick(p.titleKo, p.title)}</p>
              </Card>
            </Link>
          );
        })}
      </div>

      <SectionTitle>{tr("강세 · 연음 · 억양")}</SectionTitle>
      <div className="mb-8 flex flex-col gap-3">
        {DRILLS.map((d) => (
          <Card key={d.text} className="p-4">
            <p className="text-xs font-extrabold uppercase text-[var(--accent)]">{tr(d.label)}</p>
            <div className="flex items-center gap-1"><p className="flex-1 text-lg font-black">{d.text}</p><SpeakButton text={d.text} /><SpeakButton text={d.text} slow /></div>
            <p className="keep-all text-sm text-[var(--muted)]">{tr(d.note)}</p>
            <Recorder target={d.text} />
          </Card>
        ))}
      </div>

      <SectionTitle>{tr("내가 원하는 문장 연습")}</SectionTitle>
      <Card className="p-4">
        <input value={custom} onChange={(e) => setCustom(e.target.value.slice(0, 200))} placeholder={tr("연습할 영어 단어나 문장을 입력하세요")} className="w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-bold outline-none focus:border-[var(--accent)]" lang="en" />
        {custom.trim() && (
          <div className="mt-2">
            <div className="flex items-center gap-1"><p className="flex-1 font-bold">{custom}</p><SpeakButton text={custom} /><SpeakButton text={custom} slow /></div>
            <Recorder target={custom} />
          </div>
        )}
      </Card>
    </div>
  );
}
