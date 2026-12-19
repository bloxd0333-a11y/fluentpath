"use client";

import { Fragment, createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase, supabaseConfigured } from "./supabase";
import { clearLocal, enqueue, loadLocal, loadRemote, pushRemote, saveLocal } from "./sync";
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

  const flush = useCallback(async () => {
    const sb = supabase();
    const user = sessionRef.current?.user;
    if (!sb || !user) return;
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setSync("offline");
      return;
    }
    setSync("saving");
    try {
      await pushRemote(sb, user.id, stateRef.current);
      setSync("saved");
    } catch (e) {
      console.error("FluentPath sync failed", e);
      setSync("error");
    }
  }, []);

  const schedule = useCallback(() => {
    if (!sessionRef.current) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(flush, 800);
  }, [flush]);

  const apply = useCallback(
    (next: ProgressState, events: DbEvent[]) => {
      stateRef.current = next;
      setState(next);
      saveLocal(next);
      if (sessionRef.current) {
        enqueue(events);
        schedule();
      }
    },
    [schedule],
  );

  // Initial load: local first (instant), then the account's cloud copy if signed in.
  useEffect(() => {
    let cancelled = false;
    const local = loadLocal();
    if (local) {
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
      try {
        setSync("saving");
        const remote = await loadRemote(sb, s.user.id);
        if (cancelled) return;
        if (remote) {
          const r = rollover(remote);
          // The interface language is a device choice; keep it when the account has none.
          stateRef.current = { ...r, profile: { ...r.profile, uiLang: r.profile.uiLang ?? stateRef.current.profile.uiLang } };
          setState(stateRef.current);
          saveLocal(stateRef.current);
        } else {
          // First sign-in on this account: keep guest progress and upload it.
          await pushRemote(sb, s.user.id, stateRef.current);
        }
        setSync("saved");
      } catch (e) {
        console.error("FluentPath load failed", e);
        setSync("error");
      }
    };
    sb.auth.getSession().then(async ({ data }) => {
      await adopt(data.session);
      if (!cancelled) setReady(true);
    });
    const { data: sub } = sb.auth.onAuthStateChange((event, s) => {
      if (event === "SIGNED_IN" && s?.user.id !== sessionRef.current?.user.id) adopt(s);
      if (event === "SIGNED_OUT") adopt(null);
      if (event === "TOKEN_REFRESHED") sessionRef.current = s;
    });
    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, []);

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
    await flush();
    await sb?.auth.signOut();
    clearLocal();
    const fresh = initialState();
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
