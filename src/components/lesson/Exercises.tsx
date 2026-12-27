"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Keyboard, Mic, Square, Volume2, Turtle, X } from "lucide-react";
import type { Exercise } from "@/content/types";
import type { Response } from "@/lib/grading";
import { checkRequirements, wordCount } from "@/lib/grading";
import { listenOnce, speak, stopSpeaking, sttSupported } from "@/lib/speech";
import { SpeakButton } from "./Teaching";
import { cn } from "@/components/ui";
import { PenRing, PenSlash } from "@/components/pen";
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
  if (ex.type === "order" && ex.spell) return "글자를 순서대로 눌러 단어를 만드세요";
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

const NO_OPTIONS: string[] = [];

/** Choices whose own labels give their order ("[1]", "(A)") stay as written. */
const LABELLED = /^[[(]?[A-D1-4][\])]?$/;

function Options({ seed, items, selected, onSelect, locked, correctIndex }: { seed: string; items: string[]; selected: number | null; onSelect: (i: number) => void; locked: boolean; correctIndex?: number }) {
  // Mixed on screen (the same way every time), because lessons may list the right answer first.
  const order = useMemo(() => {
    const idx = items.map((_, i) => i);
    return items.every((t) => LABELLED.test(t)) ? idx : shuffle(idx, seed);
  }, [items, seed]);
  return (
    <div className="grid gap-2" role="radiogroup">
      {order.map((i, pos) => {
        const t = items[i];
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
              "flex items-center gap-3 rounded-2xl border px-3.5 py-3 text-left text-lg transition-colors",
              showRight ? "border-mint bg-[var(--right-bg)]" :
                showWrong ? "animate-shake border-coral bg-[var(--wrong-bg)]" :
                  isSel ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-2)]",
            )}
          >
            <span className="relative grid size-7 shrink-0 place-items-center">
              <span className={cn("font-study", isSel || showRight ? "font-bold" : "text-[var(--muted)]")}>{pos + 1}</span>
              {showRight ? <PenRing className="absolute inset-0 size-7 text-mint" /> : showWrong ? <PenSlash className="absolute inset-0 size-7 text-coral" /> : null}
            </span>
            <span className="keep-all font-study">{t}</span>
          </button>
        );
      })}
    </div>
  );
}

function TextAnswer({ value, onChange, locked, placeholder, multiline, onEnter, lang = "en" }: { value: string; onChange: (v: string) => void; locked: boolean; placeholder: string; multiline?: boolean; onEnter: () => void; lang?: string }) {
  const cls = "w-full bg-[var(--surface)] px-2 text-2xl outline-none placeholder:font-sans placeholder:text-base placeholder:text-[var(--muted)]";
  // English is written on four-line ruled paper; Korean on a plain line.
  const paper = lang === "en" ? "four-line" : "rounded-xl border border-[var(--border)] px-4 py-3 !text-lg focus:border-[var(--accent)]";
  if (multiline)
    return <textarea lang={lang} className={cn(cls, paper, "block min-h-44 resize-y !bg-local !text-xl")} value={value} disabled={locked} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} spellCheck={false} autoCapitalize="sentences" />;
  return (
    <input
      lang={lang}
      className={cn(cls, paper, lang === "en" && "h-[2em] border-l-2 border-[var(--accent)]")}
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
  const bank = useMemo(() => {
    const tiles = shuffle(ex.words.map((w, i) => ({ w, i })), ex.id);
    // A short word can come out of the shuffle already in order.
    return tiles.map((t) => t.w).join(" ") === ex.words.join(" ") ? tiles.reverse() : tiles;
  }, [ex]);
  const [picked, setPicked] = useState<number[]>([]);
  useEffect(() => setPicked([]), [ex.id]);
  const update = (p: number[]) => {
    setPicked(p);
    setResponse(p.length ? { kind: "text", value: p.map((i) => ex.words[i]).join(" ") } : null);
  };
  return (
    <div>
      <div className={cn("four-line mb-6 flex min-h-[4em] flex-wrap content-start text-2xl", !ex.spell && "gap-x-2")} aria-label={tr("만든 문장")}>
        {picked.map((i) => (
          <button key={i} disabled={locked} onClick={() => update(picked.filter((x) => x !== i))} className={cn("animate-pop h-[2em] rounded-[3px] hover:line-through", !ex.spell && "px-1")}>
            {ex.words[i]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2" aria-label={tr("단어 목록")}>
        {bank.map(({ w, i }) => {
          const used = picked.includes(i);
          return (
            <button key={i} disabled={used || locked} onClick={() => update([...picked, i])} className={cn("rounded-xl border px-3.5 py-2 font-study text-lg transition-colors", used ? "border-transparent bg-[var(--surface-2)] text-transparent" : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-2)]")}>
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
    return () => {
      clearTimeout(t);
      stopSpeaking();
    };
  }, [text]);
  return (
    <div className="mb-6 flex items-center gap-3">
      <button onClick={() => speak(text)} className="grid size-20 place-items-center rounded-full bg-[var(--accent)] text-[var(--on-accent)]" aria-label={tr("다시 듣기")}>
        <Volume2 size={38} />
      </button>
      <button onClick={() => speak(text, { slow: true })} className="grid size-14 place-items-center rounded-full border border-[var(--text)]" aria-label={tr("천천히 듣기")}>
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
          <p className="flex-1 font-study text-2xl">{ex.target}</p>
          <SpeakButton text={ex.target} size={24} />
          <SpeakButton text={ex.target} slow size={24} />
        </div>
      ) : (
        <div className="w-full rounded-2xl bg-[var(--surface-2)] p-4">
          <div className="flex items-start gap-2"><p className="flex-1 font-study text-xl">{ex.target}</p><SpeakButton text={ex.target} /></div>
          {ex.promptKo && <p className="keep-all text-sm text-[var(--muted)]">{ex.promptKo}</p>}
        </div>
      )}

      {supported && !typing && (
        <button
          disabled={locked}
          onClick={() => (listening ? stopRef.current() : start())}
          className={cn("grid size-24 place-items-center rounded-full", listening ? "animate-pulse bg-coral text-[var(--surface)]" : "bg-[var(--accent)] text-[var(--on-accent)]")}
          aria-label={listening ? tr("녹음 중지") : tr("녹음 시작")}
        >
          {listening ? <Square size={34} className="fill-current" /> : <Mic size={40} />}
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
          <p className="keep-all mb-1 font-study text-2xl leading-snug">{ex.prompt}</p>
          {ex.promptKo && <p className="keep-all mb-4 text-[var(--muted)]">{ex.promptKo}</p>}
          {!ex.promptKo && <div className="mb-4" />}
          <Options seed={ex.id} items={ex.options.map((o) => o.text)} selected={choice} onSelect={(i) => setResponse({ kind: "choice", index: i })} locked={locked} correctIndex={locked ? ex.answer : undefined} />
        </div>
      );
    case "read":
      return (
        <div>
          <div className="mb-6 border-y border-[var(--text)] py-4">
            <div className="mb-1 flex justify-end"><SpeakButton text={ex.passage} label={tr("지문 듣기")} /></div>
            <p className="whitespace-pre-line font-study text-lg leading-8">{ex.passage}</p>
          </div>
          <p className="keep-all mb-3 text-lg font-black">{ex.question}</p>
          <Options seed={ex.id} items={ex.options.map((o) => o.text)} selected={choice} onSelect={(i) => setResponse({ kind: "choice", index: i })} locked={locked} correctIndex={locked ? ex.answer : undefined} />
        </div>
      );
    case "fill": {
      const [before, after] = ex.sentence.split("___");
      return (
        <div>
          <p className="mb-6 font-study text-2xl leading-relaxed">
            {before}
            <span className="mx-1 inline-block min-w-20 border-b-2 border-[var(--text)] px-1 text-center font-bold text-[var(--accent-ink)]">{text || "\u00a0"}</span>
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
          <p className="keep-all mb-6 text-xl font-bold">{ex.ko}</p>
          <OrderAnswer ex={ex} setResponse={setResponse} locked={locked} />
        </div>
      );
    case "translate":
      return (
        <div>
          <div className="mb-6 flex items-start gap-2">
            <p className={cn("keep-all flex-1 text-xl", ex.direction === "en-ko" ? "font-study" : "font-bold")}>{ex.source}</p>
            {ex.direction === "en-ko" && <SpeakButton text={ex.source} />}
          </div>
          <TextAnswer value={text} onChange={setText} locked={locked} placeholder={ex.direction === "ko-en" ? tr("영어로 입력") : tr("한국어로 입력")} onEnter={onEnter} lang={ex.direction === "ko-en" ? "en" : "ko"} />
        </div>
      );
    case "correct":
      return (
        <div>
          <p className="mb-6 font-study text-2xl leading-relaxed underline decoration-[var(--pen)] decoration-wavy decoration-1 underline-offset-8">{ex.sentence}</p>
          <TextAnswer value={text} onChange={setText} locked={locked} placeholder={tr("고친 문장 전체를 입력")} onEnter={onEnter} />
        </div>
      );
    case "transform":
      return (
        <div>
          <p className="keep-all mb-2 font-bold text-[var(--accent-ink)]">{ex.instruction}</p>
          <p className="mb-6 font-study text-2xl">{ex.source}</p>
          <TextAnswer value={text} onChange={setText} locked={locked} placeholder={tr("바꾼 문장을 입력")} onEnter={onEnter} />
        </div>
      );
    case "listen":
      return (
        <div>
          <ListenButtons text={ex.audio} />
          {ex.question && <p className="keep-all mb-3 font-study text-xl">{ex.question}</p>}
          {ex.mode === "choose" ? (
            <Options
              seed={ex.id}
              items={ex.options ?? NO_OPTIONS}
              selected={choice}
              onSelect={(i) => setResponse({ kind: "choice", index: i })}
              locked={locked}
              correctIndex={locked ? (ex.options ?? []).indexOf(ex.answers[0]) : undefined}
            />
          ) : (
            <TextAnswer value={text} onChange={setText} locked={locked} placeholder={tr("들은 문장을 입력")} onEnter={onEnter} />
          )}
          {locked && ex.question && (
            <div className="mt-6 border-y border-[var(--text)] py-4">
              <p className="mb-1 text-sm font-bold">{tr("들은 내용")}</p>
              <p className="whitespace-pre-line font-study text-lg leading-8">{ex.audio}</p>
            </div>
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
          <p className="font-study text-xl">{ex.prompt}</p>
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
