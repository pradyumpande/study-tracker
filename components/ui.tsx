"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect } from "react";
import { STATUS_LABEL, STATUSES } from "@/lib/progress";
import type { Status } from "@/lib/types";

const EASE = [0.22, 1, 0.36, 1] as const;

/** A number that counts toward its value. Screen readers get the final value. */
export function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => `${Math.round(v)}${suffix}`);
  useEffect(() => {
    const controls = animate(mv, value, { duration: reduce ? 0 : 0.9, ease: EASE });
    return () => controls.stop();
  }, [value, mv, reduce]);
  return (
    <>
      <motion.span aria-hidden="true">{text}</motion.span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </>
  );
}

type Counts = Record<Status, number>;

export function StatusBar({
  counts,
  size = "md",
  label,
}: {
  counts: Counts;
  size?: "sm" | "md" | "lg";
  label?: string;
}) {
  const total = STATUSES.reduce((n, s) => n + counts[s], 0) || 1;
  const summary = STATUSES.map((s) => `${counts[s]} ${STATUS_LABEL[s].toLowerCase()}`).join(", ");
  return (
    <div
      className={`sbar sbar--${size}`}
      role="img"
      aria-label={label ? `${label}: ${summary}` : summary}
    >
      {(["done", "in-progress", "incomplete"] as const).map((s) => (
        <motion.div
          key={s}
          className={`sbar__seg sbar__seg--${s}`}
          initial={{ width: 0 }}
          animate={{ width: `${(counts[s] / total) * 100}%` }}
          transition={{ type: "spring", stiffness: 90, damping: 20, mass: 0.8 }}
        />
      ))}
    </div>
  );
}

export function Legend({ counts }: { counts: Counts }) {
  return (
    <div className="legend">
      {STATUSES.map((s) => (
        <span className="legend__item" key={s}>
          <span className={`dot dot--${s}`} aria-hidden="true" />
          {STATUS_LABEL[s]} <strong>{counts[s]}</strong>
        </span>
      ))}
    </div>
  );
}

export function StatusPill({ status }: { status: Status }) {
  return (
    <span className={`pill pill--${status}`}>
      <span className={`dot dot--${status}`} aria-hidden="true" />
      {STATUS_LABEL[status]}
    </span>
  );
}

export function ProgressRing({ pct, size = 26 }: { pct: number; size?: number }) {
  const r = (size - 5) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg className="ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--slate)" strokeWidth="3" />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--blue)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        animate={{ strokeDashoffset: c * (1 - pct / 100) }}
        transition={{ type: "spring", stiffness: 70, damping: 18 }}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </svg>
  );
}

export function Check({
  checked,
  onToggle,
  label,
  srLabel,
  bare = false,
}: {
  checked: boolean;
  onToggle: () => void;
  label?: string;
  /** Full accessible name when the visible label is short. */
  srLabel?: string;
  bare?: boolean;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={srLabel}
      className={`check${bare ? " check--bare" : ""}`}
      onClick={onToggle}
    >
      <motion.span
        className="check__box"
        animate={checked ? { scale: [1, 1.18, 1] } : { scale: 1 }}
        transition={{ duration: 0.32, ease: EASE }}
      >
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <motion.path
            d="M2.2 6.4 4.8 9 9.8 3.2"
            initial={false}
            animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
            transition={{ duration: 0.28, ease: EASE }}
          />
        </svg>
      </motion.span>
      {label ? <span>{label}</span> : null}
    </button>
  );
}

export function Code({ children }: { children: React.ReactNode }) {
  return <span className="code">{children}</span>;
}
