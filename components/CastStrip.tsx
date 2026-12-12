import Image from "next/image";
import Link from "next/link";
import { tmdbImageUrl, type TmdbCastMember, type TmdbCrewMember } from "@/lib/tmdb";

interface CastStripProps {
  cast: TmdbCastMember[];
  crew: TmdbCrewMember[];
}

/**
 * Top cast with photos, plus the director — all from TMDB credits,
 * each linking to that person's page. Renders nothing when TMDB
 * returned no cast at all.
 */
export default function CastStrip({ cast, crew }: CastStripProps) {
  const top = (cast ?? []).slice(0, 8);
  const director = (crew ?? []).find((c) => c.job === "Director");

  if (top.length === 0 && !director) return null;

  return (
    <section className="section cast-section">
      <div className="section-head">
        <span className="section-no">Cast</span>
        <span className="section-rule" />
        <h2 className="section-title">Cast &amp; Crew</h2>
      </div>
      {director && (
        <p className="cast-director">
          Directed by{" "}
          <Link href={`/person/${director.id}`}>{director.name}</Link>
        </p>
      )}
      {top.length > 0 && (
        <div className="cast-grid">
          {top.map((m) => {
            const photo = tmdbImageUrl(m.profile_path, "w185");
            const initials = m.name
              .split(" ")
              .map((w) => w[0])
              .filter(Boolean)
              .slice(0, 2)
              .join("");
            return (
              <Link
                key={m.id}
                href={`/person/${m.id}`}
                className="cast-card"
                aria-label={`${m.name}${m.character ? ` as ${m.character}` : ""}`}
              >
                <span className="cast-photo">
                  {photo ? (
                    <Image
                      src={photo}
                      alt={`${m.name} photo`}
                      width={185}
                      height={278}
                      loading="lazy"
                    />
                  ) : (
                    <span className="cast-photo-fallback" aria-hidden="true">
                      {initials}
                    </span>
                  )}
                </span>
                <span className="cast-name">{m.name}</span>
                {m.character && (
                  <span className="cast-char">{m.character}</span>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
