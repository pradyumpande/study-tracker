import { create } from "zustand";
import { todayKey, type DateKey } from "./dates";
import { EMPTY, type DayProgress, type ProfileSummary, type SavedData } from "./saved";
import type { ProblemState, TrackSlug } from "./types";

export type { DayProgress, ProblemProgress, SavedData } from "./saved";
export { isSavedData } from "./saved";

/** loading: checking the session. anonymous: pick or create a profile. ready: signed in. */
export type ProfileStatus = "loading" | "anonymous" | "ready";
export type SyncStatus = "saved" | "saving" | "error";

interface State extends SavedData {
  hydrated: boolean;
  today: DateKey | null;
  status: ProfileStatus;
  profile: ProfileSummary | null;
  sync: SyncStatus;
  /** Signs in to a profile: replaces all progress with that profile's. */
  loadProfile: (profile: ProfileSummary, data: SavedData) => void;
  /** Applies progress fetched from the server for the current profile. */
  applyRemote: (data: SavedData) => void;
  signOut: () => void;
  setSync: (sync: SyncStatus) => void;
  refreshToday: () => void;
  togglePart: (slug: TrackSlug, day: number, part: "learn" | "build") => void;
  setNotes: (slug: TrackSlug, day: number, notes: string) => void;
  setProblem: (id: number, state: ProblemState) => void;
  setStart: (slug: TrackSlug, date: DateKey | null) => void;
  toggleCheck: (id: string) => void;
  importData: (data: SavedData) => void;
  reset: () => void;
}

const RANK: Record<ProblemState, number> = { "not-started": 0, "in-progress": 1, done: 2 };

export const dayKey = (slug: TrackSlug, day: number) => `${slug}:${day}`;

function bump(activity: Record<DateKey, number>, date: DateKey, by: number) {
  const next = Math.max(0, (activity[date] ?? 0) + by);
  const copy = { ...activity };
  if (next === 0) delete copy[date];
  else copy[date] = next;
  return copy;
}

/**
 * Doing anything in a track that has no start date starts its 30-day clock today.
 * (Backdating would instantly flag earlier days as incomplete.)
 */
function ensureStart(starts: SavedData["starts"], slug: TrackSlug, today: DateKey) {
  return starts[slug] ? starts : { ...starts, [slug]: today };
}

export const useStore = create<State>()((set, get) => ({
  ...EMPTY,
  hydrated: false,
  today: null,
  status: "loading",
  profile: null,
  sync: "saved",

  loadProfile: (profile, data) =>
    set({
      ...EMPTY,
      ...data,
      version: 1,
      profile,
      status: "ready",
      sync: "saved",
      hydrated: true,
      today: todayKey(),
    }),
  applyRemote: (data) => set({ ...EMPTY, ...data, version: 1 }),
  signOut: () =>
    set({ ...EMPTY, profile: null, status: "anonymous", sync: "saved", hydrated: false }),
  setSync: (sync) => set({ sync }),
  refreshToday: () => {
    const t = todayKey();
    if (t !== get().today) set({ today: t });
  },

  togglePart: (slug, day, part) => {
    const today = todayKey();
    const s = get();
    const key = dayKey(slug, day);
    const current = s.days[key] ?? {};
    const doneOn = current[part];
    const nextDay: DayProgress = { ...current };
    let activity = s.activity;
    if (doneOn) {
      delete nextDay[part];
      if (doneOn === today) activity = bump(activity, today, -1);
    } else {
      nextDay[part] = today;
      activity = bump(activity, today, 1);
    }
    set({
      days: { ...s.days, [key]: nextDay },
      activity,
      starts: doneOn ? s.starts : ensureStart(s.starts, slug, today),
      today,
    });
  },

  setNotes: (slug, day, notes) => {
    const s = get();
    const key = dayKey(slug, day);
    set({ days: { ...s.days, [key]: { ...s.days[key], notes } } });
  },

  setProblem: (id, state) => {
    const today = todayKey();
    const s = get();
    const prev = s.problems[String(id)] ?? { state: "not-started" as ProblemState };
    if (prev.state === state) return;
    let activity = s.activity;
    let at = prev.at;
    if (RANK[state] > RANK[prev.state]) {
      activity = bump(activity, today, 1);
      at = today;
    } else if (prev.at === today) {
      activity = bump(activity, today, -1);
      at = undefined;
    }
    const problems = { ...s.problems };
    if (state === "not-started") delete problems[String(id)];
    else problems[String(id)] = { state, at };
    set({
      problems,
      activity,
      starts: state === "not-started" ? s.starts : ensureStart(s.starts, "dsa", today),
      today,
    });
  },

  setStart: (slug, date) => {
    const starts = { ...get().starts };
    if (date) starts[slug] = date;
    else delete starts[slug];
    set({ starts });
  },

  toggleCheck: (id) => {
    const today = todayKey();
    const s = get();
    const checks = { ...s.checks };
    let activity = s.activity;
    const doneOn = checks[id];
    if (doneOn) {
      delete checks[id];
      if (doneOn === today) activity = bump(activity, today, -1);
    } else {
      checks[id] = today;
      activity = bump(activity, today, 1);
    }
    set({ checks, activity, today });
  },

  importData: (data) => set({ ...EMPTY, ...data, version: 1 }),
  reset: () => set({ ...EMPTY }),
}));

