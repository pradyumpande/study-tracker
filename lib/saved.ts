import type { DateKey } from "./dates";
import type { ProblemState, TrackSlug } from "./types";

/** A completed part stores the date it was completed. */
export interface DayProgress {
  learn?: DateKey;
  build?: DateKey;
  notes?: string;
}

export interface ProblemProgress {
  state: ProblemState;
  /** Date the problem last moved forward (counts toward that day's activity). */
  at?: DateKey;
}

/** Everything one profile has tracked. Stored on the server, one record per profile. */
export interface SavedData {
  version: 1;
  days: Record<string, DayProgress>;
  problems: Record<string, ProblemProgress>;
  starts: Partial<Record<TrackSlug, DateKey>>;
  /** Number of things completed per calendar day. Drives streaks and the heatmap. */
  activity: Record<DateKey, number>;
  /** Gap topics and hiring checklist items, keyed by id, valued by completion date. */
  checks: Record<string, DateKey>;
}

export interface ProfileSummary {
  id: string;
  name: string;
}

export const EMPTY: SavedData = {
  version: 1,
  days: {},
  problems: {},
  starts: {},
  activity: {},
  checks: {},
};

/** Basic shape check for backups and for data sent to the server. */
export function isSavedData(x: unknown): x is SavedData {
  if (!x || typeof x !== "object") return false;
  const o = x as Record<string, unknown>;
  return ["days", "problems", "starts", "activity", "checks"].every(
    (k) => o[k] && typeof o[k] === "object" && !Array.isArray(o[k]),
  );
}

/** Keeps only the known fields, so stray keys never get stored. */
export function pickSaved(x: SavedData): SavedData {
  return {
    version: 1,
    days: x.days,
    problems: x.problems,
    starts: x.starts,
    activity: x.activity,
    checks: x.checks,
  };
}

export function hasProgress(x: SavedData) {
  return (
    Object.keys(x.days).length +
      Object.keys(x.problems).length +
      Object.keys(x.starts).length +
      Object.keys(x.checks).length >
    0
  );
}
