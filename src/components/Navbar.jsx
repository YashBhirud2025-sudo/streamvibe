import { Link } from 'react-router-dom'

function Navbar({ watchlistCount }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">S</span>
          <span className="brand-text">
            Stream<span>Vibe</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          <Link to="/" className="nav-link active">
            Home
          </Link>
          <Link to="/#watchlist" className="nav-link nav-watchlist">
            My Watchlist
            <span
              className="watchlist-badge"
              aria-label={`Watchlist count: ${watchlistCount}`}
            >
              {watchlistCount}
            </span>
          </Link>
          <Link to="/#catalog" className="nav-link">
            Browse
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
