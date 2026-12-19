export type TrackSlug = "dsa" | "ml" | "ai" | "cloud" | "system-design" | "fde";

/** Derived status of a day, a track or the whole plan. */
export type Status = "not-started" | "in-progress" | "incomplete" | "done";

/** Status a learner sets on a single DSA problem. */
export type ProblemState = "not-started" | "in-progress" | "done";

export interface Day {
  day: number;
  title: string;
  /** Concepts to learn today. */
  learn: string[];
  /** Implementation task for today. */
  build: string;
  /** Optional "you're done when…" test lifted from the roadmaps. */
  doneWhen?: string;
  /** YouTube search query for today's topic. */
  yt: string;
  /** HackerTube semantic search query (defaults to the title). */
  ht?: string;
  /** HackerTube-curated YouTube video ids picked for this day. */
  videos?: string[];
  /** DSA only: problem ids from the sheet solved today. */
  problems?: number[];
}

export interface Phase {
  name: string;
  from: number;
  to: number;
}

export interface Gap {
  title: string;
  why: string;
  yt: string;
}

export interface Track {
  slug: TrackSlug;
  name: string;
  short: string;
  tagline: string;
  /** Where the plan comes from, shown on the track page. */
  source: string;
  phases: Phase[];
  days: Day[];
  /** Topics the source roadmap leaves out that hiring loops still test. */
  gaps: Gap[];
}

export interface Problem {
  id: number;
  name: string;
  lc: number;
  slug: string;
  level: "Easy" | "Medium" | "Hard";
  topic: "Arrays" | "Strings" | "Sliding Window" | "Two Pointers";
  approach: string;
  time: string;
  space: string;
}

/** An official doc page or primary article for a topic. */
export interface Doc {
  title: string;
  url: string;
}

export interface Video {
  title: string;
  channel: string;
  level: string;
  why: string;
}
