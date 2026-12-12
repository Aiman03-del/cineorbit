import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — CineOrbit",
  description:
    "CineOrbit's privacy policy: the site has no accounts and collects no personal data. Read what little information is involved when you visit.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="container">
      <article className="prose-page fade-up">
        <span className="ed-kicker">Legal</span>
        <h1 className="display-title">Privacy Policy</h1>
        <p className="prose-meta">Last updated: December 6, 2026</p>
        <p className="prose-lede">
          CineOrbit is a simple film-discovery website. It has no user
          accounts, no sign-in, and no comment system. We do not collect your
          name, your email address, or any other personal information when
          you browse the site — because there is nothing here that asks for
          it.
        </p>
        <h2>What the site itself stores</h2>
        <p>
          When you visit CineOrbit, the site remembers only one small thing
          in your own browser: whether you have already seen the short
          opening animation, so it plays once per visit instead of every time
          you load a page. That preference lives on your device, is never
          sent to us, and disappears when you clear your browser data.
        </p>
        <h2>Hosting and basic logs</h2>
        <p>
          Like almost every website, CineOrbit is served by a hosting
          provider (Vercel), which keeps standard server logs for security
          and reliability — for example, which pages were requested and when.
          These logs are technical records of visits, not profiles of people,
          and we do not use them to identify or track individual visitors.
          We run no advertising trackers and no analytics that follow you
          across the web.
        </p>
        <h2>Third-party services</h2>
        <p>
          Some parts of CineOrbit come from other services, and those
          services have their own privacy policies:
        </p>
        <ul className="prose-list">
          <li>
            <strong>TMDB (The Movie Database)</strong> — posters, synopses,
            ratings and watch-provider information are loaded through
            TMDB&apos;s official API.
          </li>
          <li>
            <strong>YouTube</strong> — trailers play through YouTube&apos;s
            privacy-enhanced embed, which is designed not to set tracking
            cookies until you press play.
          </li>
          <li>
            <strong>Streaming platforms</strong> — when you follow a link to
            Netflix, Prime Video, Hoichoi, Chorki or another platform, you
            leave CineOrbit and that platform&apos;s own privacy policy
            applies.
          </li>
        </ul>
        <h2>Email</h2>
        <p>
          The only way we receive personal information is if you choose to
          write to us at the address on the{" "}
          <a href="/contact" className="prose-link">
            contact page
          </a>
          . In that case we receive whatever you put in the email, and we use
          it only to reply to you. We do not sell, share or publish email
          addresses, and we do not add anyone to a mailing list.
        </p>
        <h2>Children</h2>
        <p>
          CineOrbit is a general-audience website about films and shows. It
          does not knowingly collect information from children, because it
          does not collect information from anyone.
        </p>
        <h2>Changes to this policy</h2>
        <p>
          If this policy changes — for example, if we add an analytics tool
          or a newsletter — the change will be described here and the date
          above will be updated. If you have questions about this policy,
          please write to us through the contact page.
        </p>
      </article>
    </div>
  );
}
