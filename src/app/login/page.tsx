"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { supabase } from "@/lib/supabase";
import { Button, ButtonLink, Card, Empty, cn } from "@/components/ui";
import { tr } from "@/lib/i18n";

export default function LoginPage() {
  const { session, cloud } = useStore();
  const router = useRouter();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (session) router.replace("/profile");
  }, [session, router]);

  if (!cloud)
    return <Empty icon="Users" doodle="coffee" title={tr("계정 서버가 아직 연결되지 않았어요")} body={tr("지금은 이 브라우저에 진도가 저장돼요. 서버가 연결되면 로그인해서 여러 기기에서 이어서 학습할 수 있어요.")} action={<ButtonLink href="/" className="mt-3">{tr("학습으로")}</ButtonLink>} />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const sb = supabase()!;
    setBusy(true);
    setMsg(null);
    try {
      if (mode === "in") {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: new URL("./", location.href).href } });
        if (error) throw error;
        if (!data.session) setMsg({ ok: true, text: tr("확인 메일을 보냈어요. 메일의 링크를 누르면 가입이 완료됩니다. 지금까지의 게스트 진도는 첫 로그인 때 계정으로 옮겨져요.") });
      }
    } catch (err) {
      const m = (err as Error).message;
      setMsg({
        ok: false,
        text: /invalid login/i.test(m) ? tr("이메일 또는 비밀번호가 올바르지 않아요.") : /already registered/i.test(m) ? tr("이미 가입된 이메일이에요. 로그인해 주세요.") : /password/i.test(m) ? tr("비밀번호는 6자 이상이어야 해요.") : `${tr("오류")}: ${m}`,
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-sm pt-6">
      <h1 className="mb-1 text-3xl font-bold">{mode === "in" ? tr("로그인") : tr("계정 만들기")}</h1>
      <p className="keep-all mb-5 text-sm text-[var(--muted)]">{tr("계정이 있으면 진도가 클라우드에 저장되어 어느 기기에서든 이어서 학습할 수 있어요.")}</p>
      <Card className="p-5">
        <div className="mb-4 grid grid-cols-2 gap-2">
          {(["in", "up"] as const).map((m) => (
            <button key={m} onClick={() => setMode(m)} className={cn("rounded-xl py-2 font-extrabold", mode === m ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface-2)] text-[var(--muted)]")}>{m === "in" ? tr("로그인") : tr("회원가입")}</button>
          ))}
        </div>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label className="text-sm font-bold">{tr("이메일")}
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-semibold outline-none focus:border-[var(--accent)]" />
          </label>
          <label className="text-sm font-bold">{tr("비밀번호")}
            <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "in" ? "current-password" : "new-password"} className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-semibold outline-none focus:border-[var(--accent)]" />
          </label>
          <Button disabled={busy}>{busy ? tr("처리 중…") : mode === "in" ? tr("로그인") : tr("가입하기")}</Button>
        </form>
        {msg && <p className={cn("keep-all mt-3 text-sm font-bold", msg.ok ? "text-mint" : "text-coral")}>{msg.text}</p>}
      </Card>
    </div>
  );
}
