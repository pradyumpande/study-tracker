"use client";

import { useState } from "react";
import { PROBLEMS } from "@/lib/problems";
import { useStore } from "@/lib/store";
import type { Problem, ProblemState } from "@/lib/types";
import { ProblemRow } from "./ProblemRow";

const TOPICS: Problem["topic"][] = ["Arrays", "Strings", "Sliding Window", "Two Pointers"];
type Filter = "all" | ProblemState;
const FILTERS: { v: Filter; label: string }[] = [
  { v: "all", label: "All" },
  { v: "not-started", label: "Not started" },
  { v: "in-progress", label: "In progress" },
  { v: "done", label: "Done" },
];

/** The full 60-problem sheet, grouped by pattern, filterable by status. */
export function ProblemSheet() {
  const problems = useStore((s) => s.problems);
  const [filter, setFilter] = useState<Filter>("all");
  const stateOf = (p: Problem): ProblemState => problems[String(p.id)]?.state ?? "not-started";
  const solved = PROBLEMS.filter((p) => stateOf(p) === "done").length;

  return (
    <section className="section" aria-labelledby="sheet-title">
      <div className="section__head">
        <div>
          <h2 id="sheet-title">Problem sheet</h2>
          <p className="section__sub">
            All 60 problems from the sheet. Mark one done only when you can solve it from scratch
            without hints, explain the approach and state the complexity.
          </p>
        </div>
        <span className="muted num">{solved}/60 solved</span>
      </div>
      <div className="filters" role="group" aria-label="Filter problems by status">
        {FILTERS.map((f) => (
          <button
            key={f.v}
            type="button"
            className="chip"
            aria-pressed={filter === f.v}
            onClick={() => setFilter(f.v)}
          >
            {f.label}
          </button>
        ))}
      </div>
      {TOPICS.map((topic) => {
        const inTopic = PROBLEMS.filter((p) => p.topic === topic);
        const shown = inTopic.filter((p) => filter === "all" || stateOf(p) === filter);
        const done = inTopic.filter((p) => stateOf(p) === "done").length;
        return (
          <div className="sheet__group" key={topic}>
            <h3>
              {topic}
              <span>
                {done}/{inTopic.length} solved
              </span>
            </h3>
            {shown.length ? (
              <div className="probs">
                {shown.map((p) => (
                  <ProblemRow key={p.id} problem={p} />
                ))}
              </div>
            ) : (
              <p className="muted small">No {topic.toLowerCase()} problems match this filter.</p>
            )}
          </div>
        );
      })}
    </section>
  );
}
