import type { Metadata } from "next";
import { Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact CineOrbit",
  description:
    "Get in touch with CineOrbit — corrections, suggestions, or takedown requests. Write to ausiaam83@gmail.com.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container">
      <article className="prose-page fade-up">
        <span className="ed-kicker">Contact</span>
        <h1 className="display-title">Write to Us</h1>
        <p className="prose-lede">
          We read every message. Whether you spotted a mistake, have an idea
          for the site, or need a title taken down, this is the place to say
          it.
        </p>
        <p>
          <a
            href="mailto:ausiaam83@gmail.com"
            className="btn btn-primary"
          >
            <Mail size={17} /> ausiaam83@gmail.com
          </a>
        </p>
        <h2>What to write about</h2>
        <ul className="prose-list">
          <li>
            <strong>Corrections</strong> — a wrong year, a wrong poster, a
            broken trailer link, or a title listed on the wrong platform.
          </li>
          <li>
            <strong>Suggestions</strong> — a film, anime or drama you think
            belongs in the catalogue, or a feature you would like to see.
          </li>
          <li>
            <strong>Takedown requests</strong> — if you own rights to content
            shown on CineOrbit and want it removed, tell us which title and
            why, and we will look into it promptly.
          </li>
          <li>
            <strong>Anything else</strong> — questions about the site, the
            Journal, or how CineOrbit works.
          </li>
        </ul>
        <h2>What happens next</h2>
        <p>
          CineOrbit is a one-person project, so replies may take a few days —
          but every message is read. Please include the title of the film or
          the address of the page you are writing about, so we can find the
          problem quickly. We will never share your email address with
          anyone, and we will never add you to a mailing list.
        </p>
      </article>
    </div>
  );
}
