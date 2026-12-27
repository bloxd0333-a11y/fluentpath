// Hash router for the single-file artifact build. Maps the app's Next.js paths
// to plain "#name" hashes (the only form the artifact frame passes through):
//   "/" ↔ "" · "/practice" ↔ "#practice" · "/lesson/a1-u1-l1" ↔ "#lesson-a1-u1-l1"
// Query strings stay in memory, keyed by hash.
import { useSyncExternalStore } from "react";

const DYNAMIC = ["lesson", "session", "courses"] as const;
const searchByHash = new Map<string, string>();
const listeners = new Set<() => void>();

export function pathToHash(path: string): string {
  const parts = path.split("/").filter(Boolean);
  if (parts.length === 0) return "";
  return "#" + parts.join("-");
}

export function hashToPath(hash: string): string {
  const h = hash.replace(/^#/, "");
  if (!h) return "/";
  for (const d of DYNAMIC) if (h.startsWith(d + "-")) return `/${d}/${h.slice(d.length + 1)}`;
  return "/" + h;
}

function snapshot() {
  return location.hash;
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  addEventListener("hashchange", cb);
  return () => {
    listeners.delete(cb);
    removeEventListener("hashchange", cb);
  };
}

export function useHash() {
  return useSyncExternalStore(subscribe, snapshot, () => "");
}

export function currentSearch(hash = location.hash) {
  return searchByHash.get(hash) ?? "";
}

export function navigate(href: string, replace = false) {
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    window.open(href, "_blank", "noopener");
    return;
  }
  const [path, search = ""] = href.split("?");
  const hash = pathToHash(path || "/");
  searchByHash.set(hash, search);
  if (hash === location.hash) {
    listeners.forEach((l) => l());
  } else if (replace) {
    location.replace(hash || "#");
  } else {
    location.hash = hash;
  }
  scrollTo(0, 0);
}
