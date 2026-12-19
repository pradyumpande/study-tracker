import Link from "next/link";

export default function NotFound() {
  return (
    <div className="thead">
      <h1>There&apos;s no page here</h1>
      <p className="thead__tagline">
        The link may be from an older version of the tracker. Your progress is safe.
      </p>
      <p>
        <Link className="btn btn--primary" href="/">
          Go to the overview
        </Link>
      </p>
    </div>
  );
}
