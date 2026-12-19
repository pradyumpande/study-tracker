"use client";

import { AnimatePresence, motion } from "motion/react";
import { memo } from "react";
import { formatShort } from "@/lib/dates";
import { PROBLEM_BY_ID } from "@/lib/problems";
import { dayKey, useStore } from "@/lib/store";
import type { Day, ProblemState, Status, Track } from "@/lib/types";
import { ProblemRow } from "./ProblemRow";
import { Resources } from "./Resources";
import { Check, StatusPill } from "./ui";

const PROBLEM_DOT: Record<ProblemState, Status> = {
  "not-started": "not-started",
  "in-progress": "in-progress",
  done: "done",
};

interface Props {
  track: Track;
  day: Day;
  status: Status;
  due: string | null;
  isToday: boolean;
  open: boolean;
  onToggleOpen: (day: number) => void;
}

export const DayRow = memo(function DayRow({ track, day, status, due, isToday, open, onToggleOpen }: Props) {
  const progress = useStore((s) => s.days[dayKey(track.slug, day.day)]);
  const problemStates = useStore((s) => s.problems);
  const togglePart = useStore((s) => s.togglePart);
  const setNotes = useStore((s) => s.setNotes);
  const panelId = `day-${track.slug}-${day.day}-panel`;

  return (
    <li id={`day-${day.day}`} className={`day${open ? " is-open" : ""}${isToday ? " is-today" : ""}`}>
      <div className="day__row">
        <span className={`day__num day__num--${status}`} aria-hidden="true">
          {day.day}
        </span>
        <button
          type="button"
          className="day__titlebtn"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => onToggleOpen(day.day)}
        >
          <span className="day__title">
            <span className="sr-only">Day {day.day}: </span>
            {day.title}
          </span>
          <span className="day__meta">
            Day {day.day}
            {due ? `, ${formatShort(due)}` : ""}
            {isToday ? ", scheduled today" : ""}
          </span>
        </button>
        <div className="day__checks">
          <Check
            checked={Boolean(progress?.learn)}
            onToggle={() => togglePart(track.slug, day.day, "learn")}
            label="Learn"
            srLabel={`Day ${day.day} learned`}
          />
          {day.problems ? (
            day.problems.map((id) => {
              const st = problemStates[String(id)]?.state ?? "not-started";
              return (
                <span className="pchip" key={id} title={PROBLEM_BY_ID[id].name}>
                  <span className={`dot dot--${PROBLEM_DOT[st]}`} aria-hidden="true" />#{id}
                  <span className="sr-only">
                    {PROBLEM_BY_ID[id].name}: {st.replace("-", " ")}
                  </span>
                </span>
              );
            })
          ) : (
            <Check
              checked={Boolean(progress?.build)}
              onToggle={() => togglePart(track.slug, day.day, "build")}
              label="Build"
              srLabel={`Day ${day.day} built`}
            />
          )}
        </div>
        <StatusPill status={status} />
        <button
          type="button"
          className="day__chev"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? `Collapse day ${day.day}` : `Expand day ${day.day}`}
          onClick={() => onToggleOpen(day.day)}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            key="body"
            className="day__body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ height: { type: "spring", stiffness: 260, damping: 32 }, opacity: { duration: 0.2 } }}
          >
            <div className="day__inner">
              <div className="day__cols">
                <div>
                  <div className="label">Learn</div>
                  <ul className="bullets">
                    {day.learn.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="label">{day.problems ? "Practice" : "Build"}</div>
                  <p>{day.build}</p>
                  {day.doneWhen ? (
                    <p className="donewhen">
                      <b>Done when</b> {day.doneWhen}
                    </p>
                  ) : null}
                </div>
              </div>

              {day.problems ? (
                <div>
                  <div className="label">Problems</div>
                  <div className="probs">
                    {day.problems.map((id) => (
                      <ProblemRow key={id} problem={PROBLEM_BY_ID[id]} />
                    ))}
                  </div>
                </div>
              ) : null}

              <Resources slug={track.slug} day={day} />

              <div>
                <label className="label" htmlFor={`${panelId}-notes`}>
                  Notes
                </label>
                <textarea
                  id={`${panelId}-notes`}
                  className="notes"
                  placeholder="What clicked, what didn't, links to your code…"
                  value={progress?.notes ?? ""}
                  onChange={(e) => setNotes(track.slug, day.day, e.target.value)}
                />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
});
