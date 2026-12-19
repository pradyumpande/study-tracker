import { addDays, diffDays, type DateKey } from "./dates";
import type { SavedData } from "./store";
import { dayKey } from "./store";
import type { Day, Status, Track } from "./types";

export const STATUSES: Status[] = ["done", "in-progress", "incomplete", "not-started"];

export const STATUS_LABEL: Record<Status, string> = {
  done: "Done",
  "in-progress": "In progress",
  incomplete: "Incomplete",
  "not-started": "Not started",
};

export const STATUS_HINT: Record<Status, string> = {
  done: "Learned and built",
  "in-progress": "Started, still on schedule",
  incomplete: "Its scheduled day has passed and it isn't done",
  "not-started": "Nothing ticked yet",
};

type Data = Pick<SavedData, "days" | "problems" | "starts">;

export interface DayParts {
  done: number;
  total: number;
  touched: boolean;
}

export function dayParts(track: Track, day: Day, data: Data): DayParts {
  const p = data.days[dayKey(track.slug, day.day)] ?? {};
  if (day.problems?.length) {
    const states = day.problems.map((id) => data.problems[String(id)]?.state ?? "not-started");
    const solved = states.filter((s) => s === "done").length;
    const done = (p.learn ? 1 : 0) + solved;
    return {
      done,
      total: 1 + day.problems.length,
      touched: done > 0 || states.some((s) => s !== "not-started"),
    };
  }
  const done = (p.learn ? 1 : 0) + (p.build ? 1 : 0);
  return { done, total: 2, touched: done > 0 };
}

export function scheduledDate(track: Track, day: number, data: Data): DateKey | null {
  const start = data.starts[track.slug];
  return start ? addDays(start, day - 1) : null;
}

export function dayStatus(track: Track, day: Day, data: Data, today: DateKey | null): Status {
  const parts = dayParts(track, day, data);
  if (parts.done === parts.total) return "done";
  const due = scheduledDate(track, day.day, data);
  if (today && due && diffDays(today, due) > 0) return "incomplete";
  return parts.touched ? "in-progress" : "not-started";
}

export interface TrackStats {
  pct: number;
  counts: Record<Status, number>;
  doneDays: number;
  /** Day number scheduled for today (1–30), or null when the track hasn't started. */
  todayDay: number | null;
  /** First day that isn't done. */
  nextDay: Day | null;
  /** How many scheduled days are past and not done. */
  behind: number;
  started: boolean;
  finished: boolean;
}

const emptyCounts = (): Record<Status, number> => ({
  done: 0,
  "in-progress": 0,
  incomplete: 0,
  "not-started": 0,
});

export function trackStats(track: Track, data: Data, today: DateKey | null): TrackStats {
  const counts = emptyCounts();
  let doneParts = 0;
  let totalParts = 0;
  let nextDay: Day | null = null;
  for (const day of track.days) {
    const parts = dayParts(track, day, data);
    doneParts += parts.done;
    totalParts += parts.total;
    const st = dayStatus(track, day, data, today);
    counts[st] += 1;
    if (!nextDay && st !== "done") nextDay = day;
  }
  const start = data.starts[track.slug];
  let todayDay: number | null = null;
  if (start && today) {
    todayDay = Math.min(track.days.length, Math.max(1, diffDays(today, start) + 1));
  }
  return {
    pct: totalParts ? Math.round((doneParts / totalParts) * 100) : 0,
    counts,
    doneDays: counts.done,
    todayDay,
    nextDay,
    behind: counts.incomplete,
    started: Boolean(start),
    finished: counts.done === track.days.length,
  };
}

export function overallStats(tracks: Track[], data: Data, today: DateKey | null) {
  const counts = emptyCounts();
  let pctSum = 0;
  const perTrack = tracks.map((t) => {
    const s = trackStats(t, data, today);
    for (const k of STATUSES) counts[k] += s.counts[k];
    pctSum += s.pct;
    return s;
  });
  const totalDays = tracks.reduce((n, t) => n + t.days.length, 0);
  return {
    counts,
    totalDays,
    pct: tracks.length ? Math.round(pctSum / tracks.length) : 0,
    perTrack,
  };
}

export interface Streak {
  current: number;
  longest: number;
  activeDays: number;
  todayCount: number;
}

/** A streak survives until the end of today: yesterday's run still counts if today is empty. */
export function streak(activity: Record<DateKey, number>, today: DateKey | null): Streak {
  const keys = Object.keys(activity)
    .filter((k) => activity[k] > 0)
    .sort();
  let longest = 0;
  let run = 0;
  let prev: DateKey | null = null;
  for (const k of keys) {
    run = prev && diffDays(k, prev) === 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = k;
  }
  let current = 0;
  if (today) {
    let cursor = activity[today] ? today : addDays(today, -1);
    while (activity[cursor] > 0) {
      current += 1;
      cursor = addDays(cursor, -1);
    }
  }
  return {
    current,
    longest,
    activeDays: keys.length,
    todayCount: today ? activity[today] ?? 0 : 0,
  };
}
