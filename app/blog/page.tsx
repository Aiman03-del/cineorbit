import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ARTICLES } from "@/data/articles";

export const metadata: Metadata = {
  title: "The CineOrbit Journal — Notes on Watching Films",
  description:
    "The CineOrbit Journal: short, honest guides on choosing a film, making movie night better, starting with anime, and watching films legally online.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <div className="container">
      <div className="prose-page fade-up">
        <span className="ed-kicker">The Journal</span>
        <h1 className="display-title">Notes on Watching Films</h1>
        <p className="prose-lede">
          Short guides, written by us, for regular viewers. No hype, no
          jargon — just practical notes on choosing a film, enjoying the
          evening, and watching things the legal way.
        </p>
      </div>
      <div className="blog-list fade-up" style={{ animationDelay: "90ms" }}>
        {ARTICLES.map((article, i) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}`}
            className="blog-card"
          >
            <span className="blog-no">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="blog-card-text">
              <span className="blog-card-title">{article.title}</span>
              <span className="blog-card-excerpt">{article.excerpt}</span>
              <span className="blog-card-meta">
                {article.date} &middot; {article.minutes} min read
                <span className="blog-card-link">
                  Read <ArrowRight size={14} />
                </span>
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
