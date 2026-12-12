"use client";

import { useEffect, useState } from "react";
import { Check, Plus } from "lucide-react";
import { isSaved, toggleItem, type WatchlistItem } from "@/lib/watchlist";

/**
 * "+ Watchlist" toggle for detail pages. Saves to the visitor's own
 * browser only — no account, no backend.
 */
export default function WatchlistButton({ item }: { item: WatchlistItem }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(isSaved(item.kind, item.id));
  }, [item.kind, item.id]);

  return (
    <button
      type="button"
      onClick={() => setSaved(toggleItem(item))}
      className={`btn btn-ghost watchlist-btn ${saved ? "saved" : ""}`}
      aria-pressed={saved}
      aria-label={saved ? "Remove from your watchlist" : "Save to your watchlist"}
    >
      {saved ? <Check size={17} /> : <Plus size={17} />}
      {saved ? "In Watchlist" : "Watchlist"}
    </button>
  );
}
