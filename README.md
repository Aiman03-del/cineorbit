# CineOrbit

A movie, anime and drama **discovery** site — posters, official trailers
(YouTube embeds) and "where to watch" links to the official streaming
platforms. No pirated downloads, no hosted video files.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Live data (TMDB)

Trending, catalog browsing, search and title pages pull live data from
the [TMDB API](https://www.themoviedb.org/documentation/api) (free key).
Without a key the site still works fully from the local catalog in
`data/movies.ts`.

```bash
# .env.local (never commit this file)
TMDB_API_KEY=your_tmdb_api_key
```

On Vercel, set `TMDB_API_KEY` in the project's Environment Variables.

## Build

```bash
npm run build
npm start
```

## Stack

- Next.js 14 (App Router) + React 18 + TypeScript (`.tsx` everywhere)
- lucide-react for icons (no emoji icons)
- Local catalog in `data/movies.ts` — posters from TMDB CDN (verified URLs)
  or styled gradient placeholders where no verified poster exists
- Light CSS-only animations (hover lift/zoom, fade-in) — no animation library
