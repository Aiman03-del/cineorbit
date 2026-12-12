"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, Star, X } from "lucide-react";
import PosterImage from "./PosterImage";
import {
  loadWatchlist,
  removeItem,
  watchlistHref,
  WATCHLIST_EVENT,
  type WatchlistItem,
} from "@/lib/watchlist";

/**
 * The saved-titles grid. Reads localStorage on mount (nothing is
 * rendered server-side — the list lives only in this browser), and
 * re-reads whenever the list changes.
 */
export default function WatchlistGrid() {
  const [items, setItems] = useState<WatchlistItem[] | null>(null);

  useEffect(() => {
    const update = () => setItems(loadWatchlist());
    update();
    window.addEventListener(WATCHLIST_EVENT, update);
    return () => window.removeEventListener(WATCHLIST_EVENT, update);
  }, []);

  // Not hydrated yet — keep the space quiet instead of flashing an
  // empty state for a list that may exist.
  if (items === null) return <div className="movie-grid" aria-busy="true" />;

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <Bookmark size={34} strokeWidth={1.6} />
        <p style={{ fontSize: 17, fontWeight: 700, color: "var(--text)" }}>
          Your watchlist is empty.
        </p>
        <p style={{ marginTop: 6 }}>
          Tap &ldquo;+ Watchlist&rdquo; on any movie or show and it will wait
          for you here.
        </p>
        <p style={{ marginTop: 16 }}>
          <Link href="/browse/movies" className="btn btn-primary">
            Browse movies
          </Link>
        </p>
      </div>
    );
  }

  return (
    <>
      <p className="section-sub" style={{ marginBottom: 18 }}>
        {items.length} {items.length === 1 ? "title" : "titles"} saved in this
        browser.
      </p>
      <div className="movie-grid">
        {items.map((item) => (
          <article key={`${item.kind}-${item.id}`} className="watch-card">
            <Link
              href={watchlistHref(item)}
              className="movie-card"
              aria-label={item.title}
            >
              <div className="poster-wrap">
                <PosterImage
                  movie={{
                    slug: `watch-${item.kind}-${item.id}`,
                    title: item.title,
                    year: item.year,
                    language: item.language,
                    posterPath: item.posterPath,
                  }}
                />
              </div>
              <div className="card-body">
                <h3 className="card-title">{item.title}</h3>
                <div className="card-meta">
                  <span className="star">
                    <Star size={13} fill="currentColor" />{" "}
                    {item.rating > 0 ? item.rating.toFixed(1) : "—"}
                  </span>
                  {item.year > 0 && <span>{item.year}</span>}
                  <span>&middot;</span>
                  <span>{item.language}</span>
                  {item.kind === "tv" && (
                    <>
                      <span>&middot;</span>
                      <span>TV</span>
                    </>
                  )}
                </div>
              </div>
            </Link>
            <button
              type="button"
              className="watch-remove"
              onClick={() => removeItem(item.kind, item.id)}
              aria-label={`Remove ${item.title} from your watchlist`}
            >
              <X size={14} /> Remove
            </button>
          </article>
        ))}
      </div>
    </>
  );
}
