"use client";

import { MotionConfig } from "motion/react";
import { useEffect } from "react";
import { useStore } from "@/lib/store";
import { beaconSave, pullRemote, startSync } from "@/lib/sync";
import { ProfileGate } from "./ProfileGate";

/**
 * Checks which profile is signed in after mount, so the server render and the first
 * client render match. Autosaves progress to that profile, keeps "today" fresh, and
 * picks up changes made on another device or tab when this one comes back into view.
 */
function Sync() {
  useEffect(() => {
    const stop = startSync();
    const onVisibility = () => {
      useStore.getState().refreshToday();
      if (document.visibilityState === "hidden") beaconSave();
      else void pullRemote();
    };
    const onHide = () => beaconSave();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onHide);
    const timer = window.setInterval(() => useStore.getState().refreshToday(), 60_000);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onHide);
      window.clearInterval(timer);
    };
  }, []);
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Sync />
      {children}
      <ProfileGate />
    </MotionConfig>
  );
}
