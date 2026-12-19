"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { useProgressData } from "@/lib/hooks";
import { streak, trackStats } from "@/lib/progress";
import { TRACKS } from "@/lib/tracks";
import { ProfileChip } from "./ProfileChip";
import { Code, ProgressRing } from "./ui";

export function Sidebar() {
  const pathname = usePathname();
  const data = useProgressData();
  const stats = useMemo(
    () => TRACKS.map((t) => trackStats(t, data, data.today)),
    [data],
  );
  const run = useMemo(() => streak(data.activity, data.today), [data.activity, data.today]);
  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <aside className="sidebar" aria-label="Site">
      <Link href="/" className="brand">
        <div className="brand__name">Study tracker</div>
        <div className="brand__line">30-day plans for AI/ML and FDE roles</div>
      </Link>

      <nav className="nav" aria-label="Tracks">
        <Link href="/" className="nav__link" aria-current={current("/")}>
          <Code>Home</Code>
          <span className="nav__name">Overview</span>
        </Link>
        {TRACKS.map((t, i) => (
          <Link
            key={t.slug}
            href={`/${t.slug}`}
            // Track pages are static, so loading each one ahead of the click is cheap
            // and the page opens without showing the placeholder.
            prefetch={true}
            className="nav__link"
            aria-current={current(`/${t.slug}`)}
          >
            <Code>{t.short}</Code>
            <span className="nav__name">{t.name}</span>
            <span>
              <ProgressRing pct={data.hydrated ? stats[i].pct : 0} />
              <span className="sr-only">{stats[i].pct}% complete</span>
            </span>
          </Link>
        ))}
      </nav>

      <nav className="nav" aria-label="More">
        <Link href="/hiring" className="nav__link nav__link--text" aria-current={current("/hiring")}>
          <Code>Jobs</Code>
          <span className="nav__name">Hiring checklist</span>
        </Link>
        <Link href="/backup" className="nav__link nav__link--text" aria-current={current("/backup")}>
          <Code>Data</Code>
          <span className="nav__name">Backup and profile</span>
        </Link>
      </nav>

      <div className="sidebar__streak">
        <svg className="flame" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2c.5 3.2-1.6 5-3 6.9C7.6 10.8 6.5 12.6 6.5 15A5.5 5.5 0 0 0 17.5 15c0-2.6-1.3-4.3-2.4-5.6-.3 1.4-1 2.4-2.1 2.9.6-3.6-.1-7.4-1-10.3Z"
          />
        </svg>
        <div>
          <strong className="num">{data.hydrated ? run.current : 0}</strong>
          <div className="small muted">day streak</div>
        </div>
      </div>

      <ProfileChip />
    </aside>
  );
}

/** Same layout without live data, shown while the route resolves. */
export function SidebarFallback() {
  return (
    <aside className="sidebar" aria-label="Site">
      <Link href="/" className="brand">
        <div className="brand__name">Study tracker</div>
        <div className="brand__line">30-day plans for AI/ML and FDE roles</div>
      </Link>
      <nav className="nav" aria-label="Tracks">
        <Link href="/" className="nav__link">
          <Code>Home</Code>
          <span className="nav__name">Overview</span>
        </Link>
        {TRACKS.map((t) => (
          <Link key={t.slug} href={`/${t.slug}`} className="nav__link">
            <Code>{t.short}</Code>
            <span className="nav__name">{t.name}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
