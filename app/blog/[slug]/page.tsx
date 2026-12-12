import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ARTICLES, getArticleBySlug } from "@/data/articles";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = getArticleBySlug(params.slug);
  if (!article)
    return { title: "Article not found — CineOrbit Journal" };
  return {
    title: `${article.title} | The CineOrbit Journal`,
    description: article.excerpt,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      title: `${article.title} | The CineOrbit Journal`,
      description: article.excerpt,
      type: "article",
      url: `${SITE_URL}/blog/${article.slug}`,
      images: [{ url: "/og.png", width: 800, height: 418, alt: "CineOrbit Journal" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.title} | The CineOrbit Journal`,
      description: article.excerpt,
      images: ["/og.png"],
    },
  };
}

export default function ArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const others = ARTICLES.filter((a) => a.slug !== article.slug);
  const published = new Date(article.date);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    url: `${SITE_URL}/blog/${article.slug}`,
    mainEntityOfPage: `${SITE_URL}/blog/${article.slug}`,
    image: `${SITE_URL}/og.png`,
    inLanguage: "en",
    ...(Number.isNaN(published.getTime())
      ? {}
      : { datePublished: published.toISOString().slice(0, 10) }),
    author: { "@type": "Organization", name: "CineOrbit", url: SITE_URL + "/" },
    publisher: { "@type": "Organization", name: "CineOrbit", url: SITE_URL + "/" },
  };

  return (
    <div className="container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="prose-page fade-up">
        <Link href="/blog" className="prose-back">
          <ArrowLeft size={15} /> The Journal
        </Link>
        <h1 className="display-title">{article.title}</h1>
        <p className="prose-meta">
          {article.date} &middot; {article.minutes} min read &middot;
          CineOrbit
        </p>
        {article.intro.map((p, i) => (
          <p key={i} className={i === 0 ? "prose-lede" : undefined}>
            {p}
          </p>
        ))}
        {article.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {section.bullets && (
              <ul className="prose-list">
                {section.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <p>
          <em>{article.outro}</em>
        </p>
      </article>

      <div className="ornament" aria-hidden="true">
        <span />
        <i />
        <span />
      </div>

      <section className="section">
        <div className="section-head">
          <span className="section-no">More</span>
          <span className="section-rule" />
          <h2 className="section-title">From the Journal</h2>
        </div>
        <div className="blog-list">
          {others.map((other, i) => (
            <Link
              key={other.slug}
              href={`/blog/${other.slug}`}
              className="blog-card"
            >
              <span className="blog-no">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="blog-card-text">
                <span className="blog-card-title">{other.title}</span>
                <span className="blog-card-excerpt">{other.excerpt}</span>
                <span className="blog-card-meta">
                  {other.date} &middot; {other.minutes} min read
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
