"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Keyboard, Mic, Square, Volume2, Turtle, X } from "lucide-react";
import type { Exercise } from "@/content/types";
import type { Response } from "@/lib/grading";
import { checkRequirements, wordCount } from "@/lib/grading";
import { listenOnce, speak, sttSupported } from "@/lib/speech";
import { SpeakButton } from "./Teaching";
import { cn } from "@/components/ui";
import { tr } from "@/lib/i18n";

const TITLES: Record<Exercise["type"], string> = {
  mcq: "알맞은 답을 고르세요",
  fill: "빈칸을 채우세요",
  order: "단어를 순서대로 배열하세요",
  translate: "번역하세요",
  correct: "틀린 부분을 고쳐 문장 전체를 다시 쓰세요",
  transform: "지시에 따라 문장을 바꾸세요",
  listen: "듣고 답하세요",
  speak: "말해 보세요",
  read: "글을 읽고 답하세요",
  write: "영어로 써 보세요",
};

export function exerciseTitle(ex: Exercise) {
  return tr(exerciseTitleKo(ex));
}

function exerciseTitleKo(ex: Exercise) {
  if (ex.type === "translate") return ex.direction === "ko-en" ? "영어로 번역하세요" : "한국어로 번역하세요";
  if (ex.type === "speak") return ex.mode === "repeat" ? "듣고 따라 말해 보세요" : "질문에 영어로 답해 보세요";
  if (ex.type === "listen") return ex.mode === "type" ? "듣고 들리는 문장을 쓰세요" : "들리는 것을 고르세요";
  return TITLES[ex.type];
}

/** Whether the current response is complete enough to submit. */
export function canSubmit(r: Response | null): boolean {
  if (!r) return false;
  if (r.kind === "text") return r.value.trim().length > 0;
  if (r.kind === "speech") return r.transcript.trim().length > 0;
  return true;
}

interface Props {
  ex: Exercise;
  response: Response | null;
  setResponse: (r: Response | null) => void;
  locked: boolean;
  onEnter: () => void;
}

function Options({ items, selected, onSelect, locked, correctIndex }: { items: string[]; selected: number | null; onSelect: (i: number) => void; locked: boolean; correctIndex?: number }) {
  return (
    <div className="grid gap-2.5" role="radiogroup">
      {items.map((t, i) => {
        const isSel = selected === i;
        const showRight = locked && correctIndex === i;
        const showWrong = locked && isSel && correctIndex !== i;
        return (
          <button
            key={i}
            role="radio"
            aria-checked={isSel}
            disabled={locked}
            onClick={() => onSelect(i)}
            className={cn(
              "flex items-center gap-3 rounded-2xl border-2 border-b-4 px-4 py-3 text-left font-bold transition",
              showRight ? "border-mint bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200" :
                showWrong ? "animate-shake border-coral bg-red-50 text-red-800 dark:bg-red-950/40 dark:text-red-200" :
                  isSel ? "border-[var(--accent)] bg-sky-50 dark:bg-navy-800" : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-2)]",
            )}
          >
            <span className={cn("grid size-7 shrink-0 place-items-center rounded-lg border-2 text-xs", isSel ? "border-[var(--accent)] text-[var(--accent)]" : "border-[var(--border)] text-[var(--muted)]")}>{i + 1}</span>
            <span className="keep-all">{t}</span>
          </button>
        );
      })}
    </div>
  );
}

function TextAnswer({ value, onChange, locked, placeholder, multiline, onEnter, lang = "en" }: { value: string; onChange: (v: string) => void; locked: boolean; placeholder: string; multiline?: boolean; onEnter: () => void; lang?: string }) {
  const cls = "w-full rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-lg font-bold outline-none transition focus:border-[var(--accent)] disabled:opacity-80";
  if (multiline)
    return <textarea lang={lang} className={cn(cls, "min-h-36 resize-y font-semibold")} value={value} disabled={locked} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} spellCheck={false} autoCapitalize="sentences" />;
  return (
    <input
      lang={lang}
      className={cls}
      value={value}
      disabled={locked}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => e.key === "Enter" && onEnter()}
      placeholder={placeholder}
      spellCheck={false}
      autoComplete="off"
      autoCapitalize="off"
      autoFocus
    />
  );
}

function shuffle<T>(arr: T[], seed: string): T[] {
  const a = [...arr];
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  for (let i = a.length - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0;
    const j = h % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function OrderAnswer({ ex, setResponse, locked }: { ex: Extract<Exercise, { type: "order" }>; setResponse: Props["setResponse"]; locked: boolean }) {
  const bank = useMemo(() => shuffle(ex.words.map((w, i) => ({ w, i })), ex.id), [ex]);
  const [picked, setPicked] = useState<number[]>([]);
  useEffect(() => setPicked([]), [ex.id]);
  const update = (p: number[]) => {
    setPicked(p);
    setResponse(p.length ? { kind: "text", value: p.map((i) => ex.words[i]).join(" ") } : null);
  };
  return (
    <div>
      <div className="mb-4 flex min-h-16 flex-wrap content-start gap-2 border-b-2 border-[var(--border)] pb-3" aria-label={tr("만든 문장")}>
        {picked.map((i) => (
          <button key={i} disabled={locked} onClick={() => update(picked.filter((x) => x !== i))} className="animate-pop rounded-xl border-2 border-b-4 border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-bold">
            {ex.words[i]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2" aria-label={tr("단어 목록")}>
        {bank.map(({ w, i }) => {
          const used = picked.includes(i);
          return (
            <button key={i} disabled={used || locked} onClick={() => update([...picked, i])} className={cn("rounded-xl border-2 border-b-4 px-3 py-2 font-bold transition", used ? "border-transparent bg-[var(--surface-2)] text-transparent" : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-2)]")}>
              {w}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ListenButtons({ text }: { text: string }) {
  useEffect(() => {
    const t = setTimeout(() => speak(text), 300);
    return () => clearTimeout(t);
  }, [text]);
  return (
    <div className="mb-5 flex items-center justify-center gap-3">
      <button onClick={() => speak(text)} className="grid size-20 place-items-center rounded-3xl border-b-4 border-sky-700 bg-[var(--accent)] text-white active:translate-y-1 active:border-b-0" aria-label={tr("다시 듣기")}>
        <Volume2 size={38} />
      </button>
      <button onClick={() => speak(text, { slow: true })} className="grid size-14 place-items-center rounded-2xl border-b-4 border-sky-700 bg-sky-400 text-white active:translate-y-1 active:border-b-0" aria-label={tr("천천히 듣기")}>
        <Turtle size={26} />
      </button>
    </div>
  );
}

function SpeakAnswer({ ex, response, setResponse, locked }: { ex: Extract<Exercise, { type: "speak" }>; response: Response | null; setResponse: Props["setResponse"]; locked: boolean }) {
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [typing, setTyping] = useState(false);
  const stopRef = useRef<() => void>(() => {});
  const [supported, setSupported] = useState(false);
  useEffect(() => setSupported(sttSupported()), []);
  useEffect(() => {
    setTyping(false);
    setInterim("");
    setError(null);
  }, [ex.id]);

  const start = async () => {
    setError(null);
    setInterim("");
    setListening(true);
    try {
      const l = listenOnce(setInterim);
      stopRef.current = l.stop;
      const t = await l.promise;
      if (t.trim()) setResponse({ kind: "speech", transcript: t });
      else setError(tr("소리가 들리지 않았어요. 마이크 가까이에서 다시 말해 보세요."));
    } catch (e) {
      const msg = (e as Error).message;
      setError(msg === "not-allowed" || msg === "service-not-allowed" ? tr("마이크 권한이 거부되었어요. 브라우저 설정에서 마이크를 허용하거나, 아래에서 직접 입력하세요.") : tr("음성 인식에 실패했어요. 다시 시도하거나 직접 입력하세요."));
    } finally {
      setListening(false);
    }
  };

  const transcript = response?.kind === "speech" ? response.transcript : response?.kind === "text" ? response.value : "";
  const live = ex.mode === "respond" && ex.requirements ? checkRequirements(transcript, ex.requirements) : null;

  return (
    <div className="flex flex-col items-center gap-4">
      {ex.mode === "repeat" ? (
        <div className="flex w-full items-center gap-2 rounded-2xl bg-[var(--surface-2)] p-4">
          <p className="flex-1 text-2xl font-black">{ex.target}</p>
          <SpeakButton text={ex.target} size={24} />
          <SpeakButton text={ex.target} slow size={24} />
        </div>
      ) : (
        <div className="w-full rounded-2xl bg-[var(--surface-2)] p-4">
          <div className="flex items-start gap-2"><p className="flex-1 text-lg font-black">{ex.target}</p><SpeakButton text={ex.target} /></div>
          {ex.promptKo && <p className="keep-all text-sm text-[var(--muted)]">{ex.promptKo}</p>}
        </div>
      )}

      {supported && !typing && (
        <button
          disabled={locked}
          onClick={() => (listening ? stopRef.current() : start())}
          className={cn("grid size-24 place-items-center rounded-full border-b-[6px] text-white transition active:translate-y-1 active:border-b-2", listening ? "animate-pulse border-red-700 bg-coral" : "border-sky-700 bg-[var(--accent)]")}
          aria-label={listening ? tr("녹음 중지") : tr("녹음 시작")}
        >
          {listening ? <Square size={34} className="fill-white" /> : <Mic size={40} />}
        </button>
      )}
      {listening && <p className="text-sm font-bold text-[var(--muted)]">{tr("듣고 있어요…")} {interim && <span className="text-[var(--text)]">“{interim}”</span>}</p>}
      {!listening && transcript && !typing && <p className="text-center"><span className="text-sm text-[var(--muted)]">{tr("인식된 문장")}</span><br /><span className="text-lg font-bold">“{transcript}”</span></p>}
      {error && <p className="keep-all text-center text-sm font-bold text-coral">{error}</p>}
      {!supported && <p className="keep-all text-center text-sm text-[var(--muted)]">{tr("이 브라우저는 음성 인식을 지원하지 않아요 (Chrome, Edge, Safari 권장). 소리 내어 말한 뒤 같은 문장을 입력해 주세요.")}</p>}

      {(typing || !supported) && (
        <TextAnswer value={response?.kind === "text" ? response.value : ""} onChange={(v) => setResponse(v ? { kind: "text", value: v } : null)} locked={locked} placeholder={tr("말한 문장을 입력하세요")} onEnter={() => {}} />
      )}
      {supported && !locked && (
        <button onClick={() => { setTyping(!typing); setResponse(null); }} className="flex items-center gap-1 text-sm font-bold text-[var(--muted)] hover:text-[var(--text)]">
          <Keyboard size={16} /> {typing ? tr("마이크로 말하기") : tr("지금은 말할 수 없어요 · 입력하기")}
        </button>
      )}
      {live && (
        <ul className="w-full text-sm">
          {live.map((r) => <li key={r.label} className={cn("flex items-center gap-1.5 font-bold", r.met ? "text-mint" : "text-[var(--muted)]")}>{r.met ? <Check size={16} /> : <span className="inline-block size-4 rounded-full border-2 border-current" />} {r.label}</li>)}
        </ul>
      )}
    </div>
  );
}

export function ExerciseView({ ex, response, setResponse, locked, onEnter }: Props) {
  const text = response?.kind === "text" ? response.value : "";
  const setText = (v: string) => setResponse(v ? { kind: "text", value: v } : null);
  const choice = response?.kind === "choice" ? response.index : null;

  switch (ex.type) {
    case "mcq":
      return (
        <div>
          <p className="keep-all mb-1 text-xl font-black">{ex.prompt}</p>
          {ex.promptKo && <p className="keep-all mb-4 text-[var(--muted)]">{ex.promptKo}</p>}
          {!ex.promptKo && <div className="mb-4" />}
          <Options items={ex.options.map((o) => o.text)} selected={choice} onSelect={(i) => setResponse({ kind: "choice", index: i })} locked={locked} correctIndex={locked ? ex.answer : undefined} />
        </div>
      );
    case "read":
      return (
        <div>
          <div className="mb-4 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="mb-1 flex justify-end"><SpeakButton text={ex.passage} label={tr("지문 듣기")} /></div>
            <p className="leading-8">{ex.passage}</p>
          </div>
          <p className="keep-all mb-3 text-lg font-black">{ex.question}</p>
          <Options items={ex.options.map((o) => o.text)} selected={choice} onSelect={(i) => setResponse({ kind: "choice", index: i })} locked={locked} correctIndex={locked ? ex.answer : undefined} />
        </div>
      );
    case "fill": {
      const [before, after] = ex.sentence.split("___");
      return (
        <div>
          <p className="mb-5 text-2xl font-black leading-relaxed">
            {before}
            <span className="mx-1 inline-block min-w-20 border-b-4 border-[var(--accent)] px-1 text-center text-[var(--accent)]">{text || "\u00a0"}</span>
            {after}
          </p>
          {ex.hint && <p className="mb-3 text-sm text-[var(--muted)]">{tr("힌트")}: {ex.hint}</p>}
          <TextAnswer value={text} onChange={setText} locked={locked} placeholder={tr("빈칸에 들어갈 말")} onEnter={onEnter} />
        </div>
      );
    }
    case "order":
      return (
        <div>
          <p className="keep-all mb-5 rounded-2xl bg-[var(--surface-2)] p-4 text-lg font-bold">{ex.ko}</p>
          <OrderAnswer ex={ex} setResponse={setResponse} locked={locked} />
        </div>
      );
    case "translate":
      return (
        <div>
          <div className="mb-5 flex items-start gap-2 rounded-2xl bg-[var(--surface-2)] p-4">
            <p className="keep-all flex-1 text-xl font-black">{ex.source}</p>
            {ex.direction === "en-ko" && <SpeakButton text={ex.source} />}
          </div>
          <TextAnswer value={text} onChange={setText} locked={locked} placeholder={ex.direction === "ko-en" ? tr("영어로 입력") : tr("한국어로 입력")} onEnter={onEnter} lang={ex.direction === "ko-en" ? "en" : "ko"} />
        </div>
      );
    case "correct":
      return (
        <div>
          <p className="mb-5 rounded-2xl border-2 border-dashed border-coral/60 p-4 text-xl font-black">{ex.sentence}</p>
          <TextAnswer value={text} onChange={setText} locked={locked} placeholder={tr("고친 문장 전체를 입력")} onEnter={onEnter} />
        </div>
      );
    case "transform":
      return (
        <div>
          <p className="keep-all mb-2 font-bold text-[var(--accent)]">{ex.instruction}</p>
          <p className="mb-5 rounded-2xl bg-[var(--surface-2)] p-4 text-xl font-black">{ex.source}</p>
          <TextAnswer value={text} onChange={setText} locked={locked} placeholder={tr("바꾼 문장을 입력")} onEnter={onEnter} />
        </div>
      );
    case "listen":
      return (
        <div>
          <ListenButtons text={ex.audio} />
          {ex.mode === "choose" ? (
            <Options
              items={ex.options ?? []}
              selected={choice}
              onSelect={(i) => setResponse({ kind: "choice", index: i })}
              locked={locked}
              correctIndex={locked ? (ex.options ?? []).indexOf(ex.answers[0]) : undefined}
            />
          ) : (
            <TextAnswer value={text} onChange={setText} locked={locked} placeholder={tr("들은 문장을 입력")} onEnter={onEnter} />
          )}
        </div>
      );
    case "speak":
      return <SpeakAnswer ex={ex} response={response} setResponse={setResponse} locked={locked} />;
    case "write": {
      const live = checkRequirements(text, ex.requirements);
      const words = wordCount(text);
      return (
        <div>
          <p className="text-lg font-black">{ex.prompt}</p>
          <p className="keep-all mb-4 text-[var(--muted)]">{ex.promptKo}</p>
          <TextAnswer value={text} onChange={setText} locked={locked} placeholder={tr("여기에 영어로 쓰세요")} multiline onEnter={() => {}} />
          <ul className="mt-3 grid gap-1 text-sm">
            <li className={cn("flex items-center gap-1.5 font-bold", words >= ex.minWords ? "text-mint" : "text-[var(--muted)]")}>{words >= ex.minWords ? <Check size={16} /> : <X size={16} />} {tr("{n}단어 이상", { n: ex.minWords })} ({words})</li>
            {live.map((r) => (
              <li key={r.label} className={cn("flex items-center gap-1.5 font-bold", r.met ? "text-mint" : "text-[var(--muted)]")}>{r.met ? <Check size={16} /> : <X size={16} />} {r.label}</li>
            ))}
          </ul>
        </div>
      );
    }
  }
}
