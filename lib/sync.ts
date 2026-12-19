"use client";

import {
  EMPTY,
  hasProgress,
  isSavedData,
  pickSaved,
  type ProfileSummary,
  type SavedData,
} from "./saved";
import { useStore } from "./store";

/** Where progress lived before profiles existed. Offered once as a starting point. */
const LEGACY_KEY = "study-tracker:v1";
const SAVE_DELAY = 700;

async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: init?.body ? { "Content-Type": "application/json" } : undefined,
    cache: "no-store",
  });
  const body = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new Error(body.error ?? `Request failed (${res.status})`);
  return body;
}

/* ------------------------------------------------------------------ profile calls */

export const fetchProfiles = () =>
  api<{ profiles: ProfileSummary[] }>("/api/profiles").then((r) => r.profiles);

export async function createProfile(name: string, passcode: string, seed?: SavedData) {
  const { profile } = await api<{ profile: ProfileSummary }>("/api/profiles", {
    method: "POST",
    body: JSON.stringify({ name, passcode, data: seed }),
  });
  if (seed) clearLegacyProgress();
  useStore.getState().loadProfile(profile, seed ?? EMPTY);
}

export async function signIn(id: string, passcode: string) {
  const { profile, data } = await api<{ profile: ProfileSummary; data: SavedData }>(
    "/api/session",
    { method: "POST", body: JSON.stringify({ id, passcode }) },
  );
  useStore.getState().loadProfile(profile, data);
}

export async function signOut() {
  await flushSave();
  await api("/api/session", { method: "DELETE" });
  useStore.getState().signOut();
}

export async function deleteCurrentProfile(passcode: string) {
  cancelSave();
  await api("/api/progress", { method: "DELETE", body: JSON.stringify({ passcode }) });
  useStore.getState().signOut();
}

/* ------------------------------------------------------------------ legacy browser data */

export function readLegacyProgress(): SavedData | null {
  try {
    const raw = window.localStorage.getItem(LEGACY_KEY);
    const state = raw ? (JSON.parse(raw) as { state?: unknown }).state : null;
    return isSavedData(state) && hasProgress(state) ? pickSaved(state) : null;
  } catch {
    return null;
  }
}

function clearLegacyProgress() {
  try {
    window.localStorage.removeItem(LEGACY_KEY);
  } catch {}
}

/* ------------------------------------------------------------------ autosave */

let timer: number | undefined;
let pending: SavedData | null = null;
let inFlight: Promise<void> | null = null;

function cancelSave() {
  window.clearTimeout(timer);
  pending = null;
}

async function send(data: SavedData) {
  const { setSync } = useStore.getState();
  setSync("saving");
  try {
    await api("/api/progress", { method: "PUT", body: JSON.stringify(data) });
    if (!pending) setSync("saved");
  } catch (e) {
    if (e instanceof Error && /not signed in/i.test(e.message)) {
      useStore.getState().signOut();
      return;
    }
    // Keep it queued and retry shortly; nothing is lost while the tab stays open.
    pending ??= data;
    setSync("error");
    window.clearTimeout(timer);
    timer = window.setTimeout(() => void flushSave(), 5_000);
  }
}

/** Sends any queued save now and waits for it. */
export async function flushSave() {
  window.clearTimeout(timer);
  if (inFlight) await inFlight;
  if (!pending) return;
  const data = pending;
  pending = null;
  inFlight = send(data).finally(() => {
    inFlight = null;
  });
  await inFlight;
}

function queueSave(data: SavedData) {
  pending = data;
  useStore.getState().setSync("saving");
  window.clearTimeout(timer);
  timer = window.setTimeout(() => void flushSave(), SAVE_DELAY);
}

/** Last-chance save when the tab is hidden or closed. */
export function beaconSave() {
  if (!pending) return;
  const ok = navigator.sendBeacon(
    "/api/progress",
    new Blob([JSON.stringify(pending)], { type: "application/json" }),
  );
  if (ok) cancelSave();
}

export const hasPendingSave = () => pending !== null || inFlight !== null;

/** Pulls the latest progress, e.g. after it changed on another device. */
export async function pullRemote() {
  if (hasPendingSave() || useStore.getState().status !== "ready") return;
  try {
    const { data } = await api<{ data: SavedData }>("/api/progress");
    if (!hasPendingSave()) applyingRemote(() => useStore.getState().applyRemote(data));
  } catch {}
}

let remote = false;
function applyingRemote(fn: () => void) {
  remote = true;
  try {
    fn();
  } finally {
    remote = false;
  }
}

/**
 * Starts the session check and autosave. Returns a cleanup function.
 * Any change to saved progress while signed in is sent to the server.
 */
export function startSync() {
  void api<{ profile: ProfileSummary | null; data?: SavedData }>("/api/session")
    .then(({ profile, data }) => {
      if (profile && data) useStore.getState().loadProfile(profile, data);
      else useStore.getState().signOut();
    })
    .catch(() => useStore.getState().signOut());

  const unsubscribe = useStore.subscribe((next, prev) => {
    if (remote || next.status !== "ready" || prev.status !== "ready") return;
    if (next.profile?.id !== prev.profile?.id) return;
    const changed =
      next.days !== prev.days ||
      next.problems !== prev.problems ||
      next.starts !== prev.starts ||
      next.activity !== prev.activity ||
      next.checks !== prev.checks;
    if (changed) queueSave(pickSaved(next));
  });

  return unsubscribe;
}
