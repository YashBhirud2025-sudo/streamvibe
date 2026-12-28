# StreamVibe

Streaming show discovery hub built with React, Vite, React Router, and the TVMaze API for the SkillMe React Frontend Internship.

**Live Demo:** https://yash-streamvibe.netlify.app

## Features

- **Week 1**: Dark-theme streaming home page with `Navbar`, `Hero` (native `<video controls>`), and reusable horizontal `ShowRow` / `ShowCard` components.
- **Week 2**: Interactive genre filtering, shared watchlist state (`Add to Watchlist` / `Remove`), `My Watchlist` row, and live Navbar count badge.
- **Week 3**:
  - Live show data fetched from the [TVMaze API](https://api.tvmaze.com/shows) with loading and error handling.
  - Search bar querying `https://api.tvmaze.com/search/shows?q=<term>` with empty-state and error handling.
  - Multi-page client-side routing (`/` and `/show/:id`) with `react-router-dom`.
  - Dedicated `ShowPage` displaying full show details, watchlist toggle, and cast list (`/shows/:id/cast`).

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Internship

This project was built during the remote [React internship](https://www.skill-me-intern.in/internships/react-frontend?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe React internship](https://img.shields.io/static/v1?label=SkillMe&message=React%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=4150)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=4150
