import Image from "next/image";
import { hackertubeSearch, hackertubeWatch, thumbnail, youtubeSearch, youtubeWatch } from "@/lib/links";
import { dayDocs } from "@/lib/docs";
import type { Day, TrackSlug } from "@/lib/types";
import { VIDEOS } from "@/lib/videos";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Resources({ slug, day }: { slug: TrackSlug; day: Day }) {
  const picks = (day.videos ?? []).filter((v) => VIDEOS[v]);
  const docs = dayDocs(slug, day.day);
  return (
    <div>
      {docs.length > 0 && (
        <>
          <div className="label">Read: official docs and articles</div>
          <ul className="docs">
            {docs.map((doc) => (
              <li key={doc.url}>
                <a className="textlink" href={doc.url} {...ext}>
                  {doc.title}
                </a>
                <span className="docs__host">{new URL(doc.url).hostname.replace(/^www\./, "")}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="label">Watch</div>
      {picks.length > 0 ? (
        <div className="videos">
          {picks.map((vid) => {
            const v = VIDEOS[vid];
            return (
              <article className="video" key={vid}>
                <a href={hackertubeWatch(vid)} {...ext} tabIndex={-1} aria-hidden="true">
                  <Image
                    className="video__thumb"
                    src={thumbnail(vid)}
                    alt=""
                    width={136}
                    height={77}
                    unoptimized
                    loading="lazy"
                  />
                </a>
                <div style={{ minWidth: 0 }}>
                  <a className="video__title" href={hackertubeWatch(vid)} {...ext}>
                    {v.title}
                  </a>
                  <div className="video__channel">
                    {v.channel}, {v.level === "general" ? "general audience" : v.level}
                  </div>
                  <p className="video__why">{v.why}</p>
                  <div className="video__links">
                    <a className="textlink" href={hackertubeWatch(vid)} {...ext}>
                      HackerTube
                    </a>
                    <a className="textlink" href={youtubeWatch(vid)} {...ext}>
                      YouTube
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="muted small">
          No HackerTube classic for this exact topic. The searches below find focused explainers.
        </p>
      )}
      <div className="searches">
        <a className="btn btn--sm src" href={youtubeSearch(day.yt)} {...ext}>
          <span className="src__mark src__mark--yt" aria-hidden="true">
            ▶
          </span>
          Search YouTube for this topic
        </a>
        <a className="btn btn--sm src" href={hackertubeSearch(day.ht ?? day.title)} {...ext}>
          <span className="src__mark src__mark--ht" aria-hidden="true">
            H
          </span>
          Search HackerTube
        </a>
      </div>
    </div>
  );
}
