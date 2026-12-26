# StreamVibe — Week 2

Week 2 project for the SkillMe React Frontend Internship: interactive genre filtering, a show details modal, and a shared watchlist powered by React state (`useState`).

## Features

- **Genre Filtering**: Filter the catalog by `All`, `Drama`, `Comedy`, or `Sci-Fi` using `selectedGenre` state.
- **Show Details Modal (`ShowModal`)**: Click any `ShowCard` to open a modal with full show details. Closes via the Close button, backdrop click (`event.stopPropagation()`), or the `Escape` key.
- **Watchlist**: Lifted `watchlist` state (array of show IDs) prevents duplicates, toggles between `Add to Watchlist` and `Remove` on both cards and the modal, updates the `My Watchlist` row at the top, and syncs the count badge in the `Navbar`.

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
