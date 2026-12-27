import type { LessonGuide } from "../types";

/**
 * Lesson explanations are written as plain text, one block per lesson:
 *
 *   @a1-u1-l4
 *   # heading                     a point; its body is on the next lines
 *   설명 …
 *   - English | 한국어 | 메모      a phrase to know (the note is optional)
 *   x wrong | right | 이유        a common mistake
 *
 * Any English after "-" gets a listen button, so keep it to what a voice can read.
 */
export function parseIntros(text: string): Record<string, LessonGuide> {
  const out: Record<string, LessonGuide> = {};
  let g: LessonGuide | undefined;
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("@")) {
      const id = line.slice(1);
      if (out[id]) throw new Error(`Two explanations for ${id}`);
      g = out[id] = { points: [], phrases: [] };
      continue;
    }
    if (!g) throw new Error(`Text before the first lesson: ${line}`);
    const cells = () => line.slice(2).split(" | ").map((s) => s.trim());
    if (line.startsWith("# ")) g.points.push({ heading: line.slice(2), body: "" });
    else if (line.startsWith("- ")) {
      const [en, ko, note] = cells();
      if (!ko) throw new Error(`No Korean: ${line}`);
      g.phrases.push(note ? { en, ko, note } : { en, ko });
    } else if (line.startsWith("x ")) {
      const [wrong, right, why] = cells();
      if (!why) throw new Error(`No reason: ${line}`);
      (g.mistakes ??= []).push({ wrong, right, why });
    } else {
      const p = g.points[g.points.length - 1];
      if (!p) throw new Error(`Text before the first heading: ${line}`);
      p.body += (p.body ? " " : "") + line;
    }
  }
  return out;
}
