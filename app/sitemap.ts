import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { MOVIES, PLATFORMS } from "@/data/movies";
import { ARTICLES } from "@/data/articles";
import { getTrendingAll } from "@/lib/tmdb";

const BROWSE_CATEGORIES = ["movies", "tv", "anime", "drama"];

/** Info + Journal pages with their change frequency and priority. */
const STATIC_PAGES: { path: string; changeFrequency: "weekly" | "monthly" | "daily"; priority: number }[] = [
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.5 },
  { path: "/privacy", changeFrequency: "monthly", priority: 0.4 },
  { path: "/terms", changeFrequency: "monthly", priority: 0.4 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { path: "/new", changeFrequency: "daily", priority: 0.8 },
];

/**
 * Dynamic sitemap: static routes + the 25 local title pages + the
 * currently trending TMDB movie/TV pages. When TMDB is unreachable the
 * sitemap still lists every local page — it never fails.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
  ];

  for (const category of BROWSE_CATEGORIES) {
    entries.push({
      url: `${SITE_URL}/browse/${category}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    });
  }

  // Info pages + Journal listing and articles.
  for (const page of STATIC_PAGES) {
    entries.push({
      url: `${SITE_URL}${page.path}`,
      lastModified: now,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    });
  }

  for (const article of ARTICLES) {
    entries.push({
      url: `${SITE_URL}/blog/${article.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const platform of PLATFORMS) {
    entries.push({
      url: `${SITE_URL}/platform/${platform.id}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    });
  }

  for (const movie of MOVIES) {
    entries.push({
      url: `${SITE_URL}/title/${movie.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Live trending TMDB titles — falls back silently when TMDB is down.
  try {
    const trending = await getTrendingAll();
    for (const title of trending) {
      const route = title.media_type === "tv" ? "tv" : "movie";
      entries.push({
        url: `${SITE_URL}/${route}/${title.id}`,
        lastModified: now,
        changeFrequency: "daily",
        priority: 0.9,
      });
    }
  } catch {
    // Local pages above already cover the sitemap.
  }

  return entries;
}
