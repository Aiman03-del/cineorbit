import type { Metadata } from "next";
import TmdbCard from "@/components/TmdbCard";
import MovieCard from "@/components/MovieCard";
import { getAiringTodayTv, getNowPlaying } from "@/lib/tmdb";
import { MOVIES } from "@/data/movies";

// Always render on request — these are live TMDB lists.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "New Releases — CineOrbit",
  description:
    "Movies in cinemas now, shows airing on TV today, and the newest titles in the CineOrbit catalog — with official trailers and where to watch legally.",
  alternates: { canonical: "/new" },
};

export default async function NewPage() {
  const [nowPlaying, airing] = await Promise.all([
    getNowPlaying(1),
    getAiringTodayTv(1),
  ]);
  // Newest local catalog titles first.
  const newestLocal = [...MOVIES]
    .sort((a, b) => b.year - a.year || b.rating - a.rating)
    .slice(0, 10);

  const tmdbDown =
    nowPlaying.results.length === 0 && airing.results.length === 0;

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-no">01</span>
            <span className="section-rule" />
            <h1 className="section-title">New Releases</h1>
            <span className="section-sub">
              Fresh this week — in cinemas, on TV, and new to the catalog.
            </span>
          </div>
          {tmdbDown && (
            <p className="section-sub" style={{ marginBottom: 18 }}>
              Live listings are unreachable right now — showing the newest
              titles from the CineOrbit catalog below.
            </p>
          )}
        </div>
      </section>

      {nowPlaying.results.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section-head">
              <span className="section-no">02</span>
              <span className="section-rule" />
              <h2 className="section-title">In Cinemas Now</h2>
              <span className="section-sub">Live from TMDB</span>
            </div>
            <div className="movie-grid">
              {nowPlaying.results.map((t, i) => (
                <TmdbCard
                  key={`${t.media_type}-${t.id}`}
                  title={t}
                  index={i}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {airing.results.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section-head">
              <span className="section-no">03</span>
              <span className="section-rule" />
              <h2 className="section-title">On TV Today</h2>
              <span className="section-sub">Airing today · Live from TMDB</span>
            </div>
            <div className="movie-grid">
              {airing.results.map((t, i) => (
                <TmdbCard
                  key={`${t.media_type}-${t.id}`}
                  title={t}
                  index={i}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <span className="section-no">04</span>
            <span className="section-rule" />
            <h2 className="section-title">New in the Catalog</h2>
            <span className="section-sub">Newest CineOrbit picks</span>
          </div>
          <div className="movie-grid">
            {newestLocal.map((m, i) => (
              <MovieCard key={m.slug} movie={m} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
