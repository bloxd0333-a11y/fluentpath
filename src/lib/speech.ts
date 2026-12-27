"use client";

// Browser speech: text-to-speech (speechSynthesis) and speech recognition
// (Web Speech API, available in Chrome, Edge and Safari; not in Firefox).

let cachedVoice: SpeechSynthesisVoice | null | undefined;

function englishVoice(): SpeechSynthesisVoice | null {
  if (cachedVoice !== undefined) return cachedVoice;
  const voices = window.speechSynthesis?.getVoices() ?? [];
  if (!voices.length) return null;
  cachedVoice =
    voices.find((v) => v.lang === "en-US" && /natural|neural|google|samantha|aria|jenny/i.test(v.name)) ??
    voices.find((v) => v.lang === "en-US") ??
    voices.find((v) => v.lang.startsWith("en")) ??
    null;
  return cachedVoice;
}

export const ttsSupported = () => typeof window !== "undefined" && "speechSynthesis" in window;

/** "M: Hello.\nW: Hi." → one entry per line. Null unless at least two speakers are labelled. */
export function dialogueLines(text: string): { who: string; text: string }[] | null {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const parsed = lines.map((l) => l.match(/^([A-Z][A-Za-z.' ]{0,18}): (.+)$/));
  if (parsed.some((m) => !m) || new Set(parsed.map((m) => m![1])).size < 2) return null;
  return parsed.map((m) => ({ who: m![1], text: m![2] }));
}

/** Read a dialogue with a different voice (or at least a different pitch) for each speaker. */
function speakDialogue(lines: { who: string; text: string }[], opts: { slow?: boolean; onEnd?: () => void }) {
  const main = englishVoice();
  const other = window.speechSynthesis.getVoices().find((v) => v.lang === "en-US" && v.name !== main?.name) ?? main;
  const speakers = [...new Set(lines.map((l) => l.who))];
  lines.forEach((l, i) => {
    const n = speakers.indexOf(l.who);
    const u = new SpeechSynthesisUtterance(l.text);
    u.lang = "en-US";
    const v = n % 2 ? other : main;
    if (v) u.voice = v;
    u.pitch = [1.1, 0.8, 1.3][n % 3];
    u.rate = opts.slow ? 0.65 : 0.95;
    if (i === lines.length - 1 && opts.onEnd) u.onend = opts.onEnd;
    window.speechSynthesis.speak(u);
  });
}

export function speak(text: string, opts: { slow?: boolean; onEnd?: () => void } = {}) {
  if (!ttsSupported()) return false;
  window.speechSynthesis.cancel();
  const lines = dialogueLines(text);
  if (lines) {
    speakDialogue(lines, opts);
    return true;
  }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  const v = englishVoice();
  if (v) u.voice = v;
  u.rate = opts.slow ? 0.65 : 0.95;
  if (opts.onEnd) u.onend = opts.onEnd;
  window.speechSynthesis.speak(u);
  return true;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoice = undefined;
  };
}

interface RecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string; confidence: number }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}

function Recognition(): (new () => RecognitionLike) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => RecognitionLike; webkitSpeechRecognition?: new () => RecognitionLike };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export const sttSupported = () => Recognition() !== null;

/** Listen once. Resolves with the best transcript (possibly empty). */
export function listenOnce(onInterim?: (t: string) => void): { promise: Promise<string>; stop: () => void } {
  const R = Recognition();
  if (!R) return { promise: Promise.reject(new Error("unsupported")), stop: () => {} };
  const rec = new R();
  rec.lang = "en-US";
  rec.interimResults = true;
  rec.maxAlternatives = 3;
  rec.continuous = false;
  let final = "";
  const promise = new Promise<string>((resolve, reject) => {
    rec.onresult = (e) => {
      let text = "";
      for (let i = 0; i < e.results.length; i++) text += e.results[i][0].transcript;
      onInterim?.(text);
      if (e.results[e.results.length - 1].isFinal) final = text;
      else final = final || text;
    };
    rec.onerror = (e) => {
      if (e.error === "no-speech" || e.error === "aborted") resolve(final);
      else reject(new Error(e.error));
    };
    rec.onend = () => resolve(final);
  });
  rec.start();
  return { promise, stop: () => rec.stop() };
}
