import Link from "next/link";
import { Star } from "lucide-react";
import PosterImage from "./PosterImage";

/** Minimal shape a ranked row needs — TMDB titles and local catalog
    titles are both mapped to this in the page. */
export interface TopTenItem {
  rank: number;
  href: string;
  title: string;
  year: number;
  rating: number;
  kind: string; // "Movie" | "TV Show" | language, e.g. "Bengali"
  posterPath: string | null;
}

/**
 * "Top 10 This Week" — an editorial ranked list with big serif
 * numerals, two columns on desktop, one on mobile. Distinct from the
 * poster grids everywhere else on the site.
 */
export default function TopTen({ items }: { items: TopTenItem[] }) {
  if (items.length === 0) return null;

  return (
    <ol className="topten-list">
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className="topten-row">
            <span className="topten-no">
              {String(item.rank).padStart(2, "0")}
            </span>
            <span className="topten-thumb">
              <PosterImage
                movie={{
                  slug: `topten-${item.rank}`,
                  title: item.title,
                  year: item.year,
                  language: item.kind,
                  posterPath: item.posterPath,
                }}
                sizes="56px"
              />
            </span>
            <span className="topten-text">
              <span className="topten-title">{item.title}</span>
              <span className="topten-meta">
                {item.year > 0 && <span>{item.year}</span>}
                <span className="star">
                  <Star size={12} fill="currentColor" />{" "}
                  {item.rating > 0 ? item.rating.toFixed(1) : "—"}
                </span>
                <span>{item.kind}</span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
