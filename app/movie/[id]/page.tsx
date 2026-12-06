import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Calendar, Clock, ExternalLink, Globe, Play, ShieldCheck, Star } from "lucide-react";
import { getMovieDetails, pickTrailerKey, tmdbImageUrl } from "@/lib/tmdb";
import { MOVIES, getPlatform, type PlatformId } from "@/data/movies";
import MovieCard from "@/components/MovieCard";
import PosterImage from "@/components/PosterImage";

/** TMDB watch-provider names -> our known platforms. */
const PROVIDER_MAP: Record<string, PlatformId> = {
  Netflix: "netflix",
  "Amazon Prime Video": "prime",
  Hotstar: "jiohotstar",
  JioHotstar: "jiohotstar",
  Hoichoi: "hoichoi",
  Chorki: "chorki",
  "Sony Liv": "sonyliv",
  Zee5: "zee5",
  "Apple TV Plus": "appletv",
  aha: "aha",
  Bongo: "bongobd",
};

export const dynamicParams = true;

export async function generateStaticParams() {
  // TMDB titles render on demand; nothing to pre-build.
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const details = await getMovieDetails(Number(params.id));
  if (!details) return { title: "Title not found — CineOrbit" };
  const year = details.release_date
    ? new Date(details.release_date).getFullYear()
    : "";
  return {
    title: `${details.title}${year ? ` (${year})` : ""} — CineOrbit`,
    description: details.overview,
  };
}

export default async function TmdbTitlePage({
  params,
}: {
  params: { id: string };
}) {
  const details = await getMovieDetails(Number(params.id));
  if (!details) notFound();

  const year = details.release_date
    ? new Date(details.release_date).getFullYear()
    : 0;
  const language = (details.original_language || "en").toUpperCase();
  const genres = details.genres.map((g) => g.name);
  const trailerKey = pickTrailerKey(details);
  const backdrop = tmdbImageUrl(details.backdrop_path, "w780");
  const runtime = details.runtime
    ? `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m`
    : null;

  // Where to watch: first US flatrate provider we know, else TMDB's own
  // watch page for this title, else the TMDB title page.
  const usProviders =
    details["watch/providers"]?.results?.US?.flatrate ?? [];
  const knownProvider = usProviders.find((p) => PROVIDER_MAP[p.provider_name]);
  const watchLink = details["watch/providers"]?.results?.US?.link;
  const platform = knownProvider
    ? getPlatform(PROVIDER_MAP[knownProvider.provider_name])
    : null;
  const watchUrl = platform
    ? platform.url
    : (watchLink ?? `https://www.themoviedb.org/movie/${details.id}`);
  const watchLabel = platform
    ? `Watch on ${platform.name}`
    : "Where to Watch";

  // More Like This: local catalog titles sharing a genre.
  const related = MOVIES.filter((m) =>
    m.genres.some((g) => genres.includes(g)),
  ).slice(0, 4);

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
              <PosterImage
                movie={{
                  slug: `tmdb-${details.id}`,
                  title: details.title,
                  year,
                  language,
                  posterPath: details.poster_path,
                }}
                priority
              />
            </div>
          </div>
          <div className="detail-info fade-up" style={{ animationDelay: "90ms" }}>
            <h1 className="detail-title">{details.title}</h1>
            <div className="detail-meta">
              <span className="star">
                <Star size={15} fill="currentColor" />{" "}
                {details.vote_average.toFixed(1)}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <Calendar size={14} /> {year}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <Globe size={14} /> {language}
              </span>
              {runtime && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                  <Clock size={14} /> {runtime}
                </span>
              )}
              <span>{genres.join(" / ")}</span>
            </div>
            <p className="detail-synopsis">{details.overview}</p>
            <div className="detail-actions">
              <a
                href={watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Play size={17} fill="currentColor" /> {watchLabel}
                <ExternalLink size={15} />
              </a>
            </div>
            <p className="watch-note">
              <ShieldCheck size={15} />
              Official streaming link only — CineOrbit never links to pirated copies.
              {" Details via TMDB."}
            </p>
          </div>
        </div>
      </div>

      <div className="container">
        {trailerKey ? (
          <div className="trailer-box fade-up" style={{ animationDelay: "160ms" }}>
            <div className="section-head">
              <h2 className="section-title">Official Trailer</h2>
            </div>
            <div className="trailer-frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${trailerKey}`}
                title={`${details.title} — Official Trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        ) : (
          <div className="trailer-box fade-up" style={{ animationDelay: "160ms" }}>
            <div className="section-head">
              <h2 className="section-title">Official Trailer</h2>
            </div>
            <p className="detail-synopsis">
              No official trailer listed on TMDB for this title yet.
            </p>
          </div>
        )}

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
