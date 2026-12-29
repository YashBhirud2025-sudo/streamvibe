import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import StarRating from '../components/StarRating'
import { useWatchlist } from '../context/useWatchlist'
import { createFallbackPoster, normalizeShow } from '../utils/tvmaze'

function ShowPage() {
  const { id } = useParams()
  const { isInWatchlist, toggleWatchlist, getShowRating, setShowRating } =
    useWatchlist()
  const [show, setShow] = useState(null)
  const [cast, setCast] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadShowDetails() {
      setLoading(true)
      setError(null)

      try {
        const showResponse = await fetch(`https://api.tvmaze.com/shows/${id}`, {
          signal: controller.signal,
        })

        if (!showResponse.ok) {
          throw new Error(`Could not load show (status ${showResponse.status}).`)
        }

        const rawShow = await showResponse.json()
        setShow(normalizeShow(rawShow))

        const castResponse = await fetch(
          `https://api.tvmaze.com/shows/${id}/cast`,
          { signal: controller.signal },
        )

        if (castResponse.ok) {
          const rawCast = await castResponse.json()
          setCast(Array.isArray(rawCast) ? rawCast.slice(0, 8) : [])
        } else {
          setCast([])
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to load show details.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadShowDetails()

    return () => controller.abort()
  }, [id])

  if (loading) {
    return (
      <main className="main-content">
        <div className="status-banner" role="status">
          Loading show details...
        </div>
      </main>
    )
  }

  if (error || !show) {
    return (
      <main className="main-content">
        <div className="status-banner status-error" role="alert">
          <p>{error || 'Show not found.'}</p>
          <Link to="/" className="back-link">
            ← Back to Home
          </Link>
        </div>
      </main>
    )
  }

  const watchlisted = isInWatchlist(show.id)
  const userRating = getShowRating(show.id)

  return (
    <main className="main-content">
      <div className="show-page-nav">
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>
      </div>

      <section className="show-detail-card">
        <div className="show-detail-poster-wrap">
          <img
            className="show-detail-poster"
            src={show.posterLarge}
            alt={`${show.name} poster`}
          />
        </div>

        <div className="show-detail-body">
          <div className="show-detail-genres">
            {show.genres.length > 0 ? (
              show.genres.map((genre) => (
                <span key={genre} className="modal-genre-badge">
                  {genre}
                </span>
              ))
            ) : (
              <span className="modal-genre-badge">Series</span>
            )}
          </div>

          <h1 className="show-detail-title">{show.name}</h1>

          <div className="modal-meta">
            <span>{show.year}</span>
            {show.runtime && <span>{show.runtime}</span>}
            <span className="modal-rating">★ {show.rating}</span>
          </div>

          <p className="show-detail-summary">{show.summary}</p>

          <div className="show-detail-rating">
            <span className="rating-label">Your Rating:</span>
            <StarRating
              rating={userRating}
              onRate={(stars) => setShowRating(show.id, stars)}
              showName={show.name}
            />
          </div>

          <div className="show-detail-actions">
            <button
              type="button"
              className={`modal-watchlist-btn ${watchlisted ? 'is-added' : ''}`}
              onClick={() => toggleWatchlist(show)}
            >
              {watchlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
            </button>
          </div>
        </div>
      </section>

      <section className="cast-section">
        <h2 className="show-row-title">Cast</h2>
        {cast.length === 0 ? (
          <div className="empty-row-message">
            Cast information is not available for this show.
          </div>
        ) : (
          <div className="cast-grid">
            {cast.map((entry) => {
              const actorName = entry?.person?.name || 'Unknown Actor'
              const characterName = entry?.character?.name || 'Cast Member'
              const avatar =
                entry?.person?.image?.medium ||
                createFallbackPoster(actorName)

              return (
                <article
                  key={`${entry?.person?.id || actorName}-${entry?.character?.id || characterName}`}
                  className="cast-card"
                >
                  <img
                    className="cast-avatar"
                    src={avatar}
                    alt={actorName}
                    loading="lazy"
                  />
                  <div className="cast-info">
                    <h3 className="cast-actor">{actorName}</h3>
                    <p className="cast-character">as {characterName}</p>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}

export default ShowPage
