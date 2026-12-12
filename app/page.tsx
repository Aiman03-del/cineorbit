import type { Metadata } from "next";
import { Search } from "lucide-react";
import HeroCarousel, { type HeroItem } from "@/components/HeroCarousel";
import PlatformRow from "@/components/PlatformRow";
import TmdbCard from "@/components/TmdbCard";
import MovieCard from "@/components/MovieCard";
import Pagination from "@/components/Pagination";
import Spotlight from "@/components/Spotlight";
import TopTen, { type TopTenItem } from "@/components/TopTen";
import { getCatalogPage, getTrendingAll, tmdbImageUrl } from "@/lib/tmdb";
import { MOVIES, backdropUrl, getTrending } from "@/data/movies";
import { SITE_URL } from "@/lib/site";

function clampPage(raw: string | string[] | undefined): number {
  const n = parseInt(Array.isArray(raw) ? raw[0] : (raw ?? "1"), 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

export const metadata: Metadata = {
  title: "CineOrbit — Find Movies, Anime & Dramas to Watch",
  description:
    "Discover trending movies, anime and dramas — watch official trailers and find where to stream them legally on Netflix, Prime Video, Hoichoi, Chorki and more.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "CineOrbit — Find Movies, Anime & Dramas to Watch",
    description:
      "Trending movies, anime and dramas — official trailers and legal where-to-watch links.",
    url: SITE_URL + "/",
    siteName: "CineOrbit",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 800,
        height: 420,
        alt: "CineOrbit — Find Movies, Anime & Dramas to Watch",
      },
    ],
  },
};

function isRecent(date: string): boolean {
  if (!date) return false;
  const t = new Date(date).getTime();
  if (!Number.isFinite(t)) return false;
  return Date.now() - t < 90 * 24 * 60 * 60 * 1000;
}

/**
 * Server-rendered home, editorial layout — "The Screening Room":
 *  01 feature hero (one big title + side stack of 3 picks)
 *  Tonight's Pick spotlight strip (quote-style)
 *  02 Browse by Platform
 *  03 Latest grid (TMDB now playing, 20 per page, numbered pagination)
 *  04 Top 10 This Week (numbered list)
 *  05 CineOrbit Picks (horizontal rail with a peek of the next card)
 * Every TMDB section falls back to the local catalog when TMDB is
 * unreachable — the page never breaks.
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

  // Spotlight: a different title than the hero feature + side stack.
  const spotlightItem = heroItems[4] ?? heroItems[0] ?? null;

  // Top 10: live trending, or the best-rated local titles when TMDB is down.
  const topTen: TopTenItem[] =
    trending.length > 0
      ? trending.slice(0, 10).map((t, i) => ({
          rank: i + 1,
          href: t.media_type === "tv" ? `/tv/${t.id}` : `/movie/${t.id}`,
          title: t.title,
          year: t.date ? new Date(t.date).getFullYear() : 0,
          rating: t.vote_average,
          kind: t.media_type === "tv" ? "TV Show" : "Movie",
          posterPath: t.poster_path,
        }))
      : [...MOVIES]
          .sort((a, b) => b.rating - a.rating)
          .slice(0, 10)
          .map((m, i) => ({
            rank: i + 1,
            href: `/title/${m.slug}`,
            title: m.title,
            year: m.year,
            rating: m.rating,
            kind: m.language,
            posterPath: m.posterPath,
          }));

  // Latest grid: TMDB now playing, or the local catalog (paginated).
  const latestFromTmdb = latest.fromTmdb;
  const localPage = MOVIES.slice((page - 1) * 20, page * 20);
  const totalPages = latestFromTmdb
    ? latest.totalPages
    : Math.max(1, Math.ceil(MOVIES.length / 20));

  return (
    <>
      <HeroCarousel items={heroItems} />

      <div className="container" aria-hidden="true">
        <div className="ornament">
          <span />
          <i />
          <span />
        </div>
      </div>

      {spotlightItem && (
        <Spotlight
          item={{
            title: spotlightItem.title,
            year: spotlightItem.year,
            rating: spotlightItem.rating,
            overview: spotlightItem.overview,
            href: spotlightItem.href,
            mediaType: spotlightItem.mediaType,
          }}
        />
      )}

      <PlatformRow />

      <section id="latest" className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-no">03</span>
            <h2 className="section-title">Latest</h2>
            <span className="section-rule" aria-hidden="true" />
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
            <span className="section-no">04</span>
            <h2 className="section-title">Top 10 This Week</h2>
            <span className="section-rule" aria-hidden="true" />
            <span className="section-sub">Most loved right now</span>
          </div>
          <TopTen items={topTen} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-no">05</span>
            <h2 className="section-title">CineOrbit Picks</h2>
            <span className="section-rule" aria-hidden="true" />
            <span className="section-sub">Hand-picked from our catalog</span>
          </div>
        </div>
        <div className="container">
          <div className="rail">
            {MOVIES.slice(0, 10).map((m, i) => (
              <MovieCard key={m.slug} movie={m} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
