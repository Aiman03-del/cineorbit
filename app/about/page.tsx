import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About CineOrbit — Find Movies, Anime & Dramas to Watch",
  description:
    "CineOrbit is a legal movie, anime and drama discovery site. Find posters, official trailers and where to stream films legally — no downloads, no piracy.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="container">
      <article className="prose-page fade-up">
        <span className="ed-kicker">About</span>
        <h1 className="display-title">What CineOrbit Is</h1>
        <p className="prose-lede">
          CineOrbit is a small, independent website for people who love films
          and never know what to watch next. We gather movies, anime and
          dramas in one place, show you the official trailer, and point you
          to the platform where you can stream each title legally.
        </p>
        <h2>What you will find here</h2>
        <p>
          Every title on CineOrbit comes with a poster, a short synopsis, a
          rating, and — where one exists — the official trailer from YouTube.
          Below that, you will find links to the streaming services that carry
          the title, such as Netflix, Prime Video, Hoichoi, Chorki, Zee5 and
          others. Our catalogue mixes widely loved international films with
          Bangla cinema, Hindi films and anime, because a good film night
          should not be limited to one language or one country.
        </p>
        <p>
          We also publish short guides in the CineOrbit Journal — practical
          notes on choosing a film, making movie night better, starting with
          anime, and watching films legally online. They are written by us, in
          plain language, for regular viewers.
        </p>
        <h2>What we do not do</h2>
        <p>
          CineOrbit does not host films, does not stream films, and does not
          link to downloads or pirated copies. There are no download buttons
          here and there never will be. If a title is not available on a legal
          platform in your country, we would rather say so than point you
          somewhere unsafe. The filmmakers, studios and artists behind every
          title deserve to be paid for their work.
        </p>
        <h2>Where the information comes from</h2>
        <p>
          Posters, synopses, ratings and trending lists come from TMDB (The
          Movie Database), a community-built film database, through its
          official API. Trailers are embedded from YouTube. Where-to-watch
          information comes from TMDB&apos;s watch-provider data. Availability
          changes often and differs by country, so please check the streaming
          platform itself before you settle in — the final word is always
          theirs.
        </p>
        <h2>Who runs CineOrbit</h2>
        <p>
          CineOrbit is built and run by Aiman Uddin Siam, a web developer
          from Chattogram, Bangladesh. It started as a simple idea: finding
          something good to watch should be easy, honest and legal. The site
          is a personal project, made by hand, and it grows a little at a
          time.
        </p>
        <p>
          If you spot a mistake, have a suggestion, or want a title removed,
          please write to us through the{" "}
          <a href="/contact" className="prose-link">
            contact page
          </a>
          . We read every message.
        </p>
      </article>
    </div>
  );
}
