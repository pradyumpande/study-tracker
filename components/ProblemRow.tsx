"use client";

import { leetcode, youtubeSearch } from "@/lib/links";
import { useStore } from "@/lib/store";
import type { Problem, ProblemState } from "@/lib/types";

const OPTIONS: { v: ProblemState; label: string }[] = [
  { v: "not-started", label: "Not started" },
  { v: "in-progress", label: "In progress" },
  { v: "done", label: "Done" },
];

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function ProblemStateControl({ problem }: { problem: Problem }) {
  const state = useStore((s) => s.problems[String(problem.id)]?.state ?? "not-started");
  const setProblem = useStore((s) => s.setProblem);
  return (
    <div className="seg" role="radiogroup" aria-label={`Status of ${problem.name}`}>
      {OPTIONS.map((o) => (
        <button
          key={o.v}
          type="button"
          role="radio"
          aria-checked={state === o.v}
          data-v={o.v}
          onClick={() => setProblem(problem.id, o.v)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function ProblemRow({ problem }: { problem: Problem }) {
  return (
    <div className="prob">
      <div style={{ minWidth: 0 }}>
        <a className="prob__name" href={leetcode(problem.slug)} {...ext}>
          {problem.id}. {problem.name}
        </a>
        <div className="prob__meta">
          <span>LeetCode {problem.lc}</span>
          <span className={`lvl--${problem.level}`}>{problem.level}</span>
          <a
            className="textlink"
            href={youtubeSearch(`leetcode ${problem.lc} ${problem.name} explained`)}
            {...ext}
          >
            Video walkthrough
          </a>
        </div>
      </div>
      <div>
        <div className="prob__approach">{problem.approach}</div>
        <div className="prob__cx">
          Time {problem.time}, space {problem.space}
        </div>
      </div>
      <div className="prob__side">
        <ProblemStateControl problem={problem} />
      </div>
    </div>
  );
}
