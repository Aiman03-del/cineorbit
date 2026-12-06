import Link from "next/link";
import { Play, Star } from "lucide-react";
import type { TmdbTitle } from "@/lib/tmdb";
import { TMDB_GENRES } from "@/lib/tmdb";
import PosterImage from "./PosterImage";

interface TmdbCardProps {
  title: TmdbTitle;
  index?: number;
  /** Optional corner badge, e.g. "Trending" on the first 10 Latest items. */
  badge?: string | null;
}

/**
 * Card for a live TMDB title (movie or TV). Same look as MovieCard;
 * links to /movie/[id] or /tv/[id] and never claims a streaming home
 * TMDB did not report.
 */
export default function TmdbCard({ title, index = 0, badge }: TmdbCardProps) {
  const delay = Math.min(index, 10) * 60;
  const year = title.date ? new Date(title.date).getFullYear() : 0;
  const genres = title.genre_ids
    .map((id) => TMDB_GENRES[id])
    .filter((g): g is string => Boolean(g))
    .slice(0, 3);
  const language = (title.original_language || "en").toUpperCase();
  const href =
    title.media_type === "tv" ? `/tv/${title.id}` : `/movie/${title.id}`;

  return (
    <Link
      href={href}
      className="movie-card fade-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="poster-wrap">
        <PosterImage
          movie={{
            slug: `tmdb-${title.media_type}-${title.id}`,
            title: title.title,
            year,
            language,
            posterPath: title.poster_path,
          }}
        />
        {badge && <span className="card-badge">{badge}</span>}
        <div className="poster-play">
          <span>
            <Play size={22} fill="currentColor" />
          </span>
        </div>
      </div>
      <div className="card-body">
        <h3 className="card-title">{title.title}</h3>
        <div className="card-meta">
          <span className="star">
            <Star size={13} fill="currentColor" />{" "}
            {title.vote_average > 0 ? title.vote_average.toFixed(1) : "—"}
          </span>
          {year > 0 && <span>{year}</span>}
          <span>&middot;</span>
          <span>{language}</span>
          {title.media_type === "tv" && (
            <>
              <span>&middot;</span>
              <span>TV</span>
            </>
          )}
        </div>
        <div className="card-genres">
          {genres.map((g) => (
            <span key={g} className="genre-tag">
              {g}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
