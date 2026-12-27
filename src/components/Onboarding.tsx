"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { courses } from "@/content/courses";
import type { CEFR } from "@/content/types";
import { Button, cn } from "./ui";
import { pick, tr } from "@/lib/i18n";
import { DoodleArt } from "./art";
import { applyPlacement } from "@/lib/progress";
import { PlacementTest } from "./PlacementTest";

const GOALS = [
  { xp: 30, label: "가볍게", desc: "하루 5분" },
  { xp: 50, label: "꾸준히", desc: "하루 10분" },
  { xp: 100, label: "열심히", desc: "하루 20분" },
  { xp: 150, label: "집중", desc: "하루 30분+" },
];

export function Onboarding() {
  const { state, update, cloud, session } = useStore();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [level, setLevel] = useState<CEFR>("A0");
  const [goal, setGoal] = useState(50);
  const [testing, setTesting] = useState(false);
  /** Starting unit found by the level test. */
  const [startAt, setStartAt] = useState<string | null>(state.placement?.unitId ?? null);

  const finish = () =>
    update((s) => {
      const next = { ...s, profile: { ...s.profile, displayName: name.trim() || "Learner", cefr: level, dailyGoalXp: goal, onboarded: true } };
      return startAt ? applyPlacement(next, startAt) : next;
    });

  if (testing) {
    const leave = (unitId: string | null) => {
      setStartAt(unitId);
      setTesting(false);
      setStep(2);
    };
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--bg)]">
        <div className="mx-auto max-w-2xl px-4">
          <PlacementTest
            onExit={() => setTesting(false)}
            onStart={leave}
            decline={{ label: tr("처음부터 시작하기"), onClick: () => { setLevel("A0"); leave(null); } }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--bg)]">
      <div className="mx-auto flex min-h-dvh max-w-lg flex-col px-6 py-10">
        <div className="mb-8 flex gap-2" aria-hidden>
          {[0, 1, 2].map((i) => (
            <div key={i} className={cn("h-1.5 flex-1 rounded-[1px]", i <= step ? "bg-[var(--accent)]" : "bg-[var(--border)]")} />
          ))}
        </div>

        {step === 0 && (
          <div className="animate-rise flex flex-1 flex-col">
            <div className="panel mb-7 flex h-52 items-end justify-center overflow-hidden rounded-[var(--radius-card)]">
              <DoodleArt name="reading-side" className="-mb-8 h-60" />
            </div>
            <h1 className="text-3xl font-black">{tr("FluentPath에 오신 것을 환영해요!")}</h1>
            <p className="keep-all mt-3 text-[var(--muted)]">
              {tr("문법·어휘·발음을 한국어로 자세히 이해하고, 매일 조금씩 꾸준히 실력을 쌓는 영어 학습 앱입니다.")}
            </p>
            <label className="mt-8 font-extrabold" htmlFor="ob-name">{tr("어떻게 불러 드릴까요?")}</label>
            <input
              id="ob-name"
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 24))}
              placeholder={tr("이름 또는 닉네임")}
              className="mt-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-lg font-bold outline-none focus:border-[var(--accent)]"
              autoFocus
            />
            {cloud && !session && (
              <p className="keep-all mt-4 text-sm text-[var(--muted)]">
                {tr("이미 계정이 있나요?")} <Link href="/login" onClick={finish} className="font-bold text-[var(--accent-ink)] underline">{tr("로그인")}</Link> {tr("하면 다른 기기의 진도를 불러옵니다.")}
              </p>
            )}
            <div className="flex-1" />
            <Button className="mt-8 w-full" onClick={() => setStep(1)}>{tr("계속하기")}</Button>
          </div>
        )}

        {step === 1 && (
          <div className="animate-rise flex flex-1 flex-col">
            <h1 className="text-2xl font-black">{tr("지금 영어 실력은 어느 정도인가요?")}</h1>
            <p className="keep-all mt-2 text-sm text-[var(--muted)]">{tr("언제든 프로필에서 바꿀 수 있어요. 다른 레벨의 첫 단원도 항상 열려 있습니다.")}</p>
            <button onClick={() => setTesting(true)} className="panel mt-6 rounded-xl px-5 py-4 text-left transition hover:opacity-90">
              <span className="block text-lg font-extrabold">{tr("레벨 테스트로 시작 지점 찾기")}</span>
              <span className="keep-all mt-1 block text-sm">{tr("약 5분이면 내 실력에 맞는 단원을 찾아 드려요.")}</span>
            </button>
            <p className="keep-all mt-6 font-bold">{tr("또는 직접 고르세요")}</p>
            <div className="mt-2 flex flex-col gap-2">
              {courses.map((c) => (
                <button
                  key={c.level}
                  onClick={() => setLevel(c.level)}
                  className={cn(
                    "flex items-center gap-4 rounded-xl border px-4 py-3 text-left transition",
                    level === c.level ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-2)]",
                  )}
                >
                  <span className="w-12 shrink-0 font-display text-2xl font-bold text-[var(--accent-ink)]">{c.level}</span>
                  <span>
                    <span className="block font-extrabold">{pick(`${c.nameKo} · ${c.name}`, c.name)}</span>
                    <span className="keep-all block text-sm text-[var(--muted)]">{tr(c.description)}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="flex-1" />
            <Button className="mt-8 w-full" onClick={() => { setStartAt(null); setStep(2); }}>{tr("계속하기")}</Button>
          </div>
        )}

        {step === 2 && (
          <div className="animate-rise flex flex-1 flex-col">
            <h1 className="text-2xl font-black">{tr("하루 목표를 정해 볼까요?")}</h1>
            <p className="keep-all mt-2 text-sm text-[var(--muted)]">{tr("작게 시작해서 매일 지키는 것이 가장 효과적이에요.")}</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {GOALS.map((g) => (
                <button
                  key={g.xp}
                  onClick={() => setGoal(g.xp)}
                  className={cn(
                    "rounded-xl border p-4 text-left transition",
                    goal === g.xp ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-2)]",
                  )}
                >
                  <span className="block text-lg font-black">{tr(g.label)}</span>
                  <span className="block text-sm text-[var(--muted)]">{tr(g.desc)} · {g.xp} XP</span>
                </button>
              ))}
            </div>
            <div className="flex-1" />
            <Button className="mt-8 w-full" onClick={finish}>{tr("학습 시작하기")}</Button>
          </div>
        )}
      </div>
    </div>
  );
}
