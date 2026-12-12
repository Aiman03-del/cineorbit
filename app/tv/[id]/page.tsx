import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Calendar, Clock, ExternalLink, Globe, Layers, Play, ShieldCheck, Star } from "lucide-react";
import { getTvDetails, pickTrailerKeyFromVideos, tmdbImageUrl } from "@/lib/tmdb";
import { buildTvJsonLd } from "@/lib/jsonld";
import { SITE_URL } from "@/lib/site";
import { MOVIES, getPlatform, type PlatformId } from "@/data/movies";
import MovieCard from "@/components/MovieCard";
import PosterImage from "@/components/PosterImage";
import ShareButtons from "@/components/ShareButtons";
import WatchlistButton from "@/components/WatchlistButton";
import CastStrip from "@/components/CastStrip";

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
  const poster = tmdbImageUrl(details.poster_path, "w500");
  const genreNames = details.genres.map((g) => g.name).join(", ");
  return {
    title: `${details.name}${year ? ` (${year})` : ""} — Watch Trailer & Where to Stream | CineOrbit`,
    description: details.overview
      ? `${details.name}${year ? ` (${year})` : ""}${genreNames ? ` — ${genreNames}` : ""}. ${details.overview} Watch the official trailer and find where to stream it legally on CineOrbit.`
      : `${details.name} — watch the official trailer and find where to stream it legally on CineOrbit.`,
    alternates: { canonical: `/tv/${details.id}` },
    openGraph: {
      title: `${details.name}${year ? ` (${year})` : ""} — CineOrbit`,
      description: details.overview,
      type: "video.tv_show",
      url: `${SITE_URL}/tv/${details.id}`,
      images: poster ? [{ url: poster, alt: `${details.name} poster` }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${details.name}${year ? ` (${year})` : ""} — CineOrbit`,
      description: details.overview,
      images: poster ? [poster] : [],
    },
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

  const director =
    details.credits?.crew?.find((c) => c.job === "Director")?.name ?? null;
  const actors = (details.credits?.cast ?? [])
    .slice(0, 5)
    .map((c) => c.name);
  const jsonLd = buildTvJsonLd({
    name: details.name,
    description: details.overview,
    url: `${SITE_URL}/tv/${details.id}`,
    image: tmdbImageUrl(details.poster_path, "w500"),
    year: year || undefined,
    genres,
    rating: details.vote_average,
    ratingCount: details.vote_count,
    director,
    actors,
    seasons: details.number_of_seasons,
    episodes: details.number_of_episodes,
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
              {details.vote_average > 0 && (
                <span className="star">
                  <Star size={15} fill="currentColor" />{" "}
                  {details.vote_average.toFixed(1)}
                </span>
              )}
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
              <WatchlistButton
                item={{
                  kind: "tv",
                  id: String(details.id),
                  title: details.name,
                  year,
                  posterPath: details.poster_path,
                  rating: details.vote_average,
                  language,
                }}
              />
            </div>
            <p className="watch-note">
              <ShieldCheck size={15} />
              Official streaming link only — CineOrbit never links to pirated copies.
              {" Details via TMDB."}
            </p>
            <ShareButtons
              title={`${details.name}${year ? ` (${year})` : ""}`}
              url={`${SITE_URL}/tv/${details.id}`}
              text={`Watch the trailer for ${details.name}${year ? ` (${year})` : ""}`}
            />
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

        <CastStrip
          cast={details.credits?.cast ?? []}
          crew={details.credits?.crew ?? []}
        />
      </div>
    </div>
  );
}
