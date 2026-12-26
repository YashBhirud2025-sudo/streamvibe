function ShowCard({ show, onSelectShow, isWatchlisted, onToggleWatchlist }) {
  const handleWatchlistClick = (event) => {
    event.stopPropagation()
    onToggleWatchlist(show.id)
  }

  return (
    <article
      className="show-card"
      onClick={() => onSelectShow(show)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelectShow(show)
        }
      }}
    >
      <div className="show-poster-wrap">
        <img
          className="show-poster"
          src={show.poster}
          alt={`${show.title} poster`}
          loading="lazy"
        />
        <span className="show-genre-pill">{show.genre}</span>
      </div>

      <div className="show-info">
        <h3 className="show-title">{show.title}</h3>
        <div className="show-meta">
          <span className="show-year">{show.year}</span>
          <span className="show-rating">★ {show.rating}</span>
        </div>

        <button
          type="button"
          className={`card-watchlist-btn ${isWatchlisted ? 'is-added' : ''}`}
          onClick={handleWatchlistClick}
        >
          {isWatchlisted ? 'Remove' : 'Add to Watchlist'}
        </button>
      </div>
    </article>
  )
}

export default ShowCard
