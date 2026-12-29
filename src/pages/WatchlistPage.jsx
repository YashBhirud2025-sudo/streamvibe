import { Link } from 'react-router-dom'
import ShowCard from '../components/ShowCard'
import { useWatchlist } from '../context/useWatchlist'

function WatchlistPage() {
  const { watchlist } = useWatchlist()

  return (
    <main className="main-content">
      <div className="show-page-nav">
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>
      </div>

      <section className="watchlist-page-header">
        <div>
          <h1 className="watchlist-page-title">My Watchlist</h1>
          <p className="watchlist-page-subtitle">
            Saved shows and your personal star ratings persist automatically in
            your browser.
          </p>
        </div>
        <span className="show-row-count">{watchlist.length} titles</span>
      </section>

      {watchlist.length === 0 ? (
        <div className="empty-watchlist-card">
          <p>
            Your watchlist is empty. Browse shows on the home page and click
            &ldquo;Add to Watchlist&rdquo; to save them here.
          </p>
          <Link to="/" className="search-btn empty-watchlist-cta">
            Browse Shows
          </Link>
        </div>
      ) : (
        <div className="watchlist-grid">
          {watchlist.map((show) => (
            <ShowCard key={show.id} show={show} />
          ))}
        </div>
      )}
    </main>
  )
}

export default WatchlistPage
