import type { Track, TrackSlug } from "../types";
import { ai } from "./ai";
import { cloud } from "./cloud";
import { dsa } from "./dsa";
import { fde } from "./fde";
import { ml } from "./ml";
import { systemDesign } from "./system-design";

export const TRACKS: Track[] = [dsa, ml, ai, cloud, systemDesign, fde];

export const TRACK_BY_SLUG = Object.fromEntries(TRACKS.map((t) => [t.slug, t])) as Record<
  TrackSlug,
  Track
>;

export const isTrackSlug = (s: string): s is TrackSlug => s in TRACK_BY_SLUG;

export const TOTAL_DAYS = TRACKS.reduce((n, t) => n + t.days.length, 0);
