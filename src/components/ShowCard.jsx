import { Link } from 'react-router-dom'

function ShowCard({ show, isWatchlisted, onToggleWatchlist }) {
  return (
    <article className="show-card">
      <Link to={`/show/${show.id}`} className="show-card-link">
        <div className="show-poster-wrap">
          <img
            className="show-poster"
            src={show.poster}
            alt={`${show.name} poster`}
            loading="lazy"
          />
          <span className="show-genre-pill">{show.genre}</span>
        </div>

        <div className="show-info">
          <h3 className="show-title">{show.name}</h3>
          <div className="show-meta">
            <span className="show-year">{show.year}</span>
            <span className="show-rating">★ {show.rating}</span>
          </div>
        </div>
      </Link>

      <div className="show-card-footer">
        <button
          type="button"
          className={`card-watchlist-btn ${isWatchlisted ? 'is-added' : ''}`}
          onClick={() => onToggleWatchlist(show)}
        >
          {isWatchlisted ? 'Remove' : 'Add to Watchlist'}
        </button>
      </div>
    </article>
  )
}

export default ShowCard
