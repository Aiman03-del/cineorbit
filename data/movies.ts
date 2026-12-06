export type PlatformId =
  | "netflix"
  | "prime"
  | "jiohotstar"
  | "hoichoi"
  | "chorki"
  | "bongobd"
  | "sonyliv"
  | "zee5"
  | "appletv"
  | "aha"
  | "addatimes"
  | "deepto"
  | "mxplayer";

export interface Platform {
  id: PlatformId;
  name: string;
  url: string;
  color: string;
}

export const PLATFORMS: Platform[] = [
  { id: "netflix", name: "Netflix", url: "https://www.netflix.com", color: "#E50914" },
  { id: "prime", name: "Prime Video", url: "https://www.primevideo.com", color: "#00A8E1" },
  { id: "jiohotstar", name: "JioHotstar", url: "https://www.jiohotstar.com", color: "#1F80E0" },
  { id: "hoichoi", name: "Hoichoi", url: "https://www.hoichoi.tv", color: "#FF3B30" },
  { id: "chorki", name: "Chorki", url: "https://www.chorki.com", color: "#FFD60A" },
  { id: "bongobd", name: "Bongo BD", url: "https://www.bongobd.com", color: "#E91E63" },
  { id: "sonyliv", name: "SonyLIV", url: "https://www.sonyliv.com", color: "#00A651" },
  { id: "zee5", name: "ZEE5", url: "https://www.zee5.com", color: "#8230C6" },
  { id: "appletv", name: "Apple TV+", url: "https://tv.apple.com", color: "#A2AAAD" },
  { id: "aha", name: "Aha", url: "https://www.aha.video", color: "#FF6B00" },
  { id: "addatimes", name: "Addatimes", url: "https://www.addatimes.com", color: "#8E44AD" },
  { id: "deepto", name: "Deepto", url: "https://www.deepto.tv", color: "#0E7C5B" },
  { id: "mxplayer", name: "MX Player", url: "https://www.mxplayer.in", color: "#D32F2F" },
];

export function getPlatform(id: PlatformId): Platform {
  return PLATFORMS.find((p) => p.id === id) ?? PLATFORMS[0];
}

export interface Movie {
  slug: string;
  title: string;
  year: number;
  language: string;
  platform: PlatformId;
  genres: string[];
  rating: number;
  synopsis: string;
  /** Verified YouTube video ID of the official trailer. */
  trailerId: string;
  /** TMDB poster path (e.g. "/abc123.jpg") or null -> gradient placeholder. */
  posterPath: string | null;
  /** TMDB id, only when verified against TMDB (never guessed). */
  tmdbId?: number;
  featured?: boolean;
  trending?: boolean;
}

const TMDB = (path: string) => `https://image.tmdb.org/t/p/w500${path}`;

export function posterUrl(movie: Movie): string | null {
  return movie.posterPath ? TMDB(movie.posterPath) : null;
}

export function backdropUrl(movie: Movie): string | null {
  return movie.posterPath
    ? `https://image.tmdb.org/t/p/w780${movie.posterPath}`
    : null;
}

export const MOVIES: Movie[] = [
  {
    slug: "dune-part-two",
    title: "Dune: Part Two",
    year: 2024,
    language: "English",
    platform: "netflix",
    genres: ["Sci-Fi", "Adventure"],
    rating: 8.2,
    synopsis:
      "Paul Atreides joins the Fremen of Arrakis, torn between the love of his life and the fate of the known universe, as he seeks revenge against those who destroyed his family.",
    trailerId: "Way9Dexny3w",
    posterPath: "/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    featured: true,
    trending: true,
  },
  {
    slug: "interstellar",
    title: "Interstellar",
    year: 2014,
    language: "English",
    platform: "netflix",
    genres: ["Sci-Fi", "Drama"],
    rating: 8.7,
    synopsis:
      "With Earth dying, a team of explorers travels through a wormhole in search of a new home for humanity — a journey that stretches time, love, and sacrifice to their limits.",
    trailerId: "zSWdZVtXT7E",
    posterPath: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    trending: true,
  },
  {
    slug: "oppenheimer",
    title: "Oppenheimer",
    year: 2023,
    language: "English",
    platform: "prime",
    genres: ["Drama", "History"],
    rating: 8.3,
    synopsis:
      "The story of J. Robert Oppenheimer, the brilliant physicist whose work on the atomic bomb changed the world — and the price he paid for it.",
    trailerId: "uYPbbksJxIg",
    posterPath: "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    trending: true,
  },
  {
    slug: "the-dark-knight",
    title: "The Dark Knight",
    year: 2008,
    language: "English",
    platform: "netflix",
    genres: ["Action", "Crime"],
    rating: 9.0,
    synopsis:
      "Batman faces his greatest test when the Joker plunges Gotham into chaos, forcing the Dark Knight to cross the line between hero and vigilante.",
    trailerId: "EXeTwQWrcwY",
    posterPath: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    trending: true,
  },
  {
    slug: "avengers-endgame",
    title: "Avengers: Endgame",
    year: 2019,
    language: "English",
    platform: "jiohotstar",
    genres: ["Action", "Adventure"],
    rating: 8.4,
    synopsis:
      "After the universe loses half its people, the remaining Avengers assemble one last time for a mission to undo the damage — whatever it takes.",
    trailerId: "TcMBFSGVi1c",
    posterPath: "/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    trending: true,
  },
  {
    slug: "john-wick-4",
    title: "John Wick: Chapter 4",
    year: 2023,
    language: "English",
    platform: "prime",
    genres: ["Action", "Thriller"],
    rating: 7.7,
    synopsis:
      "John Wick takes his fight to the High Table itself, travelling from Osaka to Berlin to Paris in a globe-spanning battle for his freedom.",
    trailerId: "qEVUtrk8_B4",
    posterPath: "/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
  },
  {
    slug: "avatar-way-of-water",
    title: "Avatar: The Way of Water",
    year: 2022,
    language: "English",
    platform: "jiohotstar",
    genres: ["Sci-Fi", "Adventure"],
    rating: 7.6,
    synopsis:
      "Jake Sully and Neytiri protect their family on the ocean world of Pandora, where a familiar enemy returns and a new clan becomes their home.",
    trailerId: "d9MyW72ELq0",
    posterPath: "/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
  },
  {
    slug: "inception",
    title: "Inception",
    year: 2010,
    language: "English",
    platform: "netflix",
    genres: ["Sci-Fi", "Action"],
    rating: 8.8,
    synopsis:
      "A thief who steals secrets from dreams is offered one last job: plant an idea inside a target's mind — a task everyone says is impossible.",
    trailerId: "YoHD9XEInc0",
    posterPath: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    trending: true,
  },
  {
    slug: "shawshank",
    title: "The Shawshank Redemption",
    year: 1994,
    language: "English",
    platform: "netflix",
    genres: ["Drama"],
    rating: 9.3,
    synopsis:
      "A banker sentenced to life in Shawshank prison holds on to hope for decades, building an unlikely friendship that carries him through the darkest years.",
    trailerId: "6hB3S9bIaco",
    posterPath: "/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
    trending: true,
  },
  {
    slug: "pulp-fiction",
    title: "Pulp Fiction",
    year: 1994,
    language: "English",
    platform: "prime",
    genres: ["Crime", "Drama"],
    rating: 8.9,
    synopsis:
      "Hitmen, a boxer, a gangster's wife and a briefcase cross paths in Los Angeles in a crime story told out of order — and entirely unforgettable.",
    trailerId: "s7EdQ4FqbhY",
    posterPath: "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
  },
  {
    slug: "joker",
    title: "Joker",
    year: 2019,
    language: "English",
    platform: "netflix",
    genres: ["Crime", "Drama"],
    rating: 8.4,
    synopsis:
      "A failed comedian's slow collapse into chaos in a city that ignores him, until he becomes the one figure Gotham can no longer look away from.",
    trailerId: "zAGVQLHvwOY",
    posterPath: "/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
  },
  {
    slug: "spider-man-nwh",
    title: "Spider-Man: No Way Home",
    year: 2021,
    language: "English",
    platform: "netflix",
    genres: ["Action", "Adventure"],
    rating: 8.2,
    synopsis:
      "When a spell goes wrong, Peter Parker must face villains from every universe — and learn what it truly costs to be Spider-Man.",
    trailerId: "JfVOs4VSpmA",
    posterPath: "/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    trending: true,
  },
  {
    slug: "titanic",
    title: "Titanic",
    year: 1997,
    language: "English",
    platform: "netflix",
    genres: ["Romance", "Drama"],
    rating: 7.9,
    synopsis:
      "A penniless artist and a young aristocrat fall in love aboard the ill-fated RMS Titanic, in a romance that has outlived the ship itself.",
    trailerId: "kVrqfYjkTdQ",
    posterPath: "/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
  },
  {
    slug: "the-matrix",
    title: "The Matrix",
    year: 1999,
    language: "English",
    platform: "netflix",
    genres: ["Sci-Fi", "Action"],
    rating: 8.7,
    synopsis:
      "A hacker discovers the world he knows is a simulation built by machines — and that he may be the one person who can break free of it.",
    trailerId: "vKQi3bBA1y8",
    posterPath: "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
  },
  {
    slug: "pathaan",
    title: "Pathaan",
    year: 2023,
    language: "Hindi",
    platform: "prime",
    genres: ["Action", "Thriller"],
    rating: 7.1,
    synopsis:
      "An exiled agent returns to stop a private terror outfit from unleashing a deadly virus on India, in a high-octane spy action spectacle.",
    trailerId: "vqu4z34wENw",
    posterPath: null,
    trending: true,
  },
  {
    slug: "dangal",
    title: "Dangal",
    year: 2016,
    language: "Hindi",
    platform: "netflix",
    genres: ["Sport", "Drama"],
    rating: 8.3,
    synopsis:
      "A former wrestler trains his daughters to become world champions, defying a society that said wrestling was no place for girls — based on a true story.",
    trailerId: "x_7YlGv9u1g",
    posterPath: null,
  },
  {
    slug: "jawan",
    title: "Jawan",
    year: 2023,
    language: "Hindi",
    platform: "netflix",
    genres: ["Action", "Thriller"],
    rating: 7.0,
    synopsis:
      "A soldier with a hidden past hijacks a metro and takes on a corrupt arms dealer, fighting a one-man war for the people the system forgot.",
    trailerId: "COv52Qyctws",
    posterPath: null,
  },
  {
    slug: "rrr",
    title: "RRR",
    year: 2022,
    language: "Telugu",
    platform: "netflix",
    genres: ["Action", "Drama"],
    rating: 7.8,
    synopsis:
      "Two revolutionaries — one a fierce tribal protector, the other an undercover officer — forge an unlikely friendship in British-ruled India and rise against the empire.",
    trailerId: "NgBoMJy386M",
    posterPath: null,
    trending: true,
  },
  {
    slug: "three-idiots",
    title: "3 Idiots",
    year: 2009,
    language: "Hindi",
    platform: "netflix",
    genres: ["Comedy", "Drama"],
    rating: 8.4,
    synopsis:
      "Two friends search for their long-lost college mate, reliving the hilarious and heartfelt days that taught them to chase excellence, not success.",
    trailerId: "xvszmNXdM4w",
    posterPath: null,
  },
  {
    slug: "toofan",
    title: "Toofan",
    year: 2024,
    language: "Bangla",
    platform: "chorki",
    genres: ["Action", "Crime"],
    rating: 7.5,
    synopsis:
      "In 1990s Bangladesh, a small-time man rises to become the country's most feared gangster — a storm nobody can stop.",
    trailerId: "T_3SjswyUcs",
    posterPath: null,
    trending: true,
  },
  {
    slug: "hawa",
    title: "Hawa",
    year: 2022,
    language: "Bangla",
    platform: "sonyliv",
    genres: ["Mystery", "Drama"],
    rating: 7.9,
    synopsis:
      "A fishing trawler stranded in the deep sea rescues a mysterious girl from the water — and the crew soon realises the sea keeps its own secrets.",
    trailerId: "yciK9ksnVdQ",
    posterPath: null,
  },
  {
    slug: "your-name",
    title: "Your Name",
    year: 2016,
    language: "Japanese",
    platform: "netflix",
    genres: ["Anime", "Romance"],
    rating: 8.5,
    synopsis:
      "A boy in Tokyo and a girl in the countryside keep swapping bodies in their dreams, and a connection across time begins to change both their lives.",
    trailerId: "xU47nhruN-Q",
    posterPath: "/q719jXXEzOoYaps6babgKnONONX.jpg",
    trending: true,
  },
  {
    slug: "spirited-away",
    title: "Spirited Away",
    year: 2001,
    language: "Japanese",
    platform: "netflix",
    genres: ["Anime", "Fantasy"],
    rating: 8.6,
    synopsis:
      "A young girl wanders into a bathhouse for spirits and must work there to free her parents — a journey through a world of magic, courage and growing up.",
    trailerId: "ByXuk9QqQkk",
    posterPath: "/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
  },
  {
    slug: "demon-slayer-mugen-train",
    title: "Demon Slayer: Mugen Train",
    year: 2020,
    language: "Japanese",
    platform: "netflix",
    genres: ["Anime", "Action"],
    rating: 8.2,
    synopsis:
      "Tanjiro and his friends board the Mugen Train to hunt a demon, only to fall into a dream from which waking up may be impossible.",
    trailerId: "ATJYac_dORw",
    posterPath: null,
  },
  {
    slug: "a-silent-voice",
    title: "A Silent Voice",
    year: 2016,
    language: "Japanese",
    platform: "netflix",
    genres: ["Anime", "Drama"],
    rating: 8.1,
    synopsis:
      "A boy who once bullied a deaf classmate tries, years later, to make things right — a quiet story about guilt, forgiveness and learning to listen.",
    trailerId: "TQK9By9qQiw",
    posterPath: null,
  },
];

export function getMovieBySlug(slug: string): Movie | undefined {
  return MOVIES.find((m) => m.slug === slug);
}

export function getFeaturedMovie(): Movie {
  return MOVIES.find((m) => m.featured) ?? MOVIES[0];
}

export function getTrending(): Movie[] {
  return MOVIES.filter((m) => m.trending);
}

export function getRelated(movie: Movie, count = 4): Movie[] {
  return MOVIES.filter(
    (m) =>
      m.slug !== movie.slug &&
      (m.language === movie.language ||
        m.genres.some((g) => movie.genres.includes(g))),
  ).slice(0, count);
}
