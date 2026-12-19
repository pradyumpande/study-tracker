"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { formatShort } from "@/lib/dates";
import { gapDocs } from "@/lib/docs";
import { useHashDay, useProgressData } from "@/lib/hooks";
import { youtubeSearch } from "@/lib/links";
import { dayStatus, scheduledDate, trackStats, type TrackStats } from "@/lib/progress";
import { useStore } from "@/lib/store";
import { TRACK_BY_SLUG } from "@/lib/tracks";
import type { Status, TrackSlug } from "@/lib/types";
import { DayRow } from "./DayRow";
import { ProblemSheet } from "./ProblemSheet";
import { AnimatedNumber, Check, Code, Legend, StatusBar } from "./ui";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function TrackView({ slug }: { slug: TrackSlug }) {
  const track = TRACK_BY_SLUG[slug];
  const data = useProgressData();
  const { today, hydrated } = data;
  const stats = useMemo(() => trackStats(track, data, today), [track, data, today]);

  // A day is open by default if the URL points at it or it's scheduled today.
  // Clicking a row records an explicit open/closed choice that wins over the default.
  const hashDay = useHashDay();
  const [choices, setChoices] = useState<Map<number, boolean>>(() => new Map());
  const defaultOpen = useCallback(
    (d: number) => d === hashDay || (hydrated && d === stats.todayDay),
    [hashDay, hydrated, stats.todayDay],
  );
  const isOpen = (d: number) => choices.get(d) ?? defaultOpen(d);
  const toggleOpen = useCallback(
    (d: number) =>
      setChoices((prev) => new Map(prev).set(d, !(prev.get(d) ?? defaultOpen(d)))),
    [defaultOpen],
  );

  // Following a #day-N link reopens that day even if it was closed earlier.
  useEffect(() => {
    const onHash = () => {
      const d = Number(window.location.hash.match(/^#day-(\d+)$/)?.[1]);
      if (!d) return;
      setChoices((prev) => {
        const next = new Map(prev);
        next.delete(d);
        return next;
      });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Once progress loads, today's row may open above the linked day; keep the linked day in view.
  useEffect(() => {
    if (!hydrated || !hashDay) return;
    const id = requestAnimationFrame(() =>
      document.getElementById(`day-${hashDay}`)?.scrollIntoView({ block: "start" }),
    );
    return () => cancelAnimationFrame(id);
  }, [hydrated, hashDay]);

  const statuses = useMemo(() => {
    const m: Record<number, Status> = {};
    for (const d of track.days) m[d.day] = hydrated ? dayStatus(track, d, data, today) : "not-started";
    return m;
  }, [track, data, today, hydrated]);

  return (
    <>
      <header className="thead">
        <Code>{track.short}</Code>
        <h1>{track.name}</h1>
        <p className="thead__tagline">{track.tagline}</p>
        <p className="thead__source">{track.source}</p>
      </header>

      <section className="tprogress panel" aria-label="Track progress">
        <div className="tprogress__pct">
          <AnimatedNumber value={hydrated ? stats.pct : 0} />
          <small>%</small>
        </div>
        <div>
          <StatusBar counts={stats.counts} label={track.name} />
          <Legend counts={stats.counts} />
          <div style={{ marginTop: 16 }}>
            <StartControl slug={slug} stats={stats} />
          </div>
        </div>
      </section>

      {track.phases.map((phase) => {
        const days = track.days.filter((d) => d.day >= phase.from && d.day <= phase.to);
        const counts = { done: 0, "in-progress": 0, incomplete: 0, "not-started": 0 } as Record<Status, number>;
        for (const d of days) counts[statuses[d.day]] += 1;
        return (
          <section className="phase" key={phase.name} aria-labelledby={`phase-${phase.from}`}>
            <div className="phase__head">
              <div>
                <h2 id={`phase-${phase.from}`}>{phase.name}</h2>
                <p className="phase__range">
                  Days {phase.from}–{phase.to}
                </p>
              </div>
              <div className="phase__progress">
                <StatusBar counts={counts} size="sm" label={phase.name} />
                <span className="num">
                  {counts.done}/{days.length}
                </span>
              </div>
            </div>
            <ol className="days panel">
              {days.map((d) => {
                const due = hydrated ? scheduledDate(track, d.day, data) : null;
                return (
                  <DayRow
                    key={d.day}
                    track={track}
                    day={d}
                    status={statuses[d.day]}
                    due={due}
                    isToday={hydrated && stats.todayDay === d.day && statuses[d.day] !== "done"}
                    open={isOpen(d.day)}
                    onToggleOpen={toggleOpen}
                  />
                );
              })}
            </ol>
          </section>
        );
      })}

      {slug === "dsa" ? <ProblemSheet /> : null}

      <GapList slug={slug} />
    </>
  );
}

function StartControl({ slug, stats }: { slug: TrackSlug; stats: TrackStats }) {
  const start = useStore((s) => s.starts[slug]);
  const today = useStore((s) => s.today);
  const hydrated = useStore((s) => s.hydrated);
  const setStart = useStore((s) => s.setStart);
  const [editing, setEditing] = useState(false);

  if (!hydrated || !today) return <p className="start skeleton">Loading schedule</p>;

  if (!start) {
    return (
      <div className="start">
        <span>Not started. Starting puts day 1 on today and day 30 a month out.</span>
        <button type="button" className="btn btn--primary btn--sm" onClick={() => setStart(slug, today)}>
          Start today
        </button>
      </div>
    );
  }

  return (
    <div className="start">
      <span>
        Started <strong>{formatShort(start)}</strong>.{" "}
        {stats.finished
          ? "Every day is done."
          : stats.todayDay
            ? <>Today is <strong>day {stats.todayDay}</strong>.</>
            : null}
        {stats.behind > 0 ? (
          <span style={{ color: "var(--red)" }}>
            {" "}
            {stats.behind} {stats.behind === 1 ? "day is" : "days are"} past their date.
          </span>
        ) : null}
      </span>
      {editing ? (
        <>
          <label className="sr-only" htmlFor={`start-${slug}`}>
            Start date
          </label>
          <input
            id={`start-${slug}`}
            type="date"
            defaultValue={start}
            max={today}
            onChange={(e) => {
              if (/^\d{4}-\d{2}-\d{2}$/.test(e.target.value)) setStart(slug, e.target.value);
            }}
          />
          <button type="button" className="btn btn--sm" onClick={() => setEditing(false)}>
            Done
          </button>
        </>
      ) : (
        <button type="button" className="btn btn--quiet btn--sm" onClick={() => setEditing(true)}>
          Change start date
        </button>
      )}
    </div>
  );
}

function GapList({ slug }: { slug: TrackSlug }) {
  const track = TRACK_BY_SLUG[slug];
  const checks = useStore((s) => s.checks);
  const toggleCheck = useStore((s) => s.toggleCheck);
  const done = track.gaps.filter((_, i) => checks[`gap:${slug}:${i}`]).length;
  return (
    <section className="section" aria-labelledby="gaps-title">
      <div className="section__head">
        <div>
          <h2 id="gaps-title">Topics the roadmap leaves out</h2>
          <p className="section__sub">
            Areas that 2026 hiring guides and interview reports still test for this path, which the
            source plan skips or rushes. Tick them off once you&apos;ve covered them.
          </p>
        </div>
        <span className="muted num">
          {done}/{track.gaps.length} covered
        </span>
      </div>
      <ul className="gaps panel" style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {track.gaps.map((g, i) => {
          const id = `gap:${slug}:${i}`;
          return (
            <li className="gap" key={id}>
              <Check checked={Boolean(checks[id])} onToggle={() => toggleCheck(id)} bare srLabel={`Covered: ${g.title}`} />
              <div>
                <div className="gap__title">{g.title}</div>
                <p className="gap__why">{g.why}</p>
                {gapDocs(slug, g.title).length > 0 && (
                  <div className="gap__docs">
                    {gapDocs(slug, g.title).map((doc) => (
                      <a key={doc.url} className="textlink small" href={doc.url} {...ext}>
                        {doc.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <a className="textlink small" href={youtubeSearch(g.yt)} {...ext}>
                Find videos
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
