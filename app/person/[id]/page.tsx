import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getPersonDetails, tmdbImageUrl } from "@/lib/tmdb";
import { SITE_URL } from "@/lib/site";
import TmdbCard from "@/components/TmdbCard";

export const dynamicParams = true;

export function generateStaticParams() {
  // People pages render on demand; nothing to pre-build.
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const data = await getPersonDetails(Number(params.id));
  if (!data) return { title: "Person not found — CineOrbit" };
  const bio = data.person.biography
    ? data.person.biography.split(/\n+/)[0]?.slice(0, 160)
    : "";
  return {
    title: `${data.person.name} — CineOrbit`,
    description: bio
      ? `${data.person.name} — ${bio}`
      : `${data.person.name} on CineOrbit — films, shows and biography via TMDB.`,
    alternates: { canonical: `/person/${data.person.id}` },
    openGraph: {
      title: `${data.person.name} — CineOrbit`,
      description: bio,
      type: "profile",
      url: `${SITE_URL}/person/${data.person.id}`,
      images: data.person.profile_path
        ? [{ url: tmdbImageUrl(data.person.profile_path, "w500")! }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${data.person.name} — CineOrbit`,
      description: bio || `${data.person.name} on CineOrbit — films, shows and biography via TMDB.`,
      images: data.person.profile_path
        ? [tmdbImageUrl(data.person.profile_path, "w500")!]
        : ["/og.png"],
    },
  };
}

function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function PersonPage({
  params,
}: {
  params: { id: string };
}) {
  const data = await getPersonDetails(Number(params.id));
  if (!data) notFound();

  const { person, titles } = data;
  const photo = tmdbImageUrl(person.profile_path, "w500");
  const initials = person.name
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("");
  const birthday = formatDate(person.birthday);
  const bioParas = person.biography
    ? person.biography.split(/\n+/).map((p) => p.trim()).filter(Boolean)
    : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    url: `${SITE_URL}/person/${person.id}`,
    ...(photo ? { image: photo } : {}),
    ...(bioParas[0] ? { description: bioParas[0].slice(0, 300) } : {}),
    ...(person.birthday ? { birthDate: person.birthday } : {}),
    ...(person.place_of_birth ? { birthPlace: person.place_of_birth } : {}),
    ...(person.known_for_department
      ? { jobTitle: person.known_for_department }
      : {}),
  };

  return (
    <div className="container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="person-hero">
        <div className="person-photo">
          {photo ? (
            <Image
              src={photo}
              alt={`${person.name} photo`}
              width={500}
              height={750}
              priority
            />
          ) : (
            <span className="person-photo-fallback" aria-hidden="true">
              {initials}
            </span>
          )}
        </div>
        <div className="person-info">
          <span className="ed-kicker">
            {person.known_for_department || "Person"}
          </span>
          <h1 className="display-title" style={{ marginBottom: 12 }}>
            {person.name}
          </h1>
          <div className="person-meta">
            {birthday && <span>Born {birthday}</span>}
            {person.place_of_birth && <span>{person.place_of_birth}</span>}
            {person.known_for_department && (
              <span>Known for {person.known_for_department}</span>
            )}
          </div>
          {bioParas.length > 0 ? (
            <div className="person-bio">
              {bioParas.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          ) : (
            <p className="person-bio">
              <span style={{ color: "var(--muted)" }}>
                No biography listed on TMDB for {person.name} yet.
              </span>
            </p>
          )}
          <p
            className="section-sub"
            style={{ marginTop: 8, fontSize: 13 }}
          >
            Biography and credits via TMDB.
          </p>
        </div>
      </div>

      {titles.length > 0 && (
        <section className="section">
          <div className="section-head">
            <span className="section-no">01</span>
            <span className="section-rule" />
            <h2 className="section-title">Known For</h2>
            <span className="section-sub">
              Most popular films &amp; shows
            </span>
          </div>
          <div className="movie-grid">
            {titles.map((t, i) => (
              <TmdbCard
                key={`${t.media_type}-${t.id}`}
                title={t}
                index={i}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
