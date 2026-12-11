# CinemaScope — Movie Discovery App

A responsive React + Tailwind CSS movie discovery application.

## Features
- Home page with Trending, Popular and Top Rated movies
- Movie search
- Movie details, cast, genres and YouTube trailer
- Persistent watchlist (localStorage)
- Genre filtering
- Dark / light theme
- Demo sign-in / sign-up and logout
- Responsive mobile and desktop layouts
- TMDB API integration with a built-in demo catalogue fallback

## Requirements
- Node.js 18+ (Node 20+ recommended)
- npm

## Run locally
1. Extract the ZIP.
2. Open the `movie-app` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   ```

5. Optional: connect TMDB:
   - Copy `.env.example` to `.env`
   - Create an API key at https://www.themoviedb.org/settings/api
   - Set `VITE_TMDB_API_KEY=your_key`
   - Restart the dev server after changing `.env`.

6. Start:

   ```bash
   npm run dev
   ```

7. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Demo account
You can create an account from the Sign in screen. This is a front-end demonstration only:
credentials are stored in this browser's localStorage and are NOT secure authentication.
Do not use a real password. For a production application, use a trusted backend/auth provider.

## TMDB attribution
This product uses the TMDB API but is not endorsed or certified by TMDB.
Without an API key, the app uses sample movie data so the interface can still be explored.

## Demo catalogue and poster fallback

The demo catalogue includes 50 movie records with title, overview, release date, runtime, rating, and genre metadata. Movie cards and detail pages first request the movie poster from the TMDB image URL pattern; if an external poster cannot be loaded, CinemaScope renders a unique branded SVG poster using the movie title, year, and genre. This prevents broken image requests from leaving empty poster tiles.

TMDB image paths are assembled using the documented `https://image.tmdb.org/t/p/{size}{file_path}` pattern. See the [TMDB image basics](https://developer.themoviedb.org/docs/image-basics).
