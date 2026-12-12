import Link from "next/link";
import { Search } from "lucide-react";
import WatchlistNavLink from "@/components/WatchlistNavLink";

/**
 * Two-tier masthead, newspaper-style:
 *  - top row: logo, a prominent centered search pill, "Tonight's Pick" link
 *  - second row: plain text category links + the day's date
 * Clearly different from the generic single-row template header.
 */
export default function Header() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="site-header">
      <div className="container header-top">
        <Link href="/" className="logo" aria-label="CineOrbit — home">
          <img
            src="/logo.png"
            alt="CineOrbit"
            className="logo-img"
            width={640}
            height={140}
          />
          <img
            src="/icon.png"
            alt="CineOrbit"
            className="logo-icon"
            width={256}
            height={171}
          />
        </Link>
        <form
          action="/search"
          method="get"
          role="search"
          className="header-search header-search--main"
        >
          <Search size={16} />
          <input
            type="search"
            name="q"
            placeholder="Search movies, anime, dramas..."
            aria-label="Search movies and shows"
          />
        </form>
        <a href="/#spotlight" className="header-pick">
          Tonight&rsquo;s Pick
        </a>
      </div>
      <div className="header-cats">
        <div className="container header-cats-inner">
          <nav className="cat-nav" aria-label="Browse">
            <Link href="/">Home</Link>
            <Link href="/new">New</Link>
            <Link href="/browse/movies">Movies</Link>
            <Link href="/browse/tv">TV Shows</Link>
            <Link href="/browse/anime">Anime</Link>
            <Link href="/browse/drama">Drama</Link>
            <Link href="/blog">Journal</Link>
            <WatchlistNavLink />
          </nav>
          <span className="header-date">{today}</span>
        </div>
      </div>
    </header>
  );
}
