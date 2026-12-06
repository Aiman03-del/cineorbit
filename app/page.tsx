import { Search } from "lucide-react";
import HeroCarousel, { type HeroItem } from "@/components/HeroCarousel";
import PlatformRow from "@/components/PlatformRow";
import TmdbCard from "@/components/TmdbCard";
import MovieCard from "@/components/MovieCard";
import Pagination from "@/components/Pagination";
import { getCatalogPage, getTrendingAll, tmdbImageUrl } from "@/lib/tmdb";
import { MOVIES, backdropUrl, getTrending } from "@/data/movies";

function clampPage(raw: string | string[] | undefined): number {
  const n = parseInt(Array.isArray(raw) ? raw[0] : (raw ?? "1"), 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

function isRecent(date: string): boolean {
  if (!date) return false;
  const t = new Date(date).getTime();
  if (!Number.isFinite(t)) return false;
  return Date.now() - t < 90 * 24 * 60 * 60 * 1000;
}

/**
 * Server-rendered home: hero carousel (live TMDB trending), "Browse by
 * platform" row, and the "Latest" poster grid (TMDB now playing, 20 per
 * page, numbered pagination). Every TMDB section falls back to the local
 * catalog when TMDB is unreachable — the page never breaks.
 */
export default async function HomePage({
  searchParams,
}: {
  searchParams?: { page?: string };
}) {
  const page = clampPage(searchParams?.page);

  const [trending, latest] = await Promise.all([
    getTrendingAll(),
    getCatalogPage("latest", page),
  ]);

  // Hero: live trending, or local trending titles when TMDB is down.
  const heroItems: HeroItem[] =
    trending.length > 0
      ? trending.map((t) => ({
          id: t.id,
          mediaType: t.media_type,
          title: t.title,
          year: t.date ? new Date(t.date).getFullYear() : 0,
          rating: t.vote_average,
          overview: t.overview,
          backdrop: tmdbImageUrl(t.backdrop_path, "w780"),
          href: t.media_type === "tv" ? `/tv/${t.id}` : `/movie/${t.id}`,
          badge: isRecent(t.date) ? "Recently Added" : null,
        }))
      : getTrending().map((m, i) => ({
          id: i + 1,
          mediaType: "movie" as const,
          title: m.title,
          year: m.year,
          rating: m.rating,
          overview: m.synopsis,
          backdrop: backdropUrl(m),
          href: `/title/${m.slug}`,
          badge: null,
        }));

  // Latest grid: TMDB now playing, or the local catalog (paginated).
  const latestFromTmdb = latest.fromTmdb;
  const localPage = MOVIES.slice((page - 1) * 20, page * 20);
  const latestItems = latestFromTmdb ? latest.items : localPage;
  const totalPages = latestFromTmdb
    ? latest.totalPages
    : Math.max(1, Math.ceil(MOVIES.length / 20));

  return (
    <>
      <HeroCarousel items={heroItems} />

      <PlatformRow />

      <section id="latest" className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Latest Videos</h2>
            <span className="section-sub">
              {latestFromTmdb
                ? "Now playing · Live from TMDB"
                : "From the CineOrbit catalog (TMDB is unreachable right now)"}
            </span>
          </div>

          <form action="/search" method="get" role="search" className="search-wrap">
            <Search size={18} />
            <input
              type="search"
              name="q"
              className="search-input"
              placeholder="Search movies, anime, dramas..."
              aria-label="Search titles"
            />
          </form>

          {latestFromTmdb ? (
            <div className="movie-grid">
              {latest.items.map((t, i) => (
                <TmdbCard
                  key={`${t.media_type}-${t.id}`}
                  title={t}
                  index={i}
                  badge={page === 1 && i < 10 ? "Trending" : null}
                />
              ))}
            </div>
          ) : (
            <div className="movie-grid">
              {localPage.map((m, i) => (
                <MovieCard key={m.slug} movie={m} index={i} />
              ))}
            </div>
          )}

          <Pagination page={page} totalPages={totalPages} basePath="/" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">CineOrbit Picks</h2>
            <span className="section-sub">Hand-picked from our catalog</span>
          </div>
          <div className="movie-grid">
            {MOVIES.slice(0, 10).map((m, i) => (
              <MovieCard key={m.slug} movie={m} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
