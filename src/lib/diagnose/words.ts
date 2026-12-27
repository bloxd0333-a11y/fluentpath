import { lessons } from "@/content/courses";
import { VERBS, verbReadings } from "./lexicon";

let known: Set<string> | null = null;

/** Every correctly spelt English word in the lessons, collected the first time it is needed. */
function build(): Set<string> {
  const s = new Set<string>(VERBS);
  const add = (t: string) => t.toLowerCase().replace(/[’‘]/g, "'").match(/[a-z']+/g)?.forEach((w) => s.add(w.replace(/^'|'$/g, "").replace(/'s$/, "")));
  for (const l of Object.values(lessons))
    for (const e of l.exercises) {
      add(e.feedback.extra.en);
      if (e.type === "read") add(e.passage);
      else if (e.type === "write") add(e.sample);
      else if (e.type === "listen") add(e.audio);
      else if (e.type === "speak") add(e.target);
      else if (e.type === "mcq") add(e.options[e.answer].text);
      else e.answers.forEach(add);
    }
  return s;
}

export function isWord(w: string): boolean {
  known ??= build();
  return known.has(w) || verbReadings(w).length > 0 || (w.endsWith("s") && known.has(w.slice(0, -1)));
}
