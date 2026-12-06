import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import IntroSplash from "@/components/IntroSplash";

export const metadata: Metadata = {
  title: "CineOrbit — Find Movies, Anime & Dramas to Watch",
  description:
    "CineOrbit helps you discover movies, anime and dramas — watch official trailers and find where to stream them legally on Netflix, Prime Video, Hoichoi, Chorki and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <div>
              <strong>CineOrbit</strong> — find what to watch next.
              <br />
              Trailers play from YouTube. Streaming links go to the official
              platforms only.
            </div>
            <div>
              Posters via TMDB. CineOrbit does not host or link to pirated
              content.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
