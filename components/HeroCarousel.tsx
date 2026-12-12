"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Play, Star } from "lucide-react";

export interface HeroItem {
  id: number;
  mediaType: "movie" | "tv";
  title: string;
  year: number;
  rating: number;
  overview: string;
  backdrop: string | null;
  href: string;
  /** e.g. "Recently Added" when released in the last 90 days. */
  badge: string | null;
}

/**
 * Editorial hero — "The Screening Room".
 *
 * One big featured title (serif display type, backdrop, synopsis, CTAs)
 * beside a side stack of the next three picks, instead of a plain
 * 3-across carousel band. Prev/next arrows + a "01 / 12" counter rotate
 * the feature; auto-advances every 6s, pauses on hover. Pure CSS widths,
 * so it can never push the page wider than the viewport.
 */
export default function HeroCarousel({ items }: { items: HeroItem[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeIndex = items.length > 0 ? index % items.length : 0;

  useEffect(() => {
    if (paused || items.length <= 1) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 6000);
    return () => clearInterval(t);
  }, [paused, items.length]);

  if (items.length === 0) return null;

  const featured = items[safeIndex];
  // The next three distinct titles after the feature (never the feature
  // itself, never a duplicate — safe even with a short list).
  const side = items
    .map((item, i) => ({ item, i }))
    .filter(({ i }) => i !== safeIndex)
    .slice(0, 3);
  const go = (next: number) =>
    setIndex(((next % items.length) + items.length) % items.length);

  return (
    <section
      className="ed-hero"
      aria-label="Tonight's feature"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="ed-hero-head">
          <div>
            <span className="ed-kicker">The Screening Room</span>
            <h1 className="display-title">Tonight&rsquo;s Feature</h1>
          </div>
          <div className="ed-hero-controls">
            <span className="ed-counter" aria-live="polite">
              {String(safeIndex + 1).padStart(2, "0")}
              <span className="ed-counter-sep"> / </span>
              {String(items.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="carousel-btn"
              onClick={() => go(safeIndex - 1)}
              aria-label="Previous feature"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="carousel-btn"
              onClick={() => go(safeIndex + 1)}
              aria-label="Next feature"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="ed-hero-grid">
          <Link href={featured.href} className="ed-feature">
            {featured.backdrop ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={featured.backdrop}
                alt={`${featured.title} backdrop`}
                className="ed-feature-img"
                loading="eager"
              />
            ) : (
              <div className="ed-feature-img ed-feature-empty" aria-hidden />
            )}
            <div className="ed-feature-overlay">
              {featured.badge && (
                <span className="slide-badge">{featured.badge}</span>
              )}
              <h3 className="ed-feature-title">{featured.title}</h3>
              <div className="ed-feature-meta">
                <span className="star">
                  <Star size={14} fill="currentColor" />{" "}
                  {featured.rating > 0 ? featured.rating.toFixed(1) : "—"}
                </span>
                {featured.year > 0 && <span>{featured.year}</span>}
                <span>
                  {featured.mediaType === "tv" ? "TV Show" : "Movie"}
                </span>
              </div>
              <p className="ed-feature-overview">{featured.overview}</p>
              <span className="ed-feature-actions">
                <span className="btn btn-primary">
                  <Play size={15} fill="currentColor" /> Watch Trailer
                </span>
                <span className="ed-feature-details">
                  Details <ArrowRight size={14} />
                </span>
              </span>
            </div>
          </Link>

          <aside className="ed-side" aria-label="Also tonight">
            <h3 className="ed-side-head">Also tonight</h3>
            <ol className="ed-side-list">
              {side.map(({ item, i }, n) => (
                <li key={`${item.mediaType}-${item.id}`}>
                  <button
                    type="button"
                    className="ed-side-row"
                    onClick={() => go(i)}
                    aria-label={`Feature ${item.title}`}
                  >
                    <span className="ed-side-no">
                      {String(n + 1).padStart(2, "0")}
                    </span>
                    <span className="mini-thumb">
                      {item.backdrop ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.backdrop} alt="" loading="lazy" />
                      ) : (
                        <span className="mini-thumb-empty" aria-hidden />
                      )}
                    </span>
                    <span className="ed-side-text">
                      <span className="ed-side-title">{item.title}</span>
                      <span className="ed-side-meta">
                        {item.year > 0 && <span>{item.year}</span>}
                        <span className="star">
                          <Star size={12} fill="currentColor" />{" "}
                          {item.rating > 0 ? item.rating.toFixed(1) : "—"}
                        </span>
                        <span>
                          {item.mediaType === "tv" ? "TV" : "Film"}
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
