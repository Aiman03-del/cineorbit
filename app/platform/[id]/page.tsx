import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import TmdbCard from "@/components/TmdbCard";
import MovieCard from "@/components/MovieCard";
import PlatformRow from "@/components/PlatformRow";
import Pagination from "@/components/Pagination";
import { getProviderTitles } from "@/lib/tmdb";
import { MOVIES, PLATFORMS } from "@/data/movies";

export const dynamicParams = true;
// Always render on request: provider filtering is live TMDB discover
// data, and a build-time prerender (no key at build time) would bake
// in the local fallback.
export const dynamic = "force-dynamic";


export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const platform = PLATFORMS.find((p) => p.id === params.id);
  if (!platform) return { title: "Platform — CineOrbit" };
  return {
    title: `Watch on ${platform.name} — CineOrbit`,
    description: `Find movies and shows streaming on ${platform.name} — official trailers and legal where-to-watch links.`,
    alternates: { canonical: `/platform/${platform.id}` },
  };
}

function clampPage(raw: string | string[] | undefined): number {
  const n = parseInt(Array.isArray(raw) ? raw[0] : (raw ?? "1"), 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

/**
 * One platform's catalog. TMDB discover with with_watch_providers when
 * TMDB lists the platform; otherwise the local catalog titles tagged
 * with that platform, with an honest note saying so.
 */
export default async function PlatformPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams?: { page?: string };
}) {
  const platform = PLATFORMS.find((p) => p.id === params.id);
  if (!platform) notFound();
  const page = clampPage(searchParams?.page);

  const result = await getProviderTitles(platform.id, page);
  const local = MOVIES.filter((m) => m.platform === platform.id);
  const localPage = local.slice((page - 1) * 20, page * 20);
  const fromTmdb = result.fromTmdb;

  const note = fromTmdb
    ? `Streaming on ${platform.name} · Live from TMDB (JustWatch data)`
    : result.totalPages === 0 && local.length > 0
      ? `TMDB does not list ${platform.name} as a watch provider, so these are titles from the CineOrbit catalog tagged ${platform.name}.`
      : `No titles found for ${platform.name} right now.`;

  return (
    <>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h1 className="section-title">{platform.name}</h1>
            <span className="section-sub">{note}</span>
          </div>

          <div style={{ marginBottom: 24 }}>
            <a
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Visit {platform.name} <ExternalLink size={15} />
            </a>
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
                basePath={`/platform/${platform.id}`}
              />
            </>
          ) : localPage.length > 0 ? (
            <>
              <div className="movie-grid">
                {localPage.map((m, i) => (
                  <MovieCard key={m.slug} movie={m} index={i} />
                ))}
              </div>
              <Pagination
                page={page}
                totalPages={Math.max(1, Math.ceil(local.length / 20))}
                basePath={`/platform/${platform.id}`}
              />
            </>
          ) : (
            <div className="empty-state">
              <p>{note}</p>
            </div>
          )}
        </div>
      </section>

      <PlatformRow active={platform.id} />
    </>
  );
}
