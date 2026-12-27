export function stripHtml(html) {
  if (!html) return 'No summary available.'
  const cleaned = html.replace(/<[^>]+>/g, '').trim()
  return cleaned || 'No summary available.'
}

export function createFallbackPoster(title = 'StreamVibe') {
  const safeTitle = title
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="320" height="460" viewBox="0 0 320 460">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e1b2e" />
          <stop offset="100%" stop-color="#3b0d18" />
        </linearGradient>
      </defs>
      <rect width="320" height="460" fill="url(#bg)" />
      <text x="160" y="220" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="22" font-weight="700">${safeTitle}</text>
      <text x="160" y="252" text-anchor="middle" fill="#a1a1b5" font-family="system-ui, sans-serif" font-size="13">No Poster Available</text>
    </svg>
  `.trim()

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export function normalizeShow(rawShow) {
  const genres = Array.isArray(rawShow?.genres) ? rawShow.genres : []
  const name = rawShow?.name || 'Untitled Show'
  const fallbackPoster = createFallbackPoster(name)

  return {
    id: rawShow.id,
    name,
    genres,
    genre: genres[0] || 'Series',
    year: rawShow?.premiered ? rawShow.premiered.slice(0, 4) : 'N/A',
    rating:
      rawShow?.rating?.average != null
        ? rawShow.rating.average.toFixed(1)
        : 'N/A',
    poster: rawShow?.image?.medium || fallbackPoster,
    posterLarge:
      rawShow?.image?.original || rawShow?.image?.medium || fallbackPoster,
    summary: stripHtml(rawShow?.summary),
    runtime: rawShow?.averageRuntime ? `${rawShow.averageRuntime} min` : null,
  }
}
