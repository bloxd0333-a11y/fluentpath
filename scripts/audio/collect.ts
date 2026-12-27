// Lists every text the app can read aloud, with the words the voice should say, as JSON.
// Usage: tsx scripts/audio/collect.ts <out.json>
// LESSONS="^s1-" limits it to the lessons whose id matches, with their vocabulary.
import { readFileSync, writeFileSync } from "node:fs";
import { lessons as allLessons } from "../../src/content/courses";
import { grammarTopics } from "../../src/content/grammar";
import { pronunciationTopics } from "../../src/content/pronunciation";
import { vocabulary as allVocabulary } from "../../src/content/vocabulary";
import { audioPath } from "../../src/lib/audio-key";
import { dialogueLines } from "../../src/lib/speech";

const only = process.env.LESSONS ? new RegExp(process.env.LESSONS) : null;
const lessons = only ? allLessons.filter((l) => only.test(l.id)) : allLessons;
const wanted = new Set(lessons.flatMap((l) => l.vocabIds ?? []));
const vocabulary = only ? allVocabulary.filter((v) => wanted.has(v.id)) : allVocabulary;

const overrides: Record<string, string> = JSON.parse(readFileSync(new URL("./overrides.json", import.meta.url), "utf8"));

// Most needed first, so an interrupted run still covers the lessons that depend on sound.
const texts = new Set<string>();
const add = (t: string | undefined | null) => t?.trim() && texts.add(t);
const each = (f: (e: (typeof lessons)[number]["exercises"][number]) => string | undefined | null) => lessons.forEach((l) => l.exercises.forEach((e) => add(f(e))));
each((e) => (e.type === "listen" ? e.audio : null));
each((e) => (e.type === "speak" ? e.target : null));
if (!only) pronunciationTopics.forEach((p) => p.examples.forEach((e) => add(e.word)));
if (!only) for (const m of readFileSync(new URL("../../src/app/pronunciation/page.tsx", import.meta.url), "utf8").matchAll(/\btext: "((?:[^"\\]|\\.)*)"/g)) add(JSON.parse(`"${m[1]}"`));
vocabulary.forEach((v) => add(v.word));
lessons.forEach((l) => l.guide?.phrases.forEach((p) => add(p.en)));
each((e) => (e.type === "translate" && e.direction === "en-ko" ? e.source : null));
vocabulary.forEach((v) => v.examples.forEach((e) => add(e.en)));
if (!only) grammarTopics.forEach((g) => g.examples.forEach((e) => add(e.en)));
each((e) => (e.type === "read" ? e.passage : null));
each((e) => e.feedback.extra?.en);

// Capitals mark stress in the lessons ("It's MY turn"). The voice would spell some of them out,
// so any capitalised word that is also written in lower case somewhere is read as that word.
const known = new Set([...texts].flatMap((t) => t.match(/\b[a-zé']{2,}\b/g) ?? []));
const ACRONYMS = new Set(["US", "IT", "TV", "UK", "AI", "ID", "PIN", "OK", "PM", "AM", "CEO", "HR", "PC", "DJ", "PR", "EU", "UN"]);

// Words the voice says wrongly, respelled: "Ms." as letters, "excuse" as the noun, "close" as "near" when it opens a sentence.
const RESPELL: [RegExp, string][] = [
  [/\bMs\.?(?=\s[A-Z])/g, "Miz"], [/\bExcuse\b/g, "Excuze"], [/\bexcuse (?=me\b)/g, "excuze "],
  [/(^|[.!?:]\s+|\n)Close (?=the|your|it|this|that)/g, "$1Cloze "],
  [/\bBusan\b/g, "Boosahn"], [/\bJun\b(?!\.? ?\d)/g, "Joon"],
];

function spoken(text: string): string {
  if (Object.hasOwn(overrides, text)) return overrides[text];
  text = RESPELL.reduce((t, [re, by]) => t.replace(re, by), text);
  // A single letter is read as its name; in lower case "a" would become "uh".
  if (/^[a-z]$/i.test(text)) return text.toUpperCase();
  let s = text
    .replace(/[([][^()[\]]*[가-힣ㄱ-ㅣ][^()[\]]*[)\]]/g, " ")
    .replace(/\/[^/\s]*[ˈˌəɪʊæɑɔʃʒθðŋɛʌɹɡː][^/]*\//g, " ")
    .replace(/[가-힣ㄱ-ㅣ]+/g, " ")
    .replace(/\bwəz\b/g, "was").replace(/\bəv\b/g, "have").replace(/ə-(?=[A-Z])/g, "a").replace(/ə/g, "a")
    .replace(/₩\s?([\d,.]*\d)/g, "$1 won").replace(/£\s?([\d,.]*\d)/g, "$1 pounds").replace(/€\s?([\d,.]*\d)/g, "$1 euros")
    .replace(/[↗↘~*]/g, " ")
    .replace(/([.!?,]?)["”]?\s*[→↔]\s*/g, (m, p) => (p ? `${m.replace(/\s*[→↔]\s*/, "")} ` : ". ")).replace(/\s+=\s+/g, ", ").replace(/‿/g, " ").replace(/\s+\/{1,2}(\s+|$)/g, ", ").replace(/\s*\|\s*/g, ", ")
    .replace(/_+/g, " ")
    .replace(/^\s*[•·▪-]\s*/gm, "").replace(/\s[•·]\s/g, ", ")
    .replace(/\s*[—]\s*/g, ", ").replace(/(\d)\s?–\s?(\d)/g, "$1 to $2").replace(/–/g, ", ");
  // "gimme (give me)", "used (사용된)": the bracket is a note, not something to say.
  if (text.length < 60) s = s.replace(/\([^)]*\)/g, " ");
  s = s.replace(/(?<![A-Za-zÉé'])[A-Za-zÉé']*[A-ZÉ]{2,}[A-Za-zÉé']*(?![A-Za-zÉé])/g, (w) => {
    if (ACRONYMS.has(w)) return w;
    return known.has(w.toLowerCase()) ? w.toLowerCase() : w;
  });
  // A line without final punctuation (heading, list item) still needs a pause after it.
  s = s.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => (/[.!?:;,"”']$/.test(l) || !s.includes("\n") ? l : l + ".")).join(" ");
  return s.replace(/\s+/g, " ").replace(/\s+([.,!?;:])/g, "$1").replace(/([.!?…])["”]?(\s*[.,;])+/g, (m) => m.replace(/[\s.,;]+$/, "") || m[0]).replace(/([,;])(\s*[.,;])+/g, "$1").replace(/^[\s.,;:]+/, "").trim();
}

const MALE = /^(M|Man|Leo|Ryan|Kai)$/;
const jobs = [...texts].map((text) => {
  const lines = dialogueLines(text);
  if (!lines) return { path: audioPath(text), text, say: [{ voice: "f", text: spoken(text) }] };
  const speakers = [...new Set(lines.map((l) => l.who))];
  const males = speakers.filter((s) => MALE.test(s));
  const voice = (who: string) => (males.length ? (MALE.test(who) ? "m" : "f") : speakers.indexOf(who) % 2 ? "m" : "f");
  return { path: audioPath(text), text, say: lines.map((l) => ({ voice: voice(l.who), text: spoken(l.text) })) };
}).filter((j) => j.say.some((s) => /[A-Za-z0-9]/.test(s.text)));

const paths = new Set(jobs.map((j) => j.path));
if (paths.size !== jobs.length) throw new Error("Two texts share an audio file name");
writeFileSync(process.argv[2], JSON.stringify(jobs));
console.log(`${jobs.length} texts, ${jobs.reduce((n, j) => n + j.say.reduce((k, s) => k + s.text.length, 0), 0)} characters`);
