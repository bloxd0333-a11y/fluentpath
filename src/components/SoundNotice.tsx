"use client";

import { useEffect, useState } from "react";
import { NO_SOUND_EVENT } from "@/lib/speech";
import { tr } from "@/lib/i18n";

/** Says so when a listen button could not make any sound, instead of leaving the learner in silence. */
export function SoundNotice() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const show = () => {
      setShown(true);
      clearTimeout(timer);
      timer = setTimeout(() => setShown(false), 6000);
    };
    window.addEventListener(NO_SOUND_EVENT, show);
    return () => {
      clearTimeout(timer);
      window.removeEventListener(NO_SOUND_EVENT, show);
    };
  }, []);
  if (!shown) return null;
  return (
    <p role="status" className="keep-all fixed inset-x-4 top-4 z-50 mx-auto max-w-md rounded-xl border border-[var(--text)] bg-[var(--surface)] px-4 py-3 text-center font-bold">
      {tr("이 브라우저에서는 이 소리를 재생할 수 없어요. Chrome이나 Safari에서 열어 보세요.")}
    </p>
  );
}
