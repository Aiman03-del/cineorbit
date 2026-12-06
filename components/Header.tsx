import Link from "next/link";
import { Clapperboard, Drama, Film, Home, Search, Sparkles, Tv } from "lucide-react";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          <span className="logo-mark">
            <Clapperboard size={21} strokeWidth={2.2} />
          </span>
          Cine<span>Orbit</span>
        </Link>
        <nav className="nav" aria-label="Browse">
          <Link href="/">
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Home size={15} /> <span className="nav-label">Home</span>
            </span>
          </Link>
          <Link href="/browse/movies">
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Film size={15} /> <span className="nav-label">Movies</span>
            </span>
          </Link>
          <Link href="/browse/tv">
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Tv size={15} /> <span className="nav-label">TV Shows</span>
            </span>
          </Link>
          <Link href="/browse/anime">
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Sparkles size={15} /> <span className="nav-label">Anime</span>
            </span>
          </Link>
          <Link href="/browse/drama">
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Drama size={15} /> <span className="nav-label">Drama</span>
            </span>
          </Link>
        </nav>
        <form
          action="/search"
          method="get"
          role="search"
          className="header-search"
        >
          <Search size={16} />
          <input
            type="search"
            name="q"
            placeholder="Search movies & shows..."
            aria-label="Search movies and shows"
          />
        </form>
      </div>
    </header>
  );
}
