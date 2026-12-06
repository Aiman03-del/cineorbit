import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import IntroSplash from "@/components/IntroSplash";

const SITE_URL = "https://cineorbit-aiman-uddins-projects.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "CineOrbit — Find Movies, Anime & Dramas to Watch",
  description:
    "CineOrbit helps you discover movies, anime and dramas — watch official trailers and find where to stream them legally on Netflix, Prime Video, Hoichoi, Chorki and more.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "CineOrbit — Find Movies, Anime & Dramas to Watch",
    description:
      "Discover movies, anime and dramas — watch official trailers and find where to stream them legally.",
    url: SITE_URL + "/",
    siteName: "CineOrbit",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 800,
        height: 420,
        alt: "CineOrbit — Find Movies, Anime & Dramas to Watch",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CineOrbit — Find Movies, Anime & Dramas to Watch",
    description:
      "Discover movies, anime and dramas — watch official trailers and find where to stream them legally.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <IntroSplash />
        <Header />
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <div>
              <img
                src="/logo.png"
                alt="CineOrbit"
                className="footer-logo"
                width={640}
                height={140}
              />
              <p className="footer-tagline">
                Every night has a film. We help you find tonight&rsquo;s.
              </p>
              <br />
              Trailers play from YouTube. Streaming links go to the official
              platforms only.
            </div>
            <div>
              Posters via TMDB. CineOrbit does not host or link to pirated
              content.
              <br />
              <span className="footer-colophon">
                Set in Georgia &amp; system sans &middot; Gold on near-black
              </span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
