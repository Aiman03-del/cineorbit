import Image from "next/image";
import { Film } from "lucide-react";

/** Minimal shape a poster needs. `Movie` satisfies this structurally,
    so local catalog items and TMDB-sourced items both work here. */
export interface PosterData {
  slug: string;
  title: string;
  year: number;
  language: string;
  posterPath: string | null;
}

/* Flat, muted solid tones — no gradients. A missing poster should look
   like a deliberate dark placeholder, not a neon gradient card. */
const PLACEHOLDER_COLORS = [
  "#26262e",
  "#33261d",
  "#1f2f28",
  "#2e2226",
  "#2a2a33",
  "#22303a",
];

function colorFor(slug: string): string {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  return PLACEHOLDER_COLORS[hash % PLACEHOLDER_COLORS.length];
}

interface PosterImageProps {
  movie: PosterData;
  sizes?: string;
  priority?: boolean;
}

/** Real TMDB poster when verified, otherwise a styled gradient poster. */
export default function PosterImage({ movie, sizes, priority }: PosterImageProps) {
  const url = movie.posterPath
    ? `https://image.tmdb.org/t/p/w500${movie.posterPath}`
    : null;

  if (!url) {
    return (
      <div
        className="poster-placeholder"
        style={{ background: colorFor(movie.slug) }}
        role="img"
        aria-label={`${movie.title} poster`}
      >
        <Film size={38} strokeWidth={1.6} />
        <span className="ph-title">{movie.title}</span>
        <span className="ph-year">
          {movie.year} &middot; {movie.language}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={url}
      alt={`${movie.title} poster`}
      width={500}
      height={750}
      sizes={sizes ?? "(max-width: 640px) 50vw, (max-width: 900px) 33vw, 20vw"}
      priority={priority}
    />
  );
}
