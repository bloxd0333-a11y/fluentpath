"use client";

import { Fragment, createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase, supabaseConfigured } from "./supabase";
import { clearLocal, enqueue, loadLink, loadLocal, saveLocal, syncAccount, type AccountLink } from "./sync";
import { setLang } from "./i18n";
import { addStudyTime, initialState, rollover, type DbEvent, type ProgressState } from "./progress";

export type SyncStatus = "local" | "saving" | "saved" | "offline" | "error";

interface Store {
  ready: boolean;
  state: ProgressState;
  /** Latest state, for callbacks that run after several commits. */
  getState: () => ProgressState;
  /** Apply a pure engine result (state + events). */
  commit: (r: { state: ProgressState; events: DbEvent[] }) => void;
  update: (fn: (s: ProgressState) => ProgressState) => void;
  session: Session | null;
  cloud: boolean;
  sync: SyncStatus;
  signOut: () => Promise<void>;
  resetProgress: () => void;
}

const Ctx = createContext<Store | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<ProgressState>(() => initialState());
  const [session, setSession] = useState<Session | null>(null);
  const [sync, setSync] = useState<SyncStatus>("local");
  const stateRef = useRef(state);
  const sessionRef = useRef<Session | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const linkRef = useRef<AccountLink | null>(null);
  const running = useRef<Promise<boolean> | null>(null);
  const again = useRef(false);

  const put = useCallback((next: ProgressState, link: AccountLink | null) => {
    linkRef.current = link;
    saveLocal(next, link);
    if (next === stateRef.current) return;
    stateRef.current = next;
    setState(next);
  }, []);

  /** Sync with the account; one run at a time. Resolves to whether everything is saved. */
  const flush = useCallback((): Promise<boolean> => {
    if (running.current) {
      again.current = true;
      return running.current;
    }
    const run = async (): Promise<boolean> => {
      const sb = supabase();
      if (!sb || !sessionRef.current || !linkRef.current) return false;
      if (!navigator.onLine) {
        setSync("offline");
        return false;
      }
      setSync("saving");
      try {
        do {
          again.current = false;
          await syncAccount(sb, {
            get: () => {
              const link = linkRef.current;
              if (!link || link.userId !== sessionRef.current?.user.id) throw new Error("signed_out");
              return { state: stateRef.current, link };
            },
            set: put,
          });
        } while (again.current);
        setSync("saved");
        return true;
      } catch (e) {
        if (!sessionRef.current) return false;
        console.error("FluentPath sync failed", e);
        setSync("error");
        return false;
      }
    };
    running.current = run().finally(() => {
      running.current = null;
    });
    return running.current;
  }, [put]);

  const schedule = useCallback(() => {
    if (!sessionRef.current) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(flush, 800);
  }, [flush]);

  const apply = useCallback(
    (next: ProgressState, events: DbEvent[]) => {
      put(next, linkRef.current);
      // Also while a session has expired: the events are sent at the next sign-in.
      if (linkRef.current) enqueue(events);
      schedule();
    },
    [put, schedule],
  );

  // Initial load: local first (instant), then the account's cloud copy if signed in.
  useEffect(() => {
    let cancelled = false;
    const local = loadLocal();
    if (local) {
      linkRef.current = loadLink();
      stateRef.current = rollover(local);
      setState(stateRef.current);
    }
    const sb = supabase();
    if (!sb) {
      setReady(true);
      return;
    }
    const adopt = async (s: Session | null) => {
      sessionRef.current = s;
      setSession(s);
      if (!s) {
        setSync("local");
        return;
      }
      if (linkRef.current && linkRef.current.userId !== s.user.id) {
        // This device still holds another account's progress: never mix the two.
        clearLocal();
        const fresh = initialState();
        put({ ...fresh, profile: { ...fresh.profile, uiLang: stateRef.current.profile.uiLang } }, null);
      }
      put(stateRef.current, linkRef.current ?? { userId: s.user.id, base: null, inflight: null });
      await flush();
    };
    sb.auth.getSession().then(async ({ data }) => {
      if (cancelled) return;
      await adopt(data.session);
      if (!cancelled) setReady(true);
    });
    const { data: sub } = sb.auth.onAuthStateChange((event, s) => {
      if (event === "TOKEN_REFRESHED") sessionRef.current = s;
      // Outside the callback: supabase-js holds its auth lock while it runs.
      if (event === "SIGNED_IN" && s?.user.id !== sessionRef.current?.user.id) setTimeout(() => !cancelled && adopt(s));
      if (event === "SIGNED_OUT") setTimeout(() => !cancelled && adopt(null));
    });
    // Pick up what other devices did when the learner comes back to this one.
    const visible = () => document.visibilityState === "visible" && flush();
    document.addEventListener("visibilitychange", visible);
    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
      document.removeEventListener("visibilitychange", visible);
    };
  }, [flush, put]);

  // Study time: count seconds while the tab is visible, saved once a minute.
  useEffect(() => {
    let acc = 0;
    const tick = setInterval(() => {
      if (document.visibilityState === "visible") acc += 15;
      if (acc >= 60) {
        const r = addStudyTime(stateRef.current, acc);
        acc = 0;
        apply(r.state, r.events);
      }
    }, 15_000);
    const online = () => flush();
    window.addEventListener("online", online);
    return () => {
      clearInterval(tick);
      window.removeEventListener("online", online);
    };
  }, [apply, flush]);

  const commit = useCallback((r: { state: ProgressState; events: DbEvent[] }) => apply(r.state, r.events), [apply]);
  const update = useCallback((fn: (s: ProgressState) => ProgressState) => apply(fn(stateRef.current), []), [apply]);

  const signOut = useCallback(async () => {
    const sb = supabase();
    if (timer.current) clearTimeout(timer.current);
    const saved = await flush();
    await sb?.auth.signOut({ scope: "local" });
    sessionRef.current = null;
    // Unsaved progress stays on this device, tied to the account, until its next sign-in.
    if (!saved) return;
    clearLocal();
    const fresh = initialState();
    linkRef.current = null;
    stateRef.current = { ...fresh, profile: { ...fresh.profile, uiLang: stateRef.current.profile.uiLang } };
    setState(stateRef.current);
  }, [flush]);

  const resetProgress = useCallback(() => {
    apply({ ...initialState(), profile: { ...stateRef.current.profile } }, []);
  }, [apply]);

  const getState = useCallback(() => stateRef.current, []);
  const value = useMemo<Store>(
    () => ({ ready, state, getState, commit, update, session, cloud: supabaseConfigured, sync, signOut, resetProgress }),
    [ready, state, getState, commit, update, session, sync, signOut, resetProgress],
  );
  const lang = state.profile.uiLang ?? "ko";
  setLang(lang);
  return (
    <Ctx.Provider value={value}>
      <Fragment key={lang}>{children}</Fragment>
    </Ctx.Provider>
  );
}

export function useStore(): Store {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore outside ProgressProvider");
  return v;
}
