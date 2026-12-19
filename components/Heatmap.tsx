"use client";

import { useEffect, useRef, useState } from "react";
import { addDays, formatShort, monthShort, weekday, type DateKey } from "@/lib/dates";
import { useIntro } from "@/lib/hooks";

/** Weeks shown before the grid has measured its box, and the range it may grow or shrink to. */
const DEFAULT_WEEKS = 26;
const MIN_WEEKS = 13;
const MAX_WEEKS = 53;
/** Must match the CSS: 13px cells, 3px gaps, a 28px day-label column and a 6px gap after it. */
const STEP = 16;
const LABELS = 34;

const level = (n: number) => (n <= 0 ? 0 : n <= 2 ? 1 : n <= 4 ? 2 : n <= 7 ? 3 : 4);

/**
 * GitHub-style activity grid. Columns are weeks starting Sunday, and it shows as many
 * weeks as fit its box, up to a year.
 */
export function Heatmap({
  activity,
  today,
}: {
  activity: Record<DateKey, number>;
  today: DateKey | null;
}) {
  const intro = useIntro(1200);
  const box = useRef<HTMLDivElement>(null);
  const [weeks, setWeeks] = useState(DEFAULT_WEEKS);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const fit = Math.floor((entry.contentRect.width - LABELS + 3) / STEP);
      setWeeks(Math.max(MIN_WEEKS, Math.min(MAX_WEEKS, fit)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const columns: { key: DateKey | null; count: number }[][] = [];
  const months: { col: number; label: string }[] = [];
  if (today) {
    const start = addDays(today, -weekday(today) - 7 * (weeks - 1));
    let lastMonth = "";
    let lastLabelCol = -10;
    for (let c = 0; c < weeks; c++) {
      const col: { key: DateKey | null; count: number }[] = [];
      for (let r = 0; r < 7; r++) {
        const key = addDays(start, c * 7 + r);
        const future = key > today;
        col.push({ key: future ? null : key, count: future ? 0 : activity[key] ?? 0 });
      }
      // Label a column when its week starts a new month, leaving room for the text.
      const m = monthShort(addDays(start, c * 7));
      if (m !== lastMonth && c - lastLabelCol > 2) {
        months.push({ col: c, label: m });
        lastLabelCol = c;
      }
      lastMonth = m;
      columns.push(col);
    }
  } else {
    for (let c = 0; c < weeks; c++) columns.push(Array.from({ length: 7 }, () => ({ key: null, count: 0 })));
  }

  const total = columns.flat().reduce((n, d) => n + d.count, 0);
  const active = columns.flat().filter((d) => d.count > 0).length;

  return (
    <div ref={box} className={`heat${intro ? " is-intro" : ""}`}>
      <div
        className="heat__inner"
        role="img"
        aria-label={`${total} things completed on ${active} days over the last ${weeks} weeks`}
      >
        <div className="heat__months" aria-hidden="true">
          {Array.from({ length: weeks }, (_, c) => {
            const m = months.find((x) => x.col === c);
            return <span key={c}>{m && c < weeks - 1 ? m.label : ""}</span>;
          })}
        </div>
        <div className="heat__days" aria-hidden="true">
          {["", "Mon", "", "Wed", "", "Fri", ""].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        <div className="heat__grid" aria-hidden="true">
          {columns.map((col, c) =>
            col.map((d, r) => {
              const cls = !d.key
                ? today
                  ? "heat__cell heat__cell--empty"
                  : "heat__cell"
                : `heat__cell heat__cell--${level(d.count)}${d.key === today ? " heat__cell--today" : ""}`;
              return (
                <span
                  key={`${c}-${r}`}
                  className={cls}
                  style={{ "--c": c } as React.CSSProperties}
                  title={
                    d.key
                      ? `${d.count === 0 ? "Nothing" : d.count} completed on ${formatShort(d.key)}`
                      : undefined
                  }
                />
              );
            }),
          )}
        </div>
      </div>
      <div className="heat__scale" aria-hidden="true">
        Less
        {[0, 1, 2, 3, 4].map((l) => (
          <i key={l} style={{ background: `var(--heat-${l})` }} />
        ))}
        More
      </div>
    </div>
  );
}
