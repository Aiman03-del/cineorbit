import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TmdbCard from "@/components/TmdbCard";
import MovieCard from "@/components/MovieCard";
import Pagination from "@/components/Pagination";
import { getCatalogPage, type CatalogKind } from "@/lib/tmdb";
import { MOVIES } from "@/data/movies";

const CATEGORIES: Record<
  string,
  { kind: CatalogKind; title: string; sub: string }
> = {
  movies: {
    kind: "movies",
    title: "Movies",
    sub: "Popular movies · Live from TMDB",
  },
  tv: {
    kind: "tv",
    title: "TV Shows",
    sub: "Popular TV shows · Live from TMDB",
  },
  anime: {
    kind: "anime",
    title: "Anime",
    sub: "Japanese & Korean animation · Live from TMDB",
  },
  drama: {
    kind: "drama",
    title: "Drama",
    sub: "Drama movies & shows · Live from TMDB",
  },
};

export const dynamicParams = true;
// Always render on request: these pages are built from live TMDB
// discover calls, and a build-time prerender (no key at build time)
// would bake in the local fallback.
export const dynamic = "force-dynamic";


export async function generateMetadata({
  params,
}: {
  params: { category: string };
}): Promise<Metadata> {
  const cat = CATEGORIES[params.category];
  if (!cat) return { title: "Browse — CineOrbit" };
  return {
    title: `${cat.title} — CineOrbit`,
    description: `Browse ${cat.title.toLowerCase()} on CineOrbit — official trailers and where to watch legally.`,
  };
}

function clampPage(raw: string | string[] | undefined): number {
  const n = parseInt(Array.isArray(raw) ? raw[0] : (raw ?? "1"), 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

/** Local-catalog fallback for a category when TMDB is unreachable. */
function localFallback(kind: CatalogKind, page: number) {
  const filtered =
    kind === "anime"
      ? MOVIES.filter((m) => m.genres.includes("Anime"))
      : kind === "drama"
        ? MOVIES.filter((m) => m.genres.includes("Drama"))
        : MOVIES;
  return {
    items: filtered.slice((page - 1) * 20, page * 20),
    totalPages: Math.max(1, Math.ceil(filtered.length / 20)),
  };
}

export default async function BrowsePage({
  params,
  searchParams,
}: {
  params: { category: string };
  searchParams?: { page?: string };
}) {
  const cat = CATEGORIES[params.category];
  if (!cat) notFound();
  const page = clampPage(searchParams?.page);

  const result = await getCatalogPage(cat.kind, page);
  const local = localFallback(cat.kind, page);
  const fromTmdb = result.fromTmdb;

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h1 className="section-title">{cat.title}</h1>
          <span className="section-sub">
            {fromTmdb
              ? cat.sub
              : "From the CineOrbit catalog (TMDB is unreachable right now)"}
          </span>
        </div>

        {fromTmdb ? (
          <>
            <div className="movie-grid">
              {result.items.map((t, i) => (
                <TmdbCard
                  key={`${t.media_type}-${t.id}`}
                  title={t}
                  index={i}
                />
              ))}
            </div>
            <Pagination
              page={page}
              totalPages={result.totalPages}
              basePath={`/browse/${params.category}`}
            />
          </>
        ) : (
          <>
            <div className="movie-grid">
              {local.items.map((m, i) => (
                <MovieCard key={m.slug} movie={m} index={i} />
              ))}
            </div>
            <Pagination
              page={page}
              totalPages={local.totalPages}
              basePath={`/browse/${params.category}`}
            />
          </>
        )}
      </div>
    </section>
  );
}
