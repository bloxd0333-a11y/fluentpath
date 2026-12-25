"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Bot, MessageCircle, PenLine, ScanText, Send, Square, User } from "lucide-react";
import { useStore } from "@/lib/store";
import { weakestTags } from "@/lib/progress";
import { tagLabel } from "@/lib/tags";
import { Button, Card, Spinner, cn } from "@/components/ui";
import { tr } from "@/lib/i18n";

type Mode = "chat" | "analyze" | "writing";
const MODES: { id: Mode; label: string; icon: typeof Bot; placeholder: string; intro: string }[] = [
  { id: "chat", label: "질문하기", icon: MessageCircle, placeholder: "예: 'I have been to'와 'I went to'는 어떻게 달라요?", intro: "헷갈리는 문법, 표현의 뉘앙스, 발음 문제 등 무엇이든 한국어로 물어보세요. 예문이나 연습 문제를 만들어 달라고 해도 돼요." },
  { id: "analyze", label: "문장 분석기", icon: ScanText, placeholder: "분석할 영어 문장을 입력하세요", intro: "영어 문장을 입력하면 주어·동사·목적어·절·시제·문법 구조를 한국어로 분석하고, 어색한 부분이 있으면 고쳐 줍니다." },
  { id: "writing", label: "쓰기 연구실", icon: PenLine, placeholder: "영어로 쓴 문단이나 에세이를 붙여 넣으세요", intro: "영어로 쓴 글을 넣으면 문법 오류와 더 나은 어휘를 한국어로 설명하고, 100점 만점 점수를 매겨 줍니다." },
];

interface Msg { role: "user" | "assistant"; content: string }

/** Minimal, safe Markdown: headings, bold, lists, tables, code. Text is escaped first. */
function renderMarkdown(md: string): string {
  const esc = md.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const lines = esc.split("\n");
  const out: string[] = [];
  let i = 0;
  const inline = (s: string) => s.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`([^`]+)`/g, "<code class='rounded bg-[var(--surface-2)] px-1'>$1</code>");
  while (i < lines.length) {
    const l = lines[i];
    if (/^\|.*\|$/.test(l.trim()) && i + 1 < lines.length && /^\|[\s:-|]+\|$/.test(lines[i + 1].trim())) {
      const head = l.trim().slice(1, -1).split("|").map((c) => `<th class='p-2 text-left'>${inline(c.trim())}</th>`).join("");
      i += 2;
      const rows: string[] = [];
      while (i < lines.length && /^\|.*\|$/.test(lines[i].trim())) {
        rows.push(`<tr class='border-t border-[var(--border)]'>${lines[i].trim().slice(1, -1).split("|").map((c) => `<td class='p-2 align-top'>${inline(c.trim())}</td>`).join("")}</tr>`);
        i++;
      }
      out.push(`<div class='my-2 overflow-x-auto rounded-xl border border-[var(--border)]'><table class='w-full text-sm'><thead class='bg-[var(--surface-2)]'><tr>${head}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`);
      continue;
    }
    if (/^#{1,3} /.test(l)) out.push(`<h4 class='mt-3 mb-1 font-black text-[var(--accent-ink)]'>${inline(l.replace(/^#+ /, ""))}</h4>`);
    else if (/^\s*[-*] /.test(l)) out.push(`<li class='ml-5 list-disc'>${inline(l.replace(/^\s*[-*] /, ""))}</li>`);
    else if (/^\s*\d+\. /.test(l)) out.push(`<li class='ml-5 list-decimal'>${inline(l.replace(/^\s*\d+\. /, ""))}</li>`);
    else if (l.trim() === "") out.push("<div class='h-2'></div>");
    else out.push(`<p>${inline(l)}</p>`);
    i++;
  }
  return out.join("");
}

function TutorInner() {
  const params = useSearchParams();
  const { state } = useStore();
  const initialMode = (["chat", "analyze", "writing"].includes(params.get("mode") ?? "") ? params.get("mode") : "chat") as Mode;
  const [mode, setMode] = useState<Mode>(initialMode);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState(params.get("q") ?? "");
  const [busy, setBusy] = useState(false);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const abort = useRef<AbortController | null>(null);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/tutor").then((r) => r.json()).then((d) => setConfigured(!!d.configured)).catch(() => setConfigured(false));
  }, []);
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs]);

  const send = async () => {
    const text = input.trim();
    if (!text || busy) return;
    // Analyzer and writing lab are one-shot; chat keeps the conversation.
    const history: Msg[] = mode === "chat" ? [...msgs, { role: "user", content: text }] : [{ role: "user", content: text }];
    setMsgs([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    const ctrl = new AbortController();
    abort.current = ctrl;
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, level: state.profile.cefr, weaknesses: weakestTags(state, 3).map((w) => tagLabel(w.tag)), messages: history }),
        signal: ctrl.signal,
      });
      if (res.status === 503) {
        setConfigured(false);
        setMsgs(history);
        return;
      }
      if (!res.ok || !res.body) throw new Error(String(res.status));
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let acc = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        setMsgs([...history, { role: "assistant", content: acc }]);
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") setMsgs([...history, { role: "assistant", content: tr("⚠️ AI 튜터에 연결하지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.") }]);
    } finally {
      setBusy(false);
      abort.current = null;
    }
  };

  const m = MODES.find((x) => x.id === mode)!;

  return (
    <div className="mx-auto flex max-w-3xl flex-col">
      <h1 className="text-3xl font-bold">{tr("AI 튜터")}</h1>
      <div className="my-4 flex gap-2 overflow-x-auto" role="tablist">
        {MODES.map((x) => (
          <button key={x.id} role="tab" aria-selected={mode === x.id} onClick={() => { setMode(x.id); setMsgs([]); }} className={cn("flex shrink-0 items-center gap-1.5 rounded-xl border px-4 py-2 font-extrabold", mode === x.id ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]")}>
            <x.icon size={18} /> {tr(x.label)}
          </button>
        ))}
      </div>

      {configured === false && (
        <Card className="mb-4 border-gold p-4">
          <p className="font-black">{tr("AI 튜터가 아직 연결되지 않았어요")}</p>
          <p className="keep-all mt-1 text-sm text-[var(--muted)]">
            {tr("이 기능은 서버에 Anthropic API 키(ANTHROPIC_API_KEY)가 설정되어야 작동합니다. 관리자가 배포 환경 변수에 키를 추가하면 바로 사용할 수 있어요. 그 전까지는 레슨의 한국어 설명과 해설을 이용해 주세요.")}
          </p>
        </Card>
      )}

      <Card className="mb-4 p-4">
        <p className="keep-all text-sm">{tr(m.intro)}</p>
        <p className="keep-all mt-2 text-xs text-[var(--muted)]">{tr("AI 튜터는 확실하지 않은 내용은 확실하지 않다고 말하도록 설정되어 있지만, 실수할 수 있어요. 중요한 내용은 레슨 설명과 함께 확인하세요. 현재 수준 {level}에 맞춰 답합니다.", { level: state.profile.cefr })}</p>
      </Card>

      <div className="flex flex-col gap-3 pb-44">
        {msgs.map((msg, i) => (
          <div key={i} className={cn("flex gap-2", msg.role === "user" && "flex-row-reverse")}>
            <span className={cn("grid size-8 shrink-0 place-items-center rounded-full", msg.role === "user" ? "bg-[var(--surface-2)]" : "bg-[var(--accent)] text-[var(--on-accent)]")}>{msg.role === "user" ? <User size={16} /> : <Bot size={16} />}</span>
            <div className={cn("keep-all max-w-[85%] rounded-2xl px-4 py-3 leading-7", msg.role === "user" ? "whitespace-pre-wrap bg-[var(--accent)] text-[var(--on-accent)]" : "border-2 border-[var(--border)] bg-[var(--surface)]")}>
              {msg.role === "assistant" ? (msg.content ? <div dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }} /> : <span className="animate-pulse text-[var(--muted)]">{tr("생각 중…")}</span>) : msg.content}
            </div>
          </div>
        ))}
        <div ref={end} />
      </div>

      <div className="fixed inset-x-0 bottom-16 z-30 border-t border-[var(--border)] bg-[var(--bg)] md:bottom-0 md:left-auto md:right-auto md:w-full md:max-w-3xl">
        <div className="mx-auto flex max-w-3xl items-end gap-2 px-4 py-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, 6000))}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && mode !== "writing") { e.preventDefault(); send(); } }}
            placeholder={tr(m.placeholder)}
            rows={mode === "writing" ? 5 : 2}
            className="flex-1 resize-none rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-semibold outline-none focus:border-[var(--accent)]"
            disabled={configured === false}
          />
          {busy ? (
            <Button variant="secondary" onClick={() => abort.current?.abort()} aria-label={tr("중지")}><Square size={18} /></Button>
          ) : (
            <Button onClick={send} disabled={!input.trim() || configured === false} aria-label={tr("보내기")}><Send size={18} /></Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TutorPage() {
  return <Suspense fallback={<Spinner />}><TutorInner /></Suspense>;
}
