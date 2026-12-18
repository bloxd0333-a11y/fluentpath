"use client";

import { useEffect } from "react";

/** Registers the service worker so the app installs to the home screen and opens offline. */
export function PwaRegister({ url = "/sw.js" }: { url?: string }) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register(url).catch(() => {
      // Some hosts (sandboxed frames, private modes) refuse service workers; the app still works online.
    });
  }, [url]);
  return null;
}
