import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found — CineOrbit",
  description:
    "This page could not be found on CineOrbit. Browse movies, anime and dramas, watch official trailers and find where to stream them legally.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-no">404</span>
          <span className="section-rule" aria-hidden="true" />
          <h1 className="section-title">Page Not Found</h1>
        </div>
        <p className="section-sub">
          The title or page you are looking for is not here — it may have
          moved, or the link might be wrong.
        </p>
        <p style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link href="/" className="btn btn-primary">
            Back to Home
          </Link>
          <Link href="/browse/movies" className="btn btn-ghost">
            Browse Movies
          </Link>
          <Link href="/search" className="btn btn-ghost">
            Search Titles
          </Link>
        </p>
      </div>
    </section>
  );
}
