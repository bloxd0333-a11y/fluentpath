import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { DICTS } from "./i18n-dicts";
import { LANGUAGES } from "./i18n";

/** Every Korean string passed to tr("…") in the source. */
function sourceKeys(): Set<string> {
  const keys = new Set<string>();
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.tsx?$/.test(name) && !name.endsWith(".test.ts")) {
        const src = readFileSync(p, "utf8");
        for (const m of src.matchAll(/\btr\(\s*"((?:[^"\\]|\\.)*)"/g)) keys.add(JSON.parse(`"${m[1]}"`));
      }
    }
  };
  walk(join(__dirname, ".."));
  return keys;
}

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");

describe("interface translations", () => {
  const keys = sourceKeys();

  it("finds the interface strings", () => {
    expect(keys.size).toBeGreaterThan(300);
  });

  for (const { code } of LANGUAGES) {
    if (code === "ko") continue;
    it(`${code} has every string with matching placeholders`, () => {
      const dict = DICTS[code];
      expect(dict, `no dictionary for ${code}`).toBeTruthy();
      const missing = [...keys].filter((k) => !dict[k]);
      expect(missing).toEqual([]);
      const bad = [...keys].filter((k) => placeholders(dict[k]) !== placeholders(k));
      expect(bad).toEqual([]);
    });
  }
});
