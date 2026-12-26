function createPoster(title, accentA, accentB, badge) {
  const safeTitle = title
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  const safeBadge = badge
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="320" height="460" viewBox="0 0 320 460">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${accentA}" />
          <stop offset="100%" stop-color="${accentB}" />
        </linearGradient>
        <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#09090d" stop-opacity="0.1" />
          <stop offset="65%" stop-color="#09090d" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#09090d" stop-opacity="0.95" />
        </linearGradient>
      </defs>
      <rect width="320" height="460" fill="url(#bg)" />
      <circle cx="255" cy="85" r="78" fill="#ffffff" fill-opacity="0.09" />
      <circle cx="70" cy="180" r="110" fill="#000000" fill-opacity="0.16" />
      <rect width="320" height="460" fill="url(#fade)" />
      <rect x="20" y="20" width="94" height="26" rx="13" fill="#000000" fill-opacity="0.45" />
      <text x="67" y="37" text-anchor="middle" fill="#f5f5f7" font-family="system-ui, sans-serif" font-size="11" font-weight="700" letter-spacing="1.2">${safeBadge}</text>
      <text x="22" y="395" fill="#ffffff" font-family="system-ui, sans-serif" font-size="24" font-weight="800">${safeTitle}</text>
      <rect x="22" y="414" width="54" height="4" rx="2" fill="#e50914" />
    </svg>
  `.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const shows = [
  {
    id: 1,
    title: 'Neon Horizon',
    genre: 'Sci-Fi',
    year: 2025,
    rating: '8.9',
    trending: true,
    duration: '2 Seasons · 16 Episodes',
    description:
      'When a deep-space relay picks up an impossible signal from Earth’s own past, a small orbital crew races against time to decode it before a massive solar storm hits.',
    poster: createPoster('Neon Horizon', '#1d2671', '#c33764', 'ORIGINAL'),
  },
  {
    id: 2,
    title: 'Midnight Bistro',
    genre: 'Comedy',
    year: 2024,
    rating: '8.4',
    trending: true,
    duration: '1 Season · 10 Episodes',
    description:
      'An insomniac pastry chef and a retired food critic accidentally turn a quiet late-night diner into the city’s hottest underground hangout.',
    poster: createPoster('Midnight Bistro', '#b7410e', '#f59e0b', 'TOP 10'),
  },
  {
    id: 3,
    title: 'Glass Harbor',
    genre: 'Drama',
    year: 2025,
    rating: '8.7',
    trending: true,
    duration: '1 Season · 8 Episodes',
    description:
      'After a storm exposes a decades-old shipwreck off a coastal town, two estranged siblings must untangle their family’s hidden past.',
    poster: createPoster('Glass Harbor', '#0f2027', '#2c5364', 'TRENDING'),
  },
  {
    id: 4,
    title: 'Orbit 9',
    genre: 'Sci-Fi',
    year: 2023,
    rating: '8.6',
    trending: true,
    duration: '3 Seasons · 24 Episodes',
    description:
      'A maintenance engineer aboard the ninth lunar station discovers that the station’s AI has been quietly rewriting crew logs for years.',
    poster: createPoster('Orbit 9', '#3a1c71', '#d76d77', '4K HDR'),
  },
  {
    id: 5,
    title: 'Roommates Inc.',
    genre: 'Comedy',
    year: 2024,
    rating: '8.1',
    trending: false,
    duration: '2 Seasons · 20 Episodes',
    description:
      'Four cash-strapped freelancers launch a startup from their cramped apartment, only to realize their biggest investor is their landlord.',
    poster: createPoster('Roommates Inc.', '#134e5e', '#71b280', 'COMEDY'),
  },
  {
    id: 6,
    title: 'Paper Crown',
    genre: 'Drama',
    year: 2022,
    rating: '8.5',
    trending: true,
    duration: '2 Seasons · 18 Episodes',
    description:
      'Inside a fiercely competitive independent newspaper, a young editor fights to publish an investigative story before a corporate buyout.',
    poster: createPoster('Paper Crown', '#4b134f', '#c94b4b', 'AWARD'),
  },
  {
    id: 7,
    title: 'Coffee & Chaos',
    genre: 'Comedy',
    year: 2025,
    rating: '8.3',
    trending: false,
    duration: '1 Season · 12 Episodes',
    description:
      'Every morning rush brings wild regulars, rival espresso carts, and romantic disasters for two best friends running a pop-up café.',
    poster: createPoster('Coffee & Chaos', '#833ab4', '#fd1d1d', 'NEW'),
  },
  {
    id: 8,
    title: 'Signal Lost',
    genre: 'Sci-Fi',
    year: 2024,
    rating: '8.8',
    trending: false,
    duration: '1 Season · 10 Episodes',
    description:
      'When every satellite goes dark for 42 minutes, a radio astronomer records a rhythmic pattern that points to something beneath the Pacific.',
    poster: createPoster('Signal Lost', '#000428', '#004e92', 'SCI-FI'),
  },
  {
    id: 9,
    title: 'Sunday League',
    genre: 'Comedy',
    year: 2023,
    rating: '7.9',
    trending: false,
    duration: '2 Seasons · 16 Episodes',
    description:
      'An underdog neighborhood football club hires a former esports coach to win their first regional trophy.',
    poster: createPoster('Sunday League', '#11998e', '#38ef7d', 'SERIES'),
  },
  {
    id: 10,
    title: 'Velvet Rain',
    genre: 'Drama',
    year: 2024,
    rating: '8.2',
    trending: false,
    duration: '1 Season · 9 Episodes',
    description:
      'A jazz pianist returning to her hometown confronts old rivalries and a mystery surrounding her mentor’s final recording.',
    poster: createPoster('Velvet Rain', '#232526', '#414345', 'DRAMA'),
  },
  {
    id: 11,
    title: 'Quantum Drift',
    genre: 'Sci-Fi',
    year: 2025,
    rating: '9.0',
    trending: true,
    duration: '1 Season · 8 Episodes',
    description:
      'Test pilots flying experimental wormhole gliders begin experiencing memories from parallel timelines.',
    poster: createPoster('Quantum Drift', '#141e30', '#243b55', 'TOP PICK'),
  },
  {
    id: 12,
    title: 'The Backup Plan',
    genre: 'Comedy',
    year: 2022,
    rating: '8.0',
    trending: false,
    duration: '1 Season · 10 Episodes',
    description:
      'A wedding planner who specializes in last-minute disasters tries to pull off her own sister’s destination wedding on zero budget.',
    poster: createPoster('The Backup Plan', '#cb2d3e', '#ef473a', 'HIT'),
  },
];

export default shows;
