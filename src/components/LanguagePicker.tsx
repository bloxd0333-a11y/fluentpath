"use client";

import { useState } from "react";
import { Check, Languages } from "lucide-react";
import { useStore } from "@/lib/store";
import { LANGUAGES, browserLang, type Lang } from "@/lib/i18n";
import { DICTS } from "@/lib/i18n-dicts";
import { Button, cn } from "./ui";

/** First screen: choose the language of the app's menus and buttons. */
export function LanguagePicker() {
  const { update } = useStore();
  const [lang, setLang] = useState<Lang>(() => browserLang());
  const say = (ko: string) => (lang === "ko" ? ko : DICTS[lang]?.[ko] ?? DICTS.en[ko] ?? ko);

  const confirm = () => update((s) => ({ ...s, profile: { ...s.profile, uiLang: lang } }));

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--bg)]" lang={lang}>
      <div className="mx-auto flex min-h-dvh max-w-2xl flex-col px-6 py-10">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid size-14 place-items-center rounded-2xl bg-[var(--accent)] text-white"><Languages size={30} /></span>
          <div>
            <h1 className="text-2xl font-black">{say("언어를 선택하세요")}</h1>
            <p className="text-sm font-bold text-[var(--muted)]">Choose your language · 언어 선택</p>
          </div>
        </div>
        <p className="keep-all mb-5 text-sm text-[var(--muted)]">{say("메뉴와 버튼이 이 언어로 표시됩니다. 레슨 설명은 한국어로 제공됩니다. 나중에 프로필에서 바꿀 수 있어요.")}</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Language">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              role="radio"
              aria-checked={lang === l.code}
              onClick={() => setLang(l.code)}
              className={cn(
                "flex items-center gap-3 rounded-2xl border-2 px-3 py-3 text-left transition",
                lang === l.code ? "border-[var(--accent)] bg-sky-50 dark:bg-navy-800" : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-2)]",
              )}
            >
              <span className="text-2xl" aria-hidden>{l.flag}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-extrabold" lang={l.code}>{l.native}</span>
                <span className="block truncate text-xs text-[var(--muted)]">{l.english}</span>
              </span>
              {lang === l.code && <Check size={18} className="shrink-0 text-[var(--accent)]" />}
            </button>
          ))}
        </div>
        <div className="flex-1" />
        <Button className="mt-8 w-full" onClick={confirm}>{say("계속하기")}</Button>
      </div>
    </div>
  );
}
