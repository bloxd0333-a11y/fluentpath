import { useMemo } from "react";
import { currentSearch, hashToPath, navigate, useHash } from "../router";

export function usePathname() {
  return hashToPath(useHash());
}

export function useParams<T extends Record<string, string>>(): T {
  const path = usePathname();
  return useMemo(() => {
    const [, kind, value] = path.split("/");
    if (kind === "lesson") return { id: value } as unknown as T;
    if (kind === "courses") return { id: value } as unknown as T;
    if (kind === "session") return { kind: value } as unknown as T;
    return {} as T;
  }, [path]);
}

export function useSearchParams() {
  const hash = useHash();
  return useMemo(() => new URLSearchParams(currentSearch(hash)), [hash]);
}

export function useRouter() {
  return useMemo(
    () => ({
      push: (href: string) => navigate(href),
      replace: (href: string) => navigate(href, true),
      back: () => history.back(),
      refresh: () => {},
      prefetch: () => {},
    }),
    [],
  );
}

export function redirect(href: string) {
  navigate(href, true);
}
