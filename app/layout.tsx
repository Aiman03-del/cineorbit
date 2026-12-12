import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import IntroSplash from "@/components/IntroSplash";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "NRbOvLcr4B-AFUbVTvXn1vcSLae3s6NClXbNUHFL4ZY",
  },
  title: "CineOrbit — Find Movies, Anime & Dramas to Watch",
  description:
    "CineOrbit helps you discover movies, anime and dramas — watch official trailers and find where to stream them legally on Netflix, Prime Video, Hoichoi, Chorki and more.",
  robots: { index: true, follow: true },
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
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 800,
        height: 418,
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070605",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "CineOrbit",
  url: SITE_URL + "/",
  description:
    "Discover movies, anime and dramas — watch official trailers and find where to stream them legally.",
  inLanguage: "en",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: SITE_URL + "/search?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-WKRPG91Z7V"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-WKRPG91Z7V');
          `}
        </Script>
      </head>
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
          <nav className="container footer-links" aria-label="Site pages">
            <Link href="/about">About</Link>
            <Link href="/blog">Journal</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Use</Link>
          </nav>
        </footer>
      </body>
    </html>
  );
}
