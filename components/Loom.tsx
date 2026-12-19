"use client";

import Link from "next/link";
import { useIntro } from "@/lib/hooks";
import { dayStatus, STATUS_LABEL, type TrackStats } from "@/lib/progress";
import type { SavedData } from "@/lib/store";
import type { DateKey } from "@/lib/dates";
import { TRACKS } from "@/lib/tracks";
import { AnimatedNumber, Code } from "./ui";

/**
 * The roadmap at a glance: one row per track, one square per day.
 * Columns line up, so day 12 of every track sits in the same column.
 */
export function Loom({
  data,
  today,
  hydrated,
  stats,
}: {
  data: Pick<SavedData, "days" | "problems" | "starts">;
  today: DateKey | null;
  hydrated: boolean;
  stats: TrackStats[];
}) {
  // Cells fill in with a left-to-right stagger as saved progress loads.
  const intro = useIntro(1800);

  return (
    <div className={`loom panel${intro ? " is-intro" : ""}`}>
      <div className="loom__head" aria-hidden="true">
        <span className="small muted">Track</span>
        <div className="loom__cells">
          {Array.from({ length: 30 }, (_, i) => (
            <span key={i}>{i === 0 || (i + 1) % 5 === 0 ? i + 1 : ""}</span>
          ))}
        </div>
        <span className="small muted" style={{ textAlign: "right" }}>
          Done
        </span>
      </div>
      {TRACKS.map((track, row) => {
        const s = stats[row];
        return (
          <div className="loom__row" key={track.slug}>
            <Link href={`/${track.slug}`} className="loom__name">
              <Code>{track.short}</Code>
              <span>{track.name}</span>
            </Link>
            <div className="loom__cells">
              {track.days.map((day) => {
                const st = hydrated ? dayStatus(track, day, data, today) : "not-started";
                const isToday = hydrated && s.todayDay === day.day && !s.finished;
                return (
                  <Link
                    key={day.day}
                    href={`/${track.slug}#day-${day.day}`}
                    className={`cell cell--${st}${isToday ? " cell--today" : ""}`}
                    style={{ "--i": day.day + row * 3 } as React.CSSProperties}
                    data-tip={`Day ${day.day}: ${day.title}\n${STATUS_LABEL[st]}${isToday ? ", scheduled today" : ""}`}
                    tabIndex={-1}
                    aria-hidden="true"
                  />
                );
              })}
            </div>
            <div className="loom__pct">
              <AnimatedNumber value={hydrated ? s.pct : 0} suffix="%" />
            </div>
            <p className="sr-only">
              {track.name}: {s.counts.done} days done, {s.counts["in-progress"]} in progress,{" "}
              {s.counts.incomplete} incomplete, {s.counts["not-started"]} not started.
            </p>
          </div>
        );
      })}
    </div>
  );
}
