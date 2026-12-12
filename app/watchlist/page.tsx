import type { Metadata } from "next";
import WatchlistGrid from "@/components/WatchlistGrid";

export const metadata: Metadata = {
  title: "Your Watchlist — CineOrbit",
  description:
    "Movies and shows you saved on CineOrbit. Your watchlist lives only in this browser — no account needed.",
  alternates: { canonical: "/watchlist" },
  robots: { index: false, follow: true },
};

export default function WatchlistPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-no">01</span>
          <span className="section-rule" />
          <h1 className="section-title">Your Watchlist</h1>
          <span className="section-sub">
            Saved in this browser only — no account, nothing leaves your
            device.
          </span>
        </div>
        <WatchlistGrid />
      </div>
    </section>
  );
}
