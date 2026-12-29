# StreamVibe

Streaming show discovery hub built with React, Vite, React Router, Context API, and the TVMaze API for the SkillMe React Frontend Internship.

**Live Demo:** https://yash-streamvibe.netlify.app

## Features

- **Week 1**: Dark-theme streaming home page with `Navbar`, `Hero` (`<video controls>`), and reusable horizontal `ShowRow` / `ShowCard` components.
- **Week 2**: Interactive genre filtering and shared watchlist state (`Add to Watchlist` / `Remove`) with a live Navbar count badge.
- **Week 3**:
  - Live TV shows fetched from the [TVMaze API](https://api.tvmaze.com/shows) with loading and error handling.
  - Live search querying `https://api.tvmaze.com/search/shows?q=<term>` with empty-state handling.
  - Multi-page client-side routing (`/`, `/show/:id`, `/watchlist`) with `react-router-dom` and Netlify SPA redirects (`public/_redirects`).
  - Dedicated `ShowPage` displaying full show details and cast list (`/shows/:id/cast`).
- **Week 4**:
  - `WatchlistContext` (`createContext` / `useContext`) eliminating prop drilling across `Navbar`, `ShowCard`, `ShowPage`, and `WatchlistPage`.
  - `localStorage` persistence for both watchlist items and per-show star ratings.
  - Interactive 1–5 `StarRating` component on cards, show detail pages, and `/watchlist`.
  - Custom `useRef` Play/Pause and Mute/Unmute trailer controls in `Hero`.
  - Mobile-responsive layout for phones and tablets.

## Screenshots

- Home & TVMaze catalog: [1-tvmaze-home.png](../week3-submission-assets/1-tvmaze-home.png)
- Live search results: [2-search-breaking-bad.png](../week3-submission-assets/2-search-breaking-bad.png)
- Show details & cast: [3-show-page-and-cast.png](../week3-submission-assets/3-show-page-and-cast.png)

## Getting Started

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run lint
npm run build
```

Deploy the `dist/` folder to Netlify or Vercel (configured with `public/_redirects` for SPA routing).

## Internship

This project was built during the remote [React internship](https://www.skill-me-intern.in/internships/react-frontend?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe React internship](https://img.shields.io/static/v1?label=SkillMe&message=React%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=4150)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=4150
