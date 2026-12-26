import { useEffect } from 'react'

function ShowModal({ show, onClose, isWatchlisted, onToggleWatchlist }) {
  useEffect(() => {
    if (!show) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [show, onClose])

  if (!show) {
    return null
  }

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-show-title"
    >
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-poster-col">
          <img
            className="modal-poster"
            src={show.poster}
            alt={`${show.title} poster`}
          />
        </div>

        <div className="modal-body">
          <div className="modal-top-row">
            <span className="modal-genre-badge">{show.genre}</span>
            <button
              type="button"
              className="modal-close-icon"
              onClick={onClose}
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>

          <h2 id="modal-show-title" className="modal-title">
            {show.title}
          </h2>

          <div className="modal-meta">
            <span>{show.year}</span>
            <span>{show.duration}</span>
            <span className="modal-rating">★ {show.rating}</span>
          </div>

          <p className="modal-description">{show.description}</p>

          <div className="modal-actions">
            <button
              type="button"
              className={`modal-watchlist-btn ${isWatchlisted ? 'is-added' : ''}`}
              onClick={() => onToggleWatchlist(show.id)}
            >
              {isWatchlisted ? 'Remove' : 'Add to Watchlist'}
            </button>
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShowModal
