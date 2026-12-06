"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play, Star } from "lucide-react";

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
 * Rotating hero carousel: 3 titles visible on desktop, 1 on mobile.
 * Prev/next arrows + dots, auto-advances every 6s (pauses on hover),
 * wraps around at the ends. Pure CSS widths + a transform track, so it
 * can never push the page wider than the viewport.
 */
export default function HeroCarousel({ items }: { items: HeroItem[] }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const update = () => setVisible(mq.matches ? 3 : 1);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const maxIndex = Math.max(0, items.length - visible);
  const safeIndex = Math.min(index, maxIndex);

  useEffect(() => {
    if (paused || items.length <= visible) return;
    const t = setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, 6000);
    return () => clearInterval(t);
  }, [paused, items.length, visible, maxIndex]);

  if (items.length === 0) return null;

  const go = (next: number) =>
    setIndex(next < 0 ? maxIndex : next > maxIndex ? 0 : next);

  return (
    <section
      className="hero-carousel"
      aria-label="Trending titles"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container carousel-head">
        <h2 className="section-title">Trending Now</h2>
        <span className="section-sub">Most loved this week &middot; Live from TMDB</span>
      </div>
      <div className="container">
        <div className="carousel-viewport">
          <div
            className="carousel-track"
            style={{
              transform: `translateX(-${safeIndex * (100 / visible)}%)`,
            }}
          >
            {items.map((item) => (
              <article key={`${item.mediaType}-${item.id}`} className="carousel-slide">
                <Link href={item.href} className="hero-slide-card">
                  {item.backdrop ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.backdrop}
                      alt=""
                      className="hero-slide-img"
                      loading="lazy"
                    />
                  ) : (
                    <div className="hero-slide-img hero-slide-empty" aria-hidden />
                  )}
                  <div className="hero-slide-overlay">
                    {item.badge && (
                      <span className="slide-badge">{item.badge}</span>
                    )}
                    <h3 className="hero-slide-title">{item.title}</h3>
                    <div className="hero-slide-meta">
                      <span className="star">
                        <Star size={13} fill="currentColor" />{" "}
                        {item.rating > 0 ? item.rating.toFixed(1) : "—"}
                      </span>
                      {item.year > 0 && <span>{item.year}</span>}
                      <span>{item.mediaType === "tv" ? "TV Show" : "Movie"}</span>
                    </div>
                    <p className="hero-slide-overview">{item.overview}</p>
                    <span className="hero-slide-cta">
                      <Play size={14} fill="currentColor" /> Watch Trailer
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
        <div className="carousel-controls">
          <button
            type="button"
            className="carousel-btn"
            onClick={() => go(safeIndex - 1)}
            aria-label="Previous titles"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="carousel-dots" role="tablist" aria-label="Carousel pages">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === safeIndex}
                aria-label={`Go to page ${i + 1}`}
                className={`carousel-dot ${i === safeIndex ? "active" : ""}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className="carousel-btn"
            onClick={() => go(safeIndex + 1)}
            aria-label="Next titles"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
