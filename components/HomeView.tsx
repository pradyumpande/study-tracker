"use client";

import Link from "next/link";
import { useMemo } from "react";
import { formatLong } from "@/lib/dates";
import { useProgressData } from "@/lib/hooks";
import {
  dayParts,
  dayStatus,
  overallStats,
  streak,
  trackStats,
  type TrackStats,
} from "@/lib/progress";
import { dayKey, useStore } from "@/lib/store";
import { TRACKS } from "@/lib/tracks";
import type { Track } from "@/lib/types";
import { Heatmap } from "./Heatmap";
import { Loom } from "./Loom";
import { AnimatedNumber, Check, Code, Legend, StatusBar, StatusPill } from "./ui";

export function HomeView() {
  const data = useProgressData();
  const { today, hydrated } = data;
  const overall = useMemo(() => overallStats(TRACKS, data, today), [data, today]);
  const run = useMemo(() => streak(data.activity, today), [data.activity, today]);

  const startedCount = overall.perTrack.filter((s) => s.started).length;
  const anything = overall.counts.done + overall.counts["in-progress"] + overall.counts.incomplete > 0;

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <p className="hero__date">{today ? formatLong(today) : "\u00a0"}</p>
        <h1 id="hero-title" className="hero__headline">
          {hydrated && !anything && startedCount === 0 ? (
            "Six 30-day plans. Start one today."
          ) : (
            <>
              <AnimatedNumber value={hydrated ? overall.pct : 0} suffix="%" /> of the plan done.
            </>
          )}
        </h1>
        <p className="hero__sub">
          {!hydrated
            ? "\u00a0"
            : run.current > 0
              ? `You're on a ${run.current}-day streak with ${overall.counts.done} of ${overall.totalDays} days finished.`
              : anything
                ? `${overall.counts.done} of ${overall.totalDays} days finished. Tick anything today to start a streak.`
                : "DSA, machine learning, AI engineering, Google Cloud, system design and forward deployed engineering, one day at a time."}
          {hydrated && overall.counts.incomplete > 0
            ? ` ${overall.counts.incomplete} ${overall.counts.incomplete === 1 ? "day is" : "days are"} past their date.`
            : ""}
        </p>
        <div className="hero__bar">
          <StatusBar counts={overall.counts} size="lg" label="All tracks" />
          <Legend counts={overall.counts} />
        </div>
      </section>

      <section className="section" aria-labelledby="today-title">
        <div className="section__head">
          <div>
            <h2 id="today-title">Today</h2>
            <p className="section__sub">What each track you&apos;ve started has scheduled for today.</p>
          </div>
        </div>
        <TodayPanel />
      </section>

      <section className="section" aria-labelledby="streak-title">
        <div className="section__head">
          <div>
            <h2 id="streak-title">Study streak</h2>
            <p className="section__sub">
              Every day you tick off a lesson, build, problem or checklist item counts.
            </p>
          </div>
        </div>
        <div className="streak panel">
          <Heatmap activity={data.activity} today={today} />
          <div className="stats">
            <div>
              <div className="stat__value stat__value--red">
                <AnimatedNumber value={hydrated ? run.current : 0} />
              </div>
              <div className="stat__label">Current streak, in days</div>
            </div>
            <div>
              <div className="stat__value">
                <AnimatedNumber value={hydrated ? run.longest : 0} />
              </div>
              <div className="stat__label">Longest streak</div>
            </div>
            <div>
              <div className="stat__value">
                <AnimatedNumber value={hydrated ? run.todayCount : 0} />
              </div>
              <div className="stat__label">Completed today</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="roadmap-title">
        <div className="section__head">
          <div>
            <h2 id="roadmap-title">Roadmap</h2>
            <p className="section__sub">
              Six tracks, 30 days each. Every square is a day: hover for the topic, click to open it.
              The outlined square is the day scheduled for today.
            </p>
          </div>
        </div>
        <Loom data={data} today={today} hydrated={hydrated} stats={overall.perTrack} />
      </section>
    </>
  );
}

function TodayPanel() {
  const data = useProgressData();
  const togglePart = useStore((s) => s.togglePart);
  const setStart = useStore((s) => s.setStart);
  const { today, hydrated } = data;

  if (!hydrated || !today) {
    return (
      <div className="panel today" aria-busy="true">
        <div className="today__empty">
          <p className="skeleton" style={{ width: 280 }}>
            Loading
          </p>
        </div>
      </div>
    );
  }

  const started: { track: Track; stats: TrackStats }[] = [];
  const idle: Track[] = [];
  for (const track of TRACKS) {
    const stats = trackStats(track, data, today);
    if (stats.started) started.push({ track, stats });
    else idle.push(track);
  }

  if (started.length === 0) {
    return (
      <div className="panel today">
        <div className="today__empty">
          <h3>Nothing scheduled yet</h3>
          <p>
            Start a track to put day 1 on today. Each track runs for 30 days, and anything you tick
            later starts its clock too.
          </p>
          <div className="today__pick">
            {TRACKS.map((t) => (
              <button key={t.slug} type="button" className="btn btn--sm" onClick={() => setStart(t.slug, today)}>
                Start {t.short}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="panel today">
      {started.map(({ track, stats }) => {
        if (stats.finished) {
          return (
            <div className="today__row" key={track.slug}>
              <Code>{track.short}</Code>
              <div>
                <div className="today__track">{track.name}</div>
                <div className="today__title">All 30 days done.</div>
              </div>
              <div className="today__actions">
                <Link className="btn btn--sm" href={`/${track.slug}`}>
                  Review track
                </Link>
              </div>
            </div>
          );
        }
        const day = track.days[(stats.todayDay ?? 1) - 1];
        const status = dayStatus(track, day, data, today);
        const p = data.days[dayKey(track.slug, day.day)] ?? {};
        const parts = dayParts(track, day, data);
        const next = stats.nextDay;
        return (
          <div className="today__row" key={track.slug}>
            <Code>{track.short}</Code>
            <div style={{ minWidth: 0 }}>
              <div className="today__track">
                {track.name}, day {day.day} of {track.days.length}
              </div>
              <Link className="today__title" href={`/${track.slug}#day-${day.day}`}>
                {day.title}
              </Link>
              <div className="today__meta muted">
                {stats.behind > 0 && next ? (
                  <>
                    <span className="behind">
                      {stats.behind} {stats.behind === 1 ? "day" : "days"} behind.
                    </span>{" "}
                    Next unfinished:{" "}
                    <Link className="textlink" href={`/${track.slug}#day-${next.day}`}>
                      day {next.day}
                    </Link>
                  </>
                ) : (
                  <>On schedule.</>
                )}
              </div>
            </div>
            <div className="today__actions">
              <Check
                checked={Boolean(p.learn)}
                onToggle={() => togglePart(track.slug, day.day, "learn")}
                label="Learn"
                srLabel={`Learned: ${day.title}`}
              />
              {day.problems ? (
                <Link className="pchip" href={`/${track.slug}#day-${day.day}`}>
                  {parts.done - (p.learn ? 1 : 0)}/{day.problems.length} solved
                </Link>
              ) : (
                <Check
                  checked={Boolean(p.build)}
                  onToggle={() => togglePart(track.slug, day.day, "build")}
                  label="Build"
                  srLabel={`Built: ${day.title}`}
                />
              )}
              <StatusPill status={status} />
            </div>
          </div>
        );
      })}
      {idle.length > 0 ? (
        <div className="today__idle">
          <span>Not started:</span>
          {idle.map((t) => (
            <button key={t.slug} type="button" className="btn btn--sm" onClick={() => setStart(t.slug, today)}>
              Start {t.short}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
