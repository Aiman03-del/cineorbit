import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use — CineOrbit",
  description:
    "CineOrbit's terms of use: an informational film-discovery site. No films are hosted or streamed here; trailers play from YouTube and watch links go to official platforms.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="container">
      <article className="prose-page fade-up">
        <span className="ed-kicker">Legal</span>
        <h1 className="display-title">Terms of Use</h1>
        <p className="prose-meta">Last updated: December 6, 2026</p>
        <p className="prose-lede">
          By using CineOrbit, you agree to these terms. They are written in
          plain language on purpose — this is a small, personal website, and
          its rules are simple.
        </p>
        <h2>What CineOrbit is</h2>
        <p>
          CineOrbit is an informational website. It helps you discover
          movies, anime and dramas, watch their official trailers, and find
          where to stream them legally. That is all it does.
        </p>
        <h2>What CineOrbit is not</h2>
        <p>
          CineOrbit does not host films, does not stream films, and does not
          offer downloads of any kind. Trailers are embedded from YouTube,
          and watch links take you to official streaming platforms. We do not
          link to pirated copies, and we do not help you find them. If a
          title is not available legally in your country, the honest answer
          is to wait for it — not to look for an illegal copy.
        </p>
        <h2>Accuracy of information</h2>
        <p>
          Posters, synopses, ratings and availability information come from
          TMDB (The Movie Database) and from the streaming platforms
          themselves. We do our best to keep it accurate, but availability
          changes often and differs by country, ratings change, and mistakes
          happen. CineOrbit does not guarantee that any title is available on
          a particular platform at a particular time — please check the
          platform itself before you settle in to watch.
        </p>
        <h2>Copyright and takedowns</h2>
        <p>
          Posters and artwork shown on CineOrbit belong to their respective
          copyright holders and are displayed for identification and
          information, as provided through TMDB. Trailers belong to their
          studios and distributors and are shown through YouTube&apos;s
          official embeds. If you are a rights holder and believe something
          on CineOrbit should be removed, please write to us through the{" "}
          <a href="/contact" className="prose-link">
            contact page
          </a>{" "}
          with the title and the page address, and we will review it promptly.
        </p>
        <h2>Acceptable use</h2>
        <p>
          You agree to use CineOrbit lawfully and not to misuse it — for
          example, by trying to damage the site, scrape its pages in bulk,
          or pass its content off as your own. The design, the CineOrbit name
          and logo, and the Journal articles on this site are our own work;
          the film data comes from TMDB under its terms.
        </p>
        <h2>Changes and availability</h2>
        <p>
          CineOrbit is a personal project and may change, pause or close at
          any time, without notice. These terms may be updated from time to
          time; the date above shows the latest version. If you have
          questions about these terms, please write to us through the contact
          page.
        </p>
      </article>
    </div>
  );
}
