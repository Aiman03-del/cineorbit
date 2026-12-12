"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { loadWatchlist, WATCHLIST_EVENT } from "@/lib/watchlist";

/**
 * Header "Watchlist" link with a live count badge. The count updates
 * whenever the list changes (same tab or another tab).
 */
export default function WatchlistNavLink() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const update = () => setCount(loadWatchlist().length);
    update();
    window.addEventListener(WATCHLIST_EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(WATCHLIST_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, []);

  return (
    <Link href="/watchlist">
      Watchlist
      {count > 0 && <span className="watchlist-count">{count}</span>}
    </Link>
  );
}
