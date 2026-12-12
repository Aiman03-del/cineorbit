import type { Metadata } from "next";
import { Search, SearchX } from "lucide-react";
import TmdbCard from "@/components/TmdbCard";
import MovieCard from "@/components/MovieCard";
import Pagination from "@/components/Pagination";
import { searchTmdb } from "@/lib/tmdb";
import { MOVIES } from "@/data/movies";

export async function generateMetadata({
  searchParams,
}: {
  searchParams?: { q?: string };
}): Promise<Metadata> {
  const q = (searchParams?.q ?? "").trim();
  return {
    title: q ? `Search: ${q} — CineOrbit` : "Search — CineOrbit",
    description: q
      ? `Search results for "${q}" on CineOrbit.`
      : "Search movies, anime and dramas on CineOrbit.",
    alternates: { canonical: "/search" },
    robots: { index: false, follow: true },
  };
}

function clampPage(raw: string | string[] | undefined): number {
  const n = parseInt(Array.isArray(raw) ? raw[0] : (raw ?? "1"), 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

/**
 * Search across all of TMDB (GET /search/multi — movies + TV), with a
 * "From the CineOrbit catalog" section for local titles that match.
 * When TMDB is unreachable, the local search still works.
 */
export default async function SearchPage({
  searchParams,
}: {
  searchParams?: { q?: string; page?: string };
}) {
  const q = (searchParams?.q ?? "").trim();
  const page = clampPage(searchParams?.page);

  const result = q ? await searchTmdb(q, page) : null;
  const local = q
    ? MOVIES.filter((m) => {
        const s = q.toLowerCase();
        return (
          m.title.toLowerCase().includes(s) ||
          m.language.toLowerCase().includes(s) ||
          m.genres.some((g) => g.toLowerCase().includes(s))
        );
      })
    : [];

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h1 className="section-title">
            {q ? `Results for “${q}”` : "Search"}
          </h1>
          <span className="section-sub">
            {result
              ? `${result.total_results} title${result.total_results === 1 ? "" : "s"} on TMDB`
              : "Search movies, anime and dramas"}
          </span>
        </div>

        <form action="/search" method="get" role="search" className="search-wrap">
          <Search size={18} />
          <input
            type="search"
            name="q"
            defaultValue={q}
            className="search-input"
            placeholder="Search movies, anime, dramas..."
            aria-label="Search titles"
          />
        </form>

        {!q ? (
          <div className="empty-state">
            <Search size={36} />
            <p>Type a title above to search across TMDB.</p>
          </div>
        ) : (
          <>
            {result && result.results.length > 0 ? (
              <>
                <div className="movie-grid">
                  {result.results.map((t, i) => (
                    <TmdbCard
                      key={`${t.media_type}-${t.id}`}
                      title={t}
                      index={i}
                    />
                  ))}
                </div>
                <Pagination
                  page={page}
                  totalPages={result.total_pages}
                  basePath="/search"
                  extra={{ q }}
                />
              </>
            ) : (
              <div className="empty-state fade-in">
                <SearchX size={36} />
                <p>
                  No TMDB results for “{q}”.
                  {local.length === 0 && " Try another search."}
                </p>
              </div>
            )}

            {local.length > 0 && (
              <>
                <div className="section-head" style={{ marginTop: 32 }}>
                  <h2 className="section-title">From the CineOrbit Catalog</h2>
                </div>
                <div className="movie-grid">
                  {local.map((m, i) => (
                    <MovieCard key={m.slug} movie={m} index={i} />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
