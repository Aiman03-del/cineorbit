import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Calendar, ExternalLink, Globe, Play, ShieldCheck, Star } from "lucide-react";
import {
  MOVIES,
  backdropUrl,
  getMovieBySlug,
  getPlatform,
  getRelated,
  posterUrl,
  type Movie,
} from "@/data/movies";
import { enrichLocalMovie, tmdbImageUrl } from "@/lib/tmdb";
import { buildMovieJsonLd } from "@/lib/jsonld";
import { SITE_URL } from "@/lib/site";
import MovieCard from "@/components/MovieCard";
import PosterImage from "@/components/PosterImage";
import ShareButtons from "@/components/ShareButtons";
import WatchlistButton from "@/components/WatchlistButton";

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
  const poster = posterUrl(movie);
  return {
    title: `${movie.title} (${movie.year}) — Watch Trailer & Where to Stream | CineOrbit`,
    description: `${movie.title} (${movie.year}, ${movie.language}) — ${movie.synopsis} Watch the official trailer and find where to stream it legally on CineOrbit.`,
    alternates: { canonical: `/title/${movie.slug}` },
    openGraph: {
      title: `${movie.title} (${movie.year}) — CineOrbit`,
      description: movie.synopsis,
      type: "video.movie",
      url: `${SITE_URL}/title/${movie.slug}`,
      images: poster ? [{ url: poster, alt: `${movie.title} poster` }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${movie.title} (${movie.year}) — CineOrbit`,
      description: movie.synopsis,
      images: poster ? [poster] : [],
    },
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

  const poster = posterUrl(effective);
  const jsonLd = buildMovieJsonLd({
    name: effective.title,
    description: effective.synopsis,
    url: `${SITE_URL}/title/${effective.slug}`,
    image: poster ?? undefined,
    year: effective.year,
    genres: effective.genres,
    rating: effective.rating,
  });

  return (
    <div className="detail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
              {effective.rating > 0 && (
                <span className="star">
                  <Star size={15} fill="currentColor" />{" "}
                  {effective.rating.toFixed(1)}
                </span>
              )}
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
              <WatchlistButton
                item={{
                  kind: "local",
                  id: effective.slug,
                  title: effective.title,
                  year: effective.year,
                  posterPath: effective.posterPath,
                  rating: effective.rating,
                  language: effective.language,
                }}
              />
            </div>
            <p className="watch-note">
              <ShieldCheck size={15} />
              Official streaming link only — CineOrbit never links to pirated copies.
              {effective.tmdbId ? " Details via TMDB." : ""}
            </p>
            <ShareButtons
              title={`${effective.title} (${effective.year})`}
              url={`${SITE_URL}/title/${effective.slug}`}
              text={`Watch the trailer for ${effective.title} (${effective.year})`}
            />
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
