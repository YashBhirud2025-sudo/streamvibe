function ShowCard({ show }) {
  return (
    <article className="show-card">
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
      </div>
    </article>
  )
}

export default ShowCard
