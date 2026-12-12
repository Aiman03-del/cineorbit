"use client";

import { useMemo, useState } from "react";
import { X } from "lucide-react";
import TmdbCard from "./TmdbCard";
import MovieCard from "./MovieCard";
import { TMDB_GENRES, type TmdbTitle } from "@/lib/tmdb";
import type { Movie } from "@/data/movies";

/** Language codes -> display names. Only languages with results are
    ever shown as chips. */
const LANGUAGE_NAMES: Record<string, string> = {
  en: "English",
  hi: "Hindi",
  bn: "Bangla",
  ja: "Japanese",
  ko: "Korean",
  te: "Telugu",
  ta: "Tamil",
  ml: "Malayalam",
  es: "Spanish",
  fr: "French",
  de: "German",
  it: "Italian",
  pt: "Portuguese",
  zh: "Chinese",
  ru: "Russian",
};

function langName(code: string): string {
  return LANGUAGE_NAMES[code.toLowerCase()] ?? code.toUpperCase();
}

/** One item reduced to what filtering needs, keeping its render key. */
interface Filterable {
  key: string;
  genres: string[];
  langKey: string;
  langName: string;
}

function tmdbToFilterable(t: TmdbTitle): Filterable {
  return {
    key: `${t.media_type}-${t.id}`,
    genres: t.genre_ids
      .map((id) => TMDB_GENRES[id])
      .filter((g): g is string => Boolean(g)),
    langKey: (t.original_language || "en").toLowerCase(),
    langName: langName(t.original_language || "en"),
  };
}

function localToFilterable(m: Movie): Filterable {
  const code =
    Object.keys(LANGUAGE_NAMES).find(
      (k) => LANGUAGE_NAMES[k].toLowerCase() === m.language.toLowerCase(),
    ) ?? m.language.toLowerCase();
  return {
    key: `local-${m.slug}`,
    genres: m.genres,
    langKey: code,
    langName: m.language,
  };
}

interface CatalogFilterProps {
  tmdbItems: TmdbTitle[];
  localItems: Movie[];
  /** true when the grid below shows the live TMDB list. */
  fromTmdb: boolean;
}

/**
 * Genre + language filter chips for a browse page. Filtering is
 * client-side, on the 20 titles already shown on this page.
 */
export default function CatalogFilter({
  tmdbItems,
  localItems,
  fromTmdb,
}: CatalogFilterProps) {
  const [genre, setGenre] = useState<string | null>(null);
  const [lang, setLang] = useState<string | null>(null);

  const items = fromTmdb ? tmdbItems : localItems;
  const meta = useMemo<Filterable[]>(
    () => (fromTmdb ? tmdbItems.map(tmdbToFilterable) : localItems.map(localToFilterable)),
    [fromTmdb, tmdbItems, localItems],
  );

  const genres = useMemo(() => {
    const counts = new Map<string, number>();
    for (const m of meta)
      for (const g of m.genres) counts.set(g, (counts.get(g) ?? 0) + 1);
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([g]) => g);
  }, [meta]);

  const languages = useMemo(() => {
    const seen = new Map<string, string>();
    for (const m of meta) if (!seen.has(m.langKey)) seen.set(m.langKey, m.langName);
    const preferred = ["en", "hi", "bn", "ja", "ko"];
    return [...seen.entries()].sort((a, b) => {
      const ai = preferred.indexOf(a[0]);
      const bi = preferred.indexOf(b[0]);
      if (ai !== -1 || bi !== -1) return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
      return a[1].localeCompare(b[1]);
    });
  }, [meta]);

  const filtered = useMemo(() => {
    if (!genre && !lang) return items;
    const keys = new Set(
      meta
        .filter(
          (m) =>
            (!genre || m.genres.includes(genre)) &&
            (!lang || m.langKey === lang),
        )
        .map((m) => m.key),
    );
    return items.filter((_, i) => keys.has(meta[i].key));
  }, [items, meta, genre, lang]);

  const filtering = genre !== null || lang !== null;

  return (
    <div>
      <div className="filter-bar">
        {genres.length > 0 && (
          <div className="filter-group">
            <span className="filter-label">Genre</span>
            <div className="filter-chips">
              <button
                type="button"
                className={`chip ${genre === null ? "active" : ""}`}
                onClick={() => setGenre(null)}
                aria-pressed={genre === null}
              >
                All
              </button>
              {genres.map((g) => (
                <button
                  key={g}
                  type="button"
                  className={`chip ${genre === g ? "active" : ""}`}
                  onClick={() => setGenre(genre === g ? null : g)}
                  aria-pressed={genre === g}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        )}
        {languages.length > 1 && (
          <div className="filter-group">
            <span className="filter-label">Language</span>
            <div className="filter-chips">
              <button
                type="button"
                className={`chip ${lang === null ? "active" : ""}`}
                onClick={() => setLang(null)}
                aria-pressed={lang === null}
              >
                All
              </button>
              {languages.map(([code, name]) => (
                <button
                  key={code}
                  type="button"
                  className={`chip ${lang === code ? "active" : ""}`}
                  onClick={() => setLang(lang === code ? null : code)}
                  aria-pressed={lang === code}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {filtering && (
        <div className="filter-status">
          <span>
            Showing {filtered.length} of {items.length} titles
            {genre ? ` · ${genre}` : ""}
            {lang ? ` · ${langName(lang)}` : ""}
          </span>
          <button
            type="button"
            className="filter-clear"
            onClick={() => {
              setGenre(null);
              setLang(null);
            }}
          >
            <X size={14} /> Clear filters
          </button>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p style={{ fontSize: 17, fontWeight: 700, color: "var(--text)" }}>
            No titles match these filters.
          </p>
          <p style={{ marginTop: 6 }}>
            Try a different genre or language — or clear the filters to see
            everything on this page again.
          </p>
          <p style={{ marginTop: 16 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setGenre(null);
                setLang(null);
              }}
            >
              Clear filters
            </button>
          </p>
        </div>
      ) : (
        <div className="movie-grid">
          {fromTmdb
            ? (filtered as TmdbTitle[]).map((t, i) => (
                <TmdbCard
                  key={`${t.media_type}-${t.id}`}
                  title={t}
                  index={i}
                />
              ))
            : (filtered as Movie[]).map((m, i) => (
                <MovieCard key={m.slug} movie={m} index={i} />
              ))}
        </div>
      )}
    </div>
  );
}
