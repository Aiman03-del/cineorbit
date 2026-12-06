import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Calendar, Clock, ExternalLink, Globe, Layers, Play, ShieldCheck, Star } from "lucide-react";
import { getTvDetails, pickTrailerKeyFromVideos, tmdbImageUrl } from "@/lib/tmdb";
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

export function generateStaticParams() {
  // TMDB titles render on demand; nothing to pre-build.
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const details = await getTvDetails(Number(params.id));
  if (!details) return { title: "Title not found — CineOrbit" };
  const year = details.first_air_date
    ? new Date(details.first_air_date).getFullYear()
    : "";
  return {
    title: `${details.name}${year ? ` (${year})` : ""} — CineOrbit`,
    description: details.overview,
  };
}

export default async function TvTitlePage({
  params,
}: {
  params: { id: string };
}) {
  const details = await getTvDetails(Number(params.id));
  if (!details) notFound();

  const year = details.first_air_date
    ? new Date(details.first_air_date).getFullYear()
    : 0;
  const language = (details.original_language || "en").toUpperCase();
  const genres = details.genres.map((g) => g.name);
  const trailerKey = pickTrailerKeyFromVideos(details.videos?.results);
  const backdrop = tmdbImageUrl(details.backdrop_path, "w780");
  const runtime =
    details.episode_run_time?.[0] != null
      ? `${details.episode_run_time[0]} min / episode`
      : null;
  const seasons =
    details.number_of_seasons != null
      ? `${details.number_of_seasons} season${details.number_of_seasons === 1 ? "" : "s"}${
          details.number_of_episodes != null
            ? ` · ${details.number_of_episodes} episodes`
            : ""
        }`
      : null;

  // Where to watch: first flatrate provider we know (US, then IN),
  // else TMDB's own watch page, else the TMDB title page.
  const providers =
    details["watch/providers"]?.results?.US?.flatrate ??
    details["watch/providers"]?.results?.IN?.flatrate ??
    [];
  const knownProvider = providers.find((p) => PROVIDER_MAP[p.provider_name]);
  const watchLink =
    details["watch/providers"]?.results?.US?.link ??
    details["watch/providers"]?.results?.IN?.link;
  const platform = knownProvider
    ? getPlatform(PROVIDER_MAP[knownProvider.provider_name])
    : null;
  const watchUrl = platform
    ? platform.url
    : (watchLink ?? `https://www.themoviedb.org/tv/${details.id}`);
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
                  slug: `tmdb-tv-${details.id}`,
                  title: details.name,
                  year,
                  language,
                  posterPath: details.poster_path,
                }}
                priority
              />
            </div>
          </div>
          <div className="detail-info fade-up" style={{ animationDelay: "90ms" }}>
            <h1 className="detail-title">{details.name}</h1>
            <div className="detail-meta">
              <span className="star">
                <Star size={15} fill="currentColor" />{" "}
                {details.vote_average > 0
                  ? details.vote_average.toFixed(1)
                  : "—"}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <Calendar size={14} /> {year || "—"}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <Globe size={14} /> {language}
              </span>
              {seasons && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                  <Layers size={14} /> {seasons}
                </span>
              )}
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
                title={`${details.name} — Official Trailer`}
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
