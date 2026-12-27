"use client";

// Sound for lessons, and speech recognition.
//
// English is played from recorded files (made by scripts/audio), because the browser's own
// voice is missing or silent in some places, such as the browser inside the Claude app. Text
// without a file, such as a sentence the learner types, falls back to the browser's voice.
// Recognition uses the Web Speech API (Chrome, Edge and Safari; not Firefox).

import { audioPath } from "./audio-key";

/** Folder of the recorded files, or "" where they can't be reached. */
const AUDIO_BASE = process.env.NEXT_PUBLIC_AUDIO_BASE ?? "https://bloxd0333-a11y.github.io/fluentpath/audio/";

/** Sent on window when neither a file nor the browser's voice could make a sound. */
export const NO_SOUND_EVENT = "fluentpath:nosound";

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

type SpeakOptions = { slow?: boolean; onEnd?: () => void };

const reportNoSound = () => window.dispatchEvent(new Event(NO_SOUND_EVENT));

/** Read with the browser's voice, using a different voice or pitch for each speaker of a dialogue. */
function speakWithBrowser(text: string, opts: SpeakOptions) {
  if (!ttsSupported()) {
    reportNoSound();
    return;
  }
  const main = englishVoice();
  const other = window.speechSynthesis.getVoices().find((v) => v.lang === "en-US" && v.name !== main?.name) ?? main;
  const dialogue = dialogueLines(text);
  const lines = dialogue ?? [{ who: "", text }];
  const speakers = [...new Set(lines.map((l) => l.who))];
  let started = false;
  lines.forEach((l, i) => {
    const n = speakers.indexOf(l.who);
    const u = new SpeechSynthesisUtterance(l.text);
    u.lang = "en-US";
    const v = n % 2 ? other : main;
    if (v) u.voice = v;
    if (dialogue) u.pitch = [1.1, 0.8, 1.3][n % 3];
    u.rate = opts.slow ? 0.65 : 0.95;
    u.onstart = () => {
      started = true;
    };
    if (i === lines.length - 1)
      u.onend = () => {
        // A browser without a working voice "finishes" at once and never starts.
        if (!started) reportNoSound();
        opts.onEnd?.();
      };
    window.speechSynthesis.speak(u);
  });
}

let player: HTMLAudioElement | null = null;
let turn = 0;

/** Play English text aloud, replacing whatever is playing. */
export function speak(text: string, opts: SpeakOptions = {}) {
  if (typeof window === "undefined") return;
  const mine = ++turn;
  if (ttsSupported()) window.speechSynthesis.cancel();
  if (!AUDIO_BASE) {
    speakWithBrowser(text, opts);
    return;
  }
  // One element for everything: iPhones only let an element play by itself once a tap has started it.
  player ??= new Audio();
  player.onended = () => opts.onEnd?.();
  player.src = AUDIO_BASE + audioPath(text);
  player.defaultPlaybackRate = player.playbackRate = opts.slow ? 0.7 : 1;
  player.play().catch((e: Error) => {
    // Replaced by a newer sound, or the browser wants a tap first (the listen button is right there).
    if (mine !== turn || e.name === "AbortError" || e.name === "NotAllowedError") return;
    speakWithBrowser(text, opts);
  });
}

/** Stop any sound, e.g. when leaving a question. */
export function stopSpeaking() {
  turn++;
  player?.pause();
  if (ttsSupported()) window.speechSynthesis.cancel();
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
