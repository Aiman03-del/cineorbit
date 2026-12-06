import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Calendar, ExternalLink, Globe, Play, ShieldCheck, Star } from "lucide-react";
import {
  MOVIES,
  backdropUrl,
  getMovieBySlug,
  getPlatform,
  getRelated,
  type Movie,
} from "@/data/movies";
import { enrichLocalMovie, tmdbImageUrl } from "@/lib/tmdb";
import MovieCard from "@/components/MovieCard";
import PosterImage from "@/components/PosterImage";

export function generateStaticParams() {
  return MOVIES.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const movie = getMovieBySlug(params.slug);
  if (!movie) return { title: "Title not found — CineOrbit" };
  return {
    title: `${movie.title} (${movie.year}) — CineOrbit`,
    description: movie.synopsis,
  };
}

export default async function TitlePage({
  params,
}: {
  params: { slug: string };
}) {
  const movie = getMovieBySlug(params.slug);
  if (!movie) notFound();

  // Live TMDB enrichment (rating, poster, backdrop, trailer) — verified
  // against TMDB by title + year. Null when TMDB is unavailable, in
  // which case the curated local data below is used unchanged.
  const enrichment = await enrichLocalMovie(movie);
  const effective: Movie = {
    ...movie,
    rating: enrichment?.rating ?? movie.rating,
    posterPath: enrichment?.posterPath ?? movie.posterPath,
    trailerId: enrichment?.trailerId ?? movie.trailerId,
    tmdbId: enrichment?.tmdbId ?? movie.tmdbId,
  };
  const backdrop =
    (enrichment?.backdropPath
      ? tmdbImageUrl(enrichment.backdropPath, "w780")
      : null) ?? backdropUrl(movie);

  const platform = getPlatform(movie.platform);
  const related = getRelated(movie, 4);

  return (
    <div className="detail">
      <div className="detail-hero">
        {backdrop && (
          <div
            className="detail-backdrop fade-in"
            style={{ backgroundImage: `url(${backdrop})` }}
          />
        )}
        <div className="container detail-inner">
          <div className="detail-poster fade-up">
            <div className="poster-wrap">
              <PosterImage movie={effective} priority />
            </div>
          </div>
          <div className="detail-info fade-up" style={{ animationDelay: "90ms" }}>
            <h1 className="detail-title">{effective.title}</h1>
            <div className="detail-meta">
              <span className="star">
                <Star size={15} fill="currentColor" />{" "}
                {effective.rating.toFixed(1)}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <Calendar size={14} /> {effective.year}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <Globe size={14} /> {effective.language}
              </span>
              <span>{effective.genres.join(" / ")}</span>
            </div>
            <p className="detail-synopsis">{effective.synopsis}</p>
            <div className="detail-actions">
              <a
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Play size={17} fill="currentColor" /> Watch on {platform.name}
                <ExternalLink size={15} />
              </a>
            </div>
            <p className="watch-note">
              <ShieldCheck size={15} />
              Official streaming link only — CineOrbit never links to pirated copies.
              {effective.tmdbId ? " Details via TMDB." : ""}
            </p>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="trailer-box fade-up" style={{ animationDelay: "160ms" }}>
          <div className="section-head">
            <h2 className="section-title">Official Trailer</h2>
          </div>
          <div className="trailer-frame">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${effective.trailerId}`}
              title={`${effective.title} — Official Trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>

        {related.length > 0 && (
          <section className="section">
            <div className="section-head">
              <h2 className="section-title">More Like This</h2>
            </div>
            <div className="movie-grid">
              {related.map((m, i) => (
                <MovieCard key={m.slug} movie={m} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
