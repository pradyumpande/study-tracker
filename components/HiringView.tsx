"use client";

import { useState } from "react";
import { ROLES, type Role } from "@/lib/career";
import { useStore } from "@/lib/store";
import { Check } from "./ui";

export function HiringView() {
  const [active, setActive] = useState<Role["id"]>("ai");
  const role = ROLES.find((r) => r.id === active)!;
  const checks = useStore((s) => s.checks);
  const toggleCheck = useStore((s) => s.toggleCheck);
  const ready = role.beforeYouApply.filter((_, i) => checks[`apply:${role.id}:${i}`]).length;
  const built = role.projects.filter((_, i) => checks[`project:${role.id}:${i}`]).length;

  return (
    <>
      <header className="thead">
        <h1>Hiring checklist</h1>
        <p className="thead__tagline">
          What each role expects before you apply, the three portfolio projects that prove it, and
          what the interview loop tests in 2026.
        </p>
      </header>

      <div className="tabs" role="tablist" aria-label="Role" style={{ marginTop: 28 }}>
        {ROLES.map((r) => (
          <button
            key={r.id}
            type="button"
            role="tab"
            id={`tab-${r.id}`}
            aria-selected={r.id === active}
            aria-controls="role-panel"
            onClick={() => setActive(r.id)}
          >
            {r.name}
          </button>
        ))}
      </div>

      <div id="role-panel" role="tabpanel" aria-labelledby={`tab-${role.id}`}>
        <p className="readiness">You should be able to: {role.readiness}</p>

        <div className="grid2">
          <section className="panel" aria-labelledby="apply-title">
            <div className="panel__head">
              <h2 id="apply-title" style={{ fontSize: 18 }}>
                Before you apply
              </h2>
              <span className="muted num small">
                {ready}/{role.beforeYouApply.length}
              </span>
            </div>
            <ul className="list">
              {role.beforeYouApply.map((item, i) => {
                const id = `apply:${role.id}:${i}`;
                return (
                  <li key={id}>
                    <Check checked={Boolean(checks[id])} onToggle={() => toggleCheck(id)} label={item} bare />
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="panel" aria-labelledby="projects-title">
            <div className="panel__head">
              <h2 id="projects-title" style={{ fontSize: 18 }}>
                Portfolio projects
              </h2>
              <span className="muted num small">
                {built}/{role.projects.length} shipped
              </span>
            </div>
            <ul className="list">
              {role.projects.map((p, i) => {
                const id = `project:${role.id}:${i}`;
                return (
                  <li key={id}>
                    <Check checked={Boolean(checks[id])} onToggle={() => toggleCheck(id)} label={p.title} bare />
                    <p className="project__detail">{p.detail}</p>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <section className="section" aria-labelledby="loop-title" style={{ marginTop: 36 }}>
          <div className="section__head">
            <div>
              <h2 id="loop-title">What the {role.name} loop tests</h2>
              <p className="section__sub">
                From 2026 interview guides and candidate reports. Treat the specifics as indicative:
                every company runs its loop differently.
              </p>
            </div>
          </div>
          <ul className="list list--plain panel">
            {role.loop.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
