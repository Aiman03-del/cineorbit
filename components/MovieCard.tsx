import Link from "next/link";
import { Play, Star } from "lucide-react";
import type { Movie } from "@/data/movies";
import { getPlatform } from "@/data/movies";
import PosterImage from "./PosterImage";

interface MovieCardProps {
  movie: Movie;
  index?: number;
}

export default function MovieCard({ movie, index = 0 }: MovieCardProps) {
  const platform = getPlatform(movie.platform);
  const delay = Math.min(index, 10) * 60;

  return (
    <Link
      href={`/title/${movie.slug}`}
      className="movie-card fade-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="poster-wrap">
        <PosterImage movie={movie} />
        <div className="poster-play">
          <span>
            <Play size={22} fill="currentColor" />
          </span>
        </div>
      </div>
      <div className="card-body">
        <h3 className="card-title">{movie.title}</h3>
        <div className="card-meta">
          <span className="star">
            <Star size={13} fill="currentColor" /> {movie.rating.toFixed(1)}
          </span>
          <span>{movie.year}</span>
          <span>&middot;</span>
          <span>{movie.language}</span>
        </div>
        <div className="card-genres">
          {movie.genres.map((g) => (
            <span key={g} className="genre-tag">
              {g}
            </span>
          ))}
        </div>
        <div style={{ marginTop: 9 }}>
          <span className="platform-badge">
            <i style={{ background: platform.color }} />
            {platform.name}
          </span>
        </div>
      </div>
    </Link>
  );
}
