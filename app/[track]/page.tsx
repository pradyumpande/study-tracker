import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { TrackView } from "@/components/TrackView";
import { isTrackSlug, TRACK_BY_SLUG, TRACKS } from "@/lib/tracks";

export function generateStaticParams() {
  return TRACKS.map((t) => ({ track: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[track]">): Promise<Metadata> {
  const { track } = await params;
  if (!isTrackSlug(track)) return {};
  const t = TRACK_BY_SLUG[track];
  return { title: t.name, description: t.tagline };
}

// The page shell is shared by every track, so the URL is read inside Suspense.
// That keeps navigation between tracks instant.
export default function TrackPage({ params }: PageProps<"/[track]">) {
  return (
    <Suspense fallback={<TrackSkeleton />}>
      <Track params={params} />
    </Suspense>
  );
}

async function Track({ params }: Pick<PageProps<"/[track]">, "params">) {
  const { track } = await params;
  if (!isTrackSlug(track)) notFound();
  return <TrackView slug={track} />;
}

function TrackSkeleton() {
  return (
    <div className="skel" aria-busy="true" aria-label="Loading track">
      <span className="skel__bar skel__bar--chip" />
      <span className="skel__bar skel__bar--title" />
      <span className="skel__bar skel__bar--line" />
      <span className="skel__block" />
    </div>
  );
}
