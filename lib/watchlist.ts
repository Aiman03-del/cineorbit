/**
 * Watchlist — stored only in the visitor's own browser (localStorage).
 * No account, no backend, nothing leaves the device.
 *
 * Items carry everything the /watchlist page needs to render, so it
 * never has to refetch TMDB: kind + id for the detail link, title,
 * year, poster path, rating and language.
 */

export interface WatchlistItem {
  kind: "movie" | "tv" | "local";
  /** TMDB numeric id for movie/tv, slug for a local catalog title. */
  id: string;
  title: string;
  year: number;
  /** TMDB poster path (e.g. "/abc.jpg") or null. */
  posterPath: string | null;
  rating: number;
  language: string;
}

export const WATCHLIST_KEY = "cineorbit:watchlist:v1";

/** Dispatched on window whenever the list changes, so the header count
    and every open page stay in sync. */
export const WATCHLIST_EVENT = "cineorbit:watchlist-changed";

export function loadWatchlist(): WatchlistItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(WATCHLIST_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (i): i is WatchlistItem =>
        typeof i === "object" &&
        i !== null &&
        (i as WatchlistItem).kind !== undefined &&
        typeof (i as WatchlistItem).id === "string" &&
        typeof (i as WatchlistItem).title === "string",
    );
  } catch {
    return [];
  }
}

function save(list: WatchlistItem[]): void {
  window.localStorage.setItem(WATCHLIST_KEY, JSON.stringify(list));
  window.dispatchEvent(new Event(WATCHLIST_EVENT));
}

export function isSaved(kind: WatchlistItem["kind"], id: string): boolean {
  return loadWatchlist().some((i) => i.kind === kind && i.id === id);
}

/** Toggle an item. Returns the new saved state (true = now saved). */
export function toggleItem(item: WatchlistItem): boolean {
  const list = loadWatchlist();
  const idx = list.findIndex((i) => i.kind === item.kind && i.id === item.id);
  if (idx >= 0) {
    list.splice(idx, 1);
    save(list);
    return false;
  }
  list.unshift(item);
  save(list);
  return true;
}

export function removeItem(kind: WatchlistItem["kind"], id: string): void {
  const list = loadWatchlist().filter(
    (i) => !(i.kind === kind && i.id === id),
  );
  save(list);
}

/** Detail-page URL for a saved item. */
export function watchlistHref(item: WatchlistItem): string {
  if (item.kind === "tv") return `/tv/${item.id}`;
  if (item.kind === "local") return `/title/${item.id}`;
  return `/movie/${item.id}`;
}
