"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { courses } from "@/content/courses";
import type { CEFR } from "@/content/types";
import { Button, cn } from "./ui";
import { pick, tr } from "@/lib/i18n";
import { Doodle } from "./art";

const GOALS = [
  { xp: 30, label: "가볍게", desc: "하루 5분" },
  { xp: 50, label: "꾸준히", desc: "하루 10분" },
  { xp: 100, label: "열심히", desc: "하루 20분" },
  { xp: 150, label: "집중", desc: "하루 30분+" },
];

export function Onboarding() {
  const { update, cloud, session } = useStore();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [level, setLevel] = useState<CEFR>("A1");
  const [goal, setGoal] = useState(50);

  const finish = () =>
    update((s) => ({ ...s, profile: { ...s.profile, displayName: name.trim() || "Learner", cefr: level, dailyGoalXp: goal, onboarded: true } }));

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--bg)]">
      <div className="mx-auto flex min-h-dvh max-w-lg flex-col px-6 py-10">
        <div className="mb-8 flex gap-2" aria-hidden>
          {[0, 1, 2].map((i) => (
            <div key={i} className={cn("h-2 flex-1 rounded-full", i <= step ? "bg-[var(--accent)]" : "bg-[var(--surface-2)]")} />
          ))}
        </div>

        {step === 0 && (
          <div className="animate-rise flex flex-1 flex-col">
            <div className="mb-6 flex items-end gap-4">
              <img src="/icon.svg" alt="" className="size-16" />
              <Doodle name="reading" className="h-32 w-40" />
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
              className="mt-2 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-lg font-bold outline-none focus:border-[var(--accent)]"
              autoFocus
            />
            {cloud && !session && (
              <p className="keep-all mt-4 text-sm text-[var(--muted)]">
                {tr("이미 계정이 있나요?")} <Link href="/login" onClick={finish} className="font-bold text-[var(--accent)] underline">{tr("로그인")}</Link> {tr("하면 다른 기기의 진도를 불러옵니다.")}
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
            <div className="mt-6 flex flex-col gap-2">
              {courses.map((c) => (
                <button
                  key={c.level}
                  onClick={() => setLevel(c.level)}
                  className={cn(
                    "flex items-center gap-4 rounded-2xl border-2 px-4 py-3 text-left transition",
                    level === c.level ? "border-[var(--accent)] bg-sky-50 dark:bg-navy-800" : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-2)]",
                  )}
                >
                  <span className="grid size-12 place-items-center rounded-xl bg-[var(--accent)] text-lg font-black text-white">{c.level}</span>
                  <span>
                    <span className="block font-extrabold">{pick(`${c.nameKo} · ${c.name}`, c.name)}</span>
                    <span className="keep-all block text-sm text-[var(--muted)]">{tr(c.description)}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="flex-1" />
            <Button className="mt-8 w-full" onClick={() => setStep(2)}>{tr("계속하기")}</Button>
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
                    "rounded-2xl border-2 p-4 text-left transition",
                    goal === g.xp ? "border-[var(--accent)] bg-sky-50 dark:bg-navy-800" : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-2)]",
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
