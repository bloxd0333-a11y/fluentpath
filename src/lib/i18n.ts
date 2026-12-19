/**
 * Interface translations. Lesson content (explanations, feedback) stays Korean;
 * only the app's own screens, buttons and messages switch language.
 *
 * Source strings are the Korean text itself: tr("계속하기") returns the Korean
 * when the language is Korean and the dictionary entry otherwise (falling back
 * to English, then Korean). Placeholders are written {name}.
 */
import { DICTS } from "./i18n-dicts";

export const LANGUAGES = [
  { code: "ko", native: "한국어", english: "Korean", flag: "🇰🇷" },
  { code: "en", native: "English", english: "English", flag: "🇬🇧" },
  { code: "ja", native: "日本語", english: "Japanese", flag: "🇯🇵" },
  { code: "zh-Hans", native: "简体中文", english: "Chinese (Simplified)", flag: "🇨🇳" },
  { code: "zh-Hant", native: "繁體中文", english: "Chinese (Traditional)", flag: "🇹🇼" },
  { code: "de", native: "Deutsch", english: "German", flag: "🇩🇪" },
  { code: "fr", native: "Français", english: "French", flag: "🇫🇷" },
  { code: "es", native: "Español", english: "Spanish", flag: "🇪🇸" },
  { code: "pt", native: "Português", english: "Portuguese", flag: "🇧🇷" },
  { code: "it", native: "Italiano", english: "Italian", flag: "🇮🇹" },
  { code: "ru", native: "Русский", english: "Russian", flag: "🇷🇺" },
  { code: "vi", native: "Tiếng Việt", english: "Vietnamese", flag: "🇻🇳" },
  { code: "th", native: "ไทย", english: "Thai", flag: "🇹🇭" },
  { code: "id", native: "Bahasa Indonesia", english: "Indonesian", flag: "🇮🇩" },
  { code: "tr", native: "Türkçe", english: "Turkish", flag: "🇹🇷" },
  { code: "hi", native: "हिन्दी", english: "Hindi", flag: "🇮🇳" },
] as const;

export type Lang = (typeof LANGUAGES)[number]["code"];

let current: Lang = "ko";

export function setLang(l: Lang) {
  current = l;
  if (typeof document !== "undefined") document.documentElement.lang = l;
}

export function getLang(): Lang {
  return current;
}

/** Guess a language from the browser, for the picker's highlighted default. */
export function browserLang(): Lang {
  if (typeof navigator === "undefined") return "ko";
  for (const raw of navigator.languages ?? [navigator.language]) {
    const n = raw.toLowerCase();
    if (n.startsWith("zh")) return /tw|hk|mo|hant/.test(n) ? "zh-Hant" : "zh-Hans";
    const hit = LANGUAGES.find((l) => n === l.code || n.startsWith(l.code + "-"));
    if (hit) return hit.code;
  }
  return "en";
}

function fill(s: string, vars?: Record<string, string | number>) {
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s;
}

export function tr(ko: string, vars?: Record<string, string | number>): string {
  if (current === "ko") return fill(ko, vars);
  return fill(DICTS[current]?.[ko] ?? DICTS.en?.[ko] ?? ko, vars);
}

/** Pick the Korean or English form of a bilingual content field (titles, names). */
export function pick(ko: string, en: string): string {
  return current === "ko" ? ko : en;
}
