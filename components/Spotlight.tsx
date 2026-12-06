import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

export interface SpotlightItem {
  title: string;
  year: number;
  rating: number;
  overview: string;
  href: string;
  mediaType: "movie" | "tv";
}

/**
 * "Tonight's Pick" — a quote-style spotlight strip. The synopsis is set
 * as a large serif italic pull-quote with a gold left rule, so the page
 * reads like a film journal instead of a template grid.
 */
export default function Spotlight({ item }: { item: SpotlightItem }) {
  return (
    <section
      id="spotlight"
      className="spotlight"
      aria-label="Tonight's pick"
    >
      <div className="container">
        <div className="spotlight-inner">
          <span className="spotlight-label">Tonight&rsquo;s Pick</span>
          <blockquote className="spotlight-quote">
            &ldquo;{item.overview}&rdquo;
          </blockquote>
          <div className="spotlight-foot">
            <span className="spotlight-title">{item.title}</span>
            <span className="spotlight-meta">
              {item.year > 0 && <span>{item.year}</span>}
              <span className="star">
                <Star size={13} fill="currentColor" />{" "}
                {item.rating > 0 ? item.rating.toFixed(1) : "—"}
              </span>
              <span>{item.mediaType === "tv" ? "TV Show" : "Movie"}</span>
            </span>
            <Link href={item.href} className="spotlight-link">
              Watch the trailer <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
