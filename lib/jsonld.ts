/**
 * schema.org JSON-LD builders for detail pages.
 *
 * Only facts we actually have are emitted — nothing is invented:
 * aggregateRating is included only when a real rating exists, and
 * director/actors only when TMDB credits were returned.
 */

export interface JsonLdMovieInput {
  name: string;
  description: string;
  url: string;
  image?: string | null;
  /** Release year, e.g. 2024. */
  year?: number;
  genres?: string[];
  /** 0-10 rating, e.g. 8.2. */
  rating?: number;
  /** Number of votes behind the rating, when TMDB provides it. */
  ratingCount?: number;
  director?: string | null;
  actors?: string[];
}

export function buildMovieJsonLd(input: JsonLdMovieInput) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Movie",
    name: input.name,
    description: input.description,
    url: input.url,
  };
  if (input.image) data.image = input.image;
  if (input.year) data.datePublished = `${input.year}-01-01`;
  if (input.genres && input.genres.length > 0) data.genre = input.genres;
  if (input.rating && input.rating > 0) {
    const agg: Record<string, unknown> = {
      "@type": "AggregateRating",
      ratingValue: input.rating,
      bestRating: 10,
      worstRating: 0,
    };
    if (input.ratingCount && input.ratingCount > 0)
      agg.ratingCount = input.ratingCount;
    data.aggregateRating = agg;
  }
  if (input.director) {
    data.director = { "@type": "Person", name: input.director };
  }
  if (input.actors && input.actors.length > 0) {
    data.actor = input.actors.map((name) => ({
      "@type": "Person",
      name,
    }));
  }
  return data;
}

export interface JsonLdTvInput {
  name: string;
  description: string;
  url: string;
  image?: string | null;
  /** First air year, e.g. 2024. */
  year?: number;
  genres?: string[];
  rating?: number;
  ratingCount?: number;
  director?: string | null;
  actors?: string[];
  seasons?: number | null;
  episodes?: number | null;
}

export function buildTvJsonLd(input: JsonLdTvInput) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "TVSeries",
    name: input.name,
    description: input.description,
    url: input.url,
  };
  if (input.image) data.image = input.image;
  if (input.year) data.datePublished = `${input.year}-01-01`;
  if (input.genres && input.genres.length > 0) data.genre = input.genres;
  if (input.rating && input.rating > 0) {
    const agg: Record<string, unknown> = {
      "@type": "AggregateRating",
      ratingValue: input.rating,
      bestRating: 10,
      worstRating: 0,
    };
    if (input.ratingCount && input.ratingCount > 0)
      agg.ratingCount = input.ratingCount;
    data.aggregateRating = agg;
  }
  if (input.director) {
    data.director = { "@type": "Person", name: input.director };
  }
  if (input.actors && input.actors.length > 0) {
    data.actor = input.actors.map((name) => ({
      "@type": "Person",
      name,
    }));
  }
  if (input.seasons != null) data.numberOfSeasons = input.seasons;
  if (input.episodes != null) data.numberOfEpisodes = input.episodes;
  return data;
}
