import Link from "next/link";

interface PaginationProps {
  page: number;
  totalPages: number;
  /** Base path, e.g. "/" or "/browse/movies". */
  basePath: string;
  /** Extra query params to preserve (e.g. q for search). */
  extra?: Record<string, string>;
}

/**
 * Numbered pagination (1..10, like fibwatch) — NOT infinite scroll.
 * TMDB can report hundreds of pages; we cap the visible range at 10
 * and keep a "More" link while further pages exist.
 */
export default function Pagination({
  page,
  totalPages,
  basePath,
  extra = {},
}: PaginationProps) {
  if (totalPages <= 1) return null;
  const shown = Math.min(totalPages, 10);

  const hrefFor = (p: number) => {
    const params = new URLSearchParams({ ...extra });
    if (p > 1) params.set("page", String(p));
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  return (
    <nav className="pagination" aria-label="Pages">
      {page > 1 && (
        <Link href={hrefFor(page - 1)} className="page-link">
          &larr; Prev
        </Link>
      )}
      {Array.from({ length: shown }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={hrefFor(p)}
          className={`page-link ${p === page ? "active" : ""}`}
          aria-current={p === page ? "page" : undefined}
        >
          {p}
        </Link>
      ))}
      {totalPages > 10 && (
        <Link href={hrefFor(11)} className="page-link">
          More &rarr;
        </Link>
      )}
      {page < totalPages && (
        <Link href={hrefFor(page + 1)} className="page-link">
          Next &rarr;
        </Link>
      )}
    </nav>
  );
}
