"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useShallow } from "zustand/react/shallow";
import { useStore } from "./store";

const subscribeHash = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

/** The `#day-N` in the URL as a number, or null. Empty on the server. */
export function useHashDay(): number | null {
  const hash = useSyncExternalStore(
    subscribeHash,
    () => window.location.hash,
    () => "",
  );
  const n = Number(hash.match(/^#day-(\d+)$/)?.[1]);
  return n || null;
}

/** True for `ms` after mount: used to stagger one intro animation. */
export function useIntro(ms: number) {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const t = window.setTimeout(() => setOn(false), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return on;
}

/** The slices of saved state that progress is computed from. */
export function useProgressData() {
  return useStore(
    useShallow((s) => ({
      days: s.days,
      problems: s.problems,
      starts: s.starts,
      activity: s.activity,
      checks: s.checks,
      today: s.today,
      hydrated: s.hydrated,
    })),
  );
}
