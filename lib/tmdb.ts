/**
 * Server-only TMDB client (API v3).
 *
 * The API key comes from process.env.TMDB_API_KEY and is ONLY ever used
 * here, in Server Components / route handlers. It is never sent to the
 * client, never logged, and never written to any file.
 *
 * Every request fails soft: on a missing key, a network error, a timeout
 * or a non-200 response the function returns null / an empty list, and
 * callers fall back to the local catalog in data/movies.ts.
 */

const TMDB_API_BASE = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

export function hasTmdbKey(): boolean {
  return Boolean(process.env.TMDB_API_KEY);
}

export interface TmdbMovie {
  id: number;
  title: string;
  original_title: string;
  release_date: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  vote_count?: number;
  overview: string;
  genre_ids: number[];
  original_language: string;
  popularity?: number;
}

/** A TV title from TMDB list endpoints (same shape, different fields). */
export interface TmdbTv {
  id: number;
  name: string;
  original_name: string;
  first_air_date: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  overview: string;
  genre_ids: number[];
  original_language: string;
  popularity?: number;
}

/**
 * One catalog item, movie or TV, in a single shape the UI can render
 * without caring which endpoint it came from.
 */
export interface TmdbTitle {
  id: number;
  media_type: "movie" | "tv";
  title: string;
  date: string; // release_date or first_air_date ("" when unknown)
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  overview: string;
  genre_ids: number[];
  original_language: string;
  popularity: number;
}

export function toTitle(
  m: TmdbMovie,
  media_type: "movie" | "tv" = "movie",
): TmdbTitle {
  return {
    id: m.id,
    media_type,
    title: m.title,
    date: m.release_date ?? "",
    poster_path: m.poster_path,
    backdrop_path: m.backdrop_path,
    vote_average: m.vote_average,
    overview: m.overview,
    genre_ids: m.genre_ids ?? [],
    original_language: m.original_language,
    popularity: m.popularity ?? 0,
  };
}

export function tvToTitle(t: TmdbTv): TmdbTitle {
  return {
    id: t.id,
    media_type: "tv",
    title: t.name,
    date: t.first_air_date ?? "",
    poster_path: t.poster_path,
    backdrop_path: t.backdrop_path,
    vote_average: t.vote_average,
    overview: t.overview,
    genre_ids: t.genre_ids ?? [],
    original_language: t.original_language,
    popularity: t.popularity ?? 0,
  };
}

export interface TmdbPaged<T> {
  results: T[];
  page: number;
  total_pages: number;
  total_results: number;
}

export interface TmdbVideo {
  id: string;
  key: string;
  site: string;
  type: string;
  official: boolean;
  name: string;
}

export interface TmdbProvider {
  provider_id: number;
  provider_name: string;
  logo_path?: string | null;
}

export interface TmdbCastMember {
  id: number;
  name: string;
  character?: string;
  profile_path: string | null;
  order?: number;
}

export interface TmdbCrewMember {
  id: number;
  name: string;
  job: string;
  profile_path?: string | null;
}

export interface TmdbCredits {
  cast?: TmdbCastMember[];
  crew?: TmdbCrewMember[];
}

export interface TmdbMovieDetails extends TmdbMovie {
  genres: { id: number; name: string }[];
  runtime: number | null;
  videos?: { results: TmdbVideo[] };
  credits?: TmdbCredits;
  "watch/providers"?: {
    results?: Record<
      string,
      { link?: string; flatrate?: TmdbProvider[] }
    >;
  };
}

export interface TmdbTvDetails {
  id: number;
  name: string;
  original_name: string;
  first_air_date: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  vote_count?: number;
  overview: string;
  original_language: string;
  genres: { id: number; name: string }[];
  number_of_seasons: number | null;
  number_of_episodes: number | null;
  episode_run_time: number[];
  videos?: { results: TmdbVideo[] };
  credits?: TmdbCredits;
  "watch/providers"?: {
    results?: Record<
      string,
      { link?: string; flatrate?: TmdbProvider[] }
    >;
  };
}

/** TMDB genre ids -> names (movie + TV lists share most ids). */
export const TMDB_GENRES: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
  10759: "Action & Adventure",
  10762: "Kids",
  10763: "News",
  10764: "Reality",
  10765: "Sci-Fi & Fantasy",
  10767: "Talk",
  10768: "War & Politics",
};

async function tmdbFetch<T>(
  path: string,
  params: Record<string, string> = {},
): Promise<T | null> {
  const key = process.env.TMDB_API_KEY;
  if (!key) return null;

  const url = new URL(`${TMDB_API_BASE}${path}`);
  url.searchParams.set("api_key", key);
  url.searchParams.set("language", "en-US");
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url.toString(), {
      signal: controller.signal,
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

/** This week's trending movies, top 10. Empty list when TMDB is unavailable. */
export async function getTrendingMovies(): Promise<TmdbMovie[]> {
  const data = await tmdbFetch<{ results: TmdbMovie[] }>(
    "/trending/movie/week",
  );
  return data?.results?.slice(0, 10) ?? [];
}

/**
 * This week's trending movies AND TV, top 12 — feeds the home hero
 * carousel. Empty list when TMDB is unavailable.
 */
export async function getTrendingAll(): Promise<TmdbTitle[]> {
  const data = await tmdbFetch<{
    results: (TmdbMovie & TmdbTv & { media_type: "movie" | "tv" })[];
  }>("/trending/all/week");
  if (!data?.results) return [];
  return data.results
    .filter((r) => r.media_type === "movie" || r.media_type === "tv")
    .slice(0, 12)
    .map((r) =>
      r.media_type === "tv"
        ? tvToTitle(r as unknown as TmdbTv)
        : toTitle(r as TmdbMovie, "movie"),
    );
}

/** Movies in cinemas now — the "Latest" grid, 20 per TMDB page. */
export async function getNowPlaying(
  page = 1,
): Promise<TmdbPaged<TmdbTitle>> {
  const data = await tmdbFetch<TmdbPaged<TmdbMovie>>("/movie/now_playing", {
    page: String(page),
  });
  if (!data) return { results: [], page, total_pages: 0, total_results: 0 };
  return {
    ...data,
    results: data.results.map((m) => toTitle(m, "movie")),
  };
}

/** TV shows airing today — the "New" page. Empty list when TMDB is down. */
export async function getAiringTodayTv(
  page = 1,
): Promise<TmdbPaged<TmdbTitle>> {
  const data = await tmdbFetch<TmdbPaged<TmdbTv>>("/tv/airing_today", {
    page: String(page),
  });
  if (!data) return { results: [], page, total_pages: 0, total_results: 0 };
  return { ...data, results: data.results.map(tvToTitle) };
}

/** Popular movies, 20 per TMDB page. */
export async function getPopularMovies(
  page = 1,
): Promise<TmdbPaged<TmdbTitle>> {
  const data = await tmdbFetch<TmdbPaged<TmdbMovie>>("/movie/popular", {
    page: String(page),
  });
  if (!data) return { results: [], page, total_pages: 0, total_results: 0 };
  return {
    ...data,
    results: data.results.map((m) => toTitle(m, "movie")),
  };
}

/** Popular TV shows, 20 per TMDB page. */
export async function getPopularTv(
  page = 1,
): Promise<TmdbPaged<TmdbTitle>> {
  const data = await tmdbFetch<TmdbPaged<TmdbTv>>("/tv/popular", {
    page: String(page),
  });
  if (!data) return { results: [], page, total_pages: 0, total_results: 0 };
  return {
    ...data,
    results: data.results.map(tvToTitle),
  };
}

async function discoverMovies(
  params: Record<string, string>,
): Promise<TmdbPaged<TmdbTitle>> {
  const data = await tmdbFetch<TmdbPaged<TmdbMovie>>("/discover/movie", {
    sort_by: "popularity.desc",
    ...params,
  });
  if (!data) return { results: [], page: 1, total_pages: 0, total_results: 0 };
  return {
    ...data,
    results: data.results.map((m) => toTitle(m, "movie")),
  };
}

async function discoverTv(
  params: Record<string, string>,
): Promise<TmdbPaged<TmdbTitle>> {
  const data = await tmdbFetch<TmdbPaged<TmdbTv>>("/discover/tv", {
    sort_by: "popularity.desc",
    ...params,
  });
  if (!data) return { results: [], page: 1, total_pages: 0, total_results: 0 };
  return { ...data, results: data.results.map(tvToTitle) };
}

/** Merge two paged lists by popularity, de-duplicated, capped at 20. */
function mergePaged(
  a: TmdbPaged<TmdbTitle>,
  b: TmdbPaged<TmdbTitle>,
): TmdbPaged<TmdbTitle> {
  const seen = new Set<string>();
  const merged = [...a.results, ...b.results]
    .filter((t) => {
      const k = `${t.media_type}:${t.id}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .sort((x, y) => y.popularity - x.popularity)
    .slice(0, 20);
  return {
    results: merged,
    page: a.page,
    total_pages: Math.max(a.total_pages, b.total_pages),
    total_results: a.total_results + b.total_results,
  };
}

export type CatalogKind = "latest" | "movies" | "tv" | "anime" | "drama";

export interface CatalogPage {
  items: TmdbTitle[];
  totalPages: number;
  /** false when TMDB returned nothing (callers fall back to local data). */
  fromTmdb: boolean;
}

/**
 * One catalog page for a browse tab. Maps to TMDB:
 * - latest: GET /movie/now_playing
 * - movies: GET /discover/movie (popularity)
 * - tv:     GET /discover/tv (popularity)
 * - anime:  GET /discover/movie + /discover/tv, genre 16 (Animation),
 *           Japanese/Korean origin, merged by popularity
 * - drama:  GET /discover/movie + /discover/tv, genre 18 (Drama), merged
 */
export async function getCatalogPage(
  kind: CatalogKind,
  page = 1,
): Promise<CatalogPage> {
  if (kind === "latest") {
    const r = await getNowPlaying(page);
    return {
      items: r.results,
      totalPages: r.total_pages,
      fromTmdb: r.results.length > 0,
    };
  }
  if (kind === "movies") {
    const r = await discoverMovies({ page: String(page) });
    return {
      items: r.results,
      totalPages: r.total_pages,
      fromTmdb: r.results.length > 0,
    };
  }
  if (kind === "tv") {
    const r = await discoverTv({ page: String(page) });
    return {
      items: r.results,
      totalPages: r.total_pages,
      fromTmdb: r.results.length > 0,
    };
  }
  if (kind === "anime") {
    const [mj, mk, tj, tk] = await Promise.all([
      discoverMovies({
        page: String(page),
        with_genres: "16",
        with_original_language: "ja",
      }),
      discoverMovies({
        page: String(page),
        with_genres: "16",
        with_original_language: "ko",
      }),
      discoverTv({
        page: String(page),
        with_genres: "16",
        with_original_language: "ja",
      }),
      discoverTv({
        page: String(page),
        with_genres: "16",
        with_original_language: "ko",
      }),
    ]);
    const merged = mergePaged(mergePaged(mj, mk), mergePaged(tj, tk));
    return {
      items: merged.results,
      totalPages: merged.total_pages,
      fromTmdb: merged.results.length > 0,
    };
  }
  // drama
  const [dm, dt] = await Promise.all([
    discoverMovies({ page: String(page), with_genres: "18" }),
    discoverTv({ page: String(page), with_genres: "18" }),
  ]);
  const merged = mergePaged(dm, dt);
  return {
    items: merged.results,
    totalPages: merged.total_pages,
    fromTmdb: merged.results.length > 0,
  };
}

/** Multi search across TMDB movies + TV. 20 results per page. */
export async function searchTmdb(
  query: string,
  page = 1,
): Promise<TmdbPaged<TmdbTitle>> {
  const data = await tmdbFetch<
    TmdbPaged<TmdbMovie & TmdbTv & { media_type: string }>
  >("/search/multi", { query, page: String(page) });
  if (!data)
    return { results: [], page, total_pages: 0, total_results: 0 };
  const items = data.results
    .filter((r) => r.media_type === "movie" || r.media_type === "tv")
    .map((r) =>
      r.media_type === "tv"
        ? tvToTitle(r as unknown as TmdbTv)
        : toTitle(r as unknown as TmdbMovie, "movie"),
    );
  return { ...data, results: items };
}

function normalizeTitle(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/**
 * Resolve a local catalog title to a TMDB id by searching TMDB by title
 * + year. Only an exact normalized-title AND year match counts — ids are
 * never guessed. Returns null when there is no verified match.
 */
export async function findMovieId(
  title: string,
  year: number,
): Promise<number | null> {
  const data = await tmdbFetch<{ results: TmdbMovie[] }>("/search/movie", {
    query: title,
    year: String(year),
  });
  if (!data?.results) return null;
  const want = normalizeTitle(title);
  const match = data.results.find(
    (m) =>
      normalizeTitle(m.title) === want &&
      m.release_date &&
      new Date(m.release_date).getFullYear() === year,
  );
  return match ? match.id : null;
}

/** Full TMDB details for a movie, including videos and watch providers. */
export async function getMovieDetails(
  id: number,
): Promise<TmdbMovieDetails | null> {
  if (!Number.isFinite(id)) return null;
  return tmdbFetch<TmdbMovieDetails>(`/movie/${id}`, {
    append_to_response: "videos,watch/providers,credits",
  });
}

/** Full TMDB details for a TV show, including videos and providers. */
export async function getTvDetails(
  id: number,
): Promise<TmdbTvDetails | null> {
  if (!Number.isFinite(id)) return null;
  return tmdbFetch<TmdbTvDetails>(`/tv/${id}`, {
    append_to_response: "videos,watch/providers,credits",
  });
}

/** Best YouTube trailer key from a videos list, or null. */
export function pickTrailerKeyFromVideos(
  videos: TmdbVideo[] | undefined,
): string | null {
  const list = videos ?? [];
  const trailer =
    list.find(
      (v) => v.site === "YouTube" && v.type === "Trailer" && v.official,
    ) ||
    list.find((v) => v.site === "YouTube" && v.type === "Trailer") ||
    list.find((v) => v.site === "YouTube" && v.type === "Teaser");
  return trailer?.key ?? null;
}

/** Best YouTube trailer key from a movie details response, or null. */
export function pickTrailerKey(details: TmdbMovieDetails): string | null {
  return pickTrailerKeyFromVideos(details.videos?.results);
}

export interface LocalEnrichment {
  tmdbId: number;
  rating: number;
  posterPath: string | null;
  backdropPath: string | null;
  /** TMDB YouTube trailer key, or null when TMDB has no trailer. */
  trailerId: string | null;
}

/**
 * Enrich a local catalog title with live TMDB data (rating, poster,
 * backdrop, trailer). Returns null when the title cannot be verified
 * on TMDB or TMDB is unreachable — callers keep the local data.
 */
export async function enrichLocalMovie(movie: {
  title: string;
  year: number;
}): Promise<LocalEnrichment | null> {
  const id = await findMovieId(movie.title, movie.year);
  if (!id) return null;
  const details = await getMovieDetails(id);
  if (!details) return null;
  return {
    tmdbId: id,
    rating: details.vote_average,
    posterPath: details.poster_path,
    backdropPath: details.backdrop_path,
    trailerId: pickTrailerKey(details),
  };
}

export function tmdbImageUrl(
  path: string | null,
  size: "w185" | "w500" | "w780" | "original" = "w500",
): string | null {
  return path ? `${TMDB_IMAGE_BASE}/${size}${path}` : null;
}

/* ---------------- People ---------------- */

export interface TmdbPerson {
  id: number;
  name: string;
  biography: string;
  birthday: string | null;
  place_of_birth: string | null;
  profile_path: string | null;
  known_for_department: string;
  popularity: number;
}

export interface TmdbPersonCredit {
  id: number;
  media_type: "movie" | "tv";
  title?: string;
  name?: string;
  poster_path: string | null;
  backdrop_path?: string | null;
  vote_average: number;
  overview?: string;
  genre_ids?: number[];
  original_language?: string;
  popularity?: number;
  release_date?: string;
  first_air_date?: string;
  character?: string;
  job?: string;
}

export interface TmdbPersonDetails {
  person: TmdbPerson;
  /** Top combined credits as catalog titles, most popular first. */
  titles: TmdbTitle[];
}

/**
 * A person plus their best-known work, via GET /person/{id} with
 * combined_credits. Only facts TMDB returns are used — nothing is
 * invented. Null when TMDB is unreachable or the id is unknown.
 */
export async function getPersonDetails(
  id: number,
): Promise<TmdbPersonDetails | null> {
  if (!Number.isFinite(id)) return null;
  const data = await tmdbFetch<
    TmdbPerson & {
      combined_credits?: {
        cast?: TmdbPersonCredit[];
        crew?: TmdbPersonCredit[];
      };
    }
  >(`/person/${id}`, { append_to_response: "combined_credits" });
  if (!data) return null;

  const seen = new Set<string>();
  const credits = [
    ...(data.combined_credits?.cast ?? []),
    ...(data.combined_credits?.crew ?? []),
  ]
    .filter((c) => {
      if (c.media_type !== "movie" && c.media_type !== "tv") return false;
      const k = `${c.media_type}:${c.id}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
    .slice(0, 12);

  const titles: TmdbTitle[] = credits.map((c) => ({
    id: c.id,
    media_type: c.media_type,
    title: c.media_type === "tv" ? (c.name ?? "") : (c.title ?? ""),
    date: c.media_type === "tv" ? (c.first_air_date ?? "") : (c.release_date ?? ""),
    poster_path: c.poster_path,
    backdrop_path: c.backdrop_path ?? null,
    vote_average: c.vote_average,
    overview: c.overview ?? "",
    genre_ids: c.genre_ids ?? [],
    original_language: c.original_language ?? "en",
    popularity: c.popularity ?? 0,
  }));

  const { combined_credits: _cc, ...person } = data;
  return { person, titles };
}

/* ---------------- Watch providers ---------------- */

export interface TmdbProviderEntry extends TmdbProvider {
  logo_path: string | null;
}

/** GET /watch/providers/{movie|tv} — the full provider list for a region. */
export async function getWatchProviders(
  mediaType: "movie" | "tv",
  region = "IN",
): Promise<TmdbProviderEntry[]> {
  const data = await tmdbFetch<{ results: TmdbProviderEntry[] }>(
    `/watch/providers/${mediaType}`,
    { watch_region: region },
  );
  return data?.results ?? [];
}

function normName(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/**
 * TMDB provider-name aliases for each CineOrbit platform. Matching is
 * done live against GET /watch/providers/{movie|tv}, so a rename on
 * TMDB's side does not silently break the filter.
 */
export const PROVIDER_ALIASES: Record<string, string[]> = {
  netflix: ["Netflix"],
  prime: ["Amazon Prime Video"],
  jiohotstar: ["JioHotstar", "Hotstar", "JioCinema"],
  hoichoi: ["Hoichoi"],
  chorki: [],
  bongobd: ["Bongo"],
  sonyliv: ["Sony Liv"],
  zee5: ["ZEE5"],
  appletv: ["Apple TV Plus"],
  aha: ["aha"],
  addatimes: ["Addatimes"],
  deepto: ["Deepto"],
  mxplayer: ["MX Player"],
};

/**
 * Well-known TMDB provider ids, used ONLY as a fallback when the live
 * provider list cannot be fetched. The live list above is preferred.
 * (Netflix 8, Prime Video 9, Apple TV+ 2, Hotstar 122, Hoichoi 315,
 *  Sony Liv 237, ZEE5 232.)
 */
const PROVIDER_ID_FALLBACK: Record<string, number> = {
  netflix: 8,
  prime: 9,
  jiohotstar: 122,
  hoichoi: 315,
  sonyliv: 237,
  zee5: 232,
  appletv: 2,
};

/**
 * Resolve a platform to its TMDB watch-provider id(s) by matching the
 * live provider list. Returns null when TMDB does not list the platform
 * at all (e.g. Chorki, Bongo BD, Addatimes, Deepto) — callers then fall
 * back to the local catalog and say so.
 */
export async function resolveProviderId(
  platformId: string,
): Promise<{ movieId: number | null; tvId: number | null }> {
  const aliases = PROVIDER_ALIASES[platformId] ?? [];
  if (aliases.length === 0) return { movieId: null, tvId: null };

  const findIn = (list: TmdbProviderEntry[]): number | null => {
    for (const alias of aliases) {
      const want = normName(alias);
      const hit = list.find((p) => {
        const name = normName(p.provider_name);
        return name === want || name.includes(want) || want.includes(name);
      });
      if (hit) return hit.provider_id;
    }
    return null;
  };

  // IN first (most of these platforms are Indian/Bangladeshi), then BD, US.
  for (const region of ["IN", "BD", "US"]) {
    const [movies, tv] = await Promise.all([
      getWatchProviders("movie", region),
      getWatchProviders("tv", region),
    ]);
    const movieId = findIn(movies);
    const tvId = findIn(tv);
    if (movieId !== null || tvId !== null) return { movieId, tvId };
  }

  const fallback = PROVIDER_ID_FALLBACK[platformId];
  if (fallback !== undefined) return { movieId: fallback, tvId: fallback };
  return { movieId: null, tvId: null };
}

export interface ProviderPage {
  items: TmdbTitle[];
  totalPages: number;
  /** true when the titles came from TMDB discover by provider. */
  fromTmdb: boolean;
}

/**
 * Titles on one platform, via TMDB discover:
 * GET /discover/movie + /discover/tv with with_watch_providers=<id>
 * and watch_region=IN, merged by popularity. When TMDB has no mapping
 * for the platform, fromTmdb is false and items is empty — callers show
 * the local catalog instead.
 */
export async function getProviderTitles(
  platformId: string,
  page = 1,
): Promise<ProviderPage> {
  const { movieId, tvId } = await resolveProviderId(platformId);
  if (movieId === null && tvId === null) {
    return { items: [], totalPages: 0, fromTmdb: false };
  }
  const [m, t] = await Promise.all([
    movieId !== null
      ? discoverMovies({
          page: String(page),
          with_watch_providers: String(movieId),
          watch_region: "IN",
          with_watch_monetization_types: "flatrate",
        })
      : Promise.resolve({
          results: [],
          page,
          total_pages: 0,
          total_results: 0,
        } as TmdbPaged<TmdbTitle>),
    tvId !== null
      ? discoverTv({
          page: String(page),
          with_watch_providers: String(tvId),
          watch_region: "IN",
          with_watch_monetization_types: "flatrate",
        })
      : Promise.resolve({
          results: [],
          page,
          total_pages: 0,
          total_results: 0,
        } as TmdbPaged<TmdbTitle>),
  ]);
  const merged = mergePaged(m, t);
  return {
    items: merged.results,
    totalPages: merged.total_pages,
    fromTmdb: merged.results.length > 0,
  };
}
